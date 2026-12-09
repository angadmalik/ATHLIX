"use client";

import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import type { User } from "@supabase/supabase-js";
import { createBrowserSupabaseClient } from "@/lib/supabase/client";
import { getSupabaseEnv } from "@/lib/supabase/config";
import {
  type AthlixClientState,
  createDefaultState,
  createInitialPlanFromProfile,
  loadLocalState,
  saveLocalState,
} from "@/lib/athlix-store";
import type { BackgroundTheme, GeneratedPlan, TrainingMode, UserProfileData, WorkoutLogEntry } from "@/types/athlix";

interface AuthContextValue {
  user: User | null;
  isSupabaseConfigured: boolean;
  isLoading: boolean;
  state: AthlixClientState;
  switchMode: (mode: TrainingMode) => Promise<void>;
  updateProfile: (patch: Partial<UserProfileData>, regeneratePlan?: boolean) => Promise<void>;
  setActivePlan: (plan: GeneratedPlan) => Promise<void>;
  logWorkout: (entry: Omit<WorkoutLogEntry, "id" | "completedAt">) => Promise<void>;
  undoWorkout: (logId: string) => Promise<void>;
  signOut: () => Promise<void>;
  refreshFromServer: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const { isConfigured } = getSupabaseEnv();
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [state, setState] = useState<AthlixClientState>(() => createDefaultState());

  const refreshFromServer = useCallback(async () => {
    if (!isConfigured) {
      setState(loadLocalState());
      setIsLoading(false);
      return;
    }

    const supabase = createBrowserSupabaseClient();
    if (!supabase) {
      setState(loadLocalState());
      setIsLoading(false);
      return;
    }

    try {
      const {
        data: { user: authUser },
      } = await supabase.auth.getUser();
      setUser(authUser);

      if (authUser) {
        const res = await fetch("/api/profile");
        if (res.ok) {
          const data = await res.json();
          const mergedProfile: UserProfileData = {
            ...loadLocalState().profile,
            ...data.profile,
            backgroundTheme:
              data.profile?.backgroundTheme ??
              (authUser.user_metadata?.background_theme as BackgroundTheme | undefined) ??
              loadLocalState().profile.backgroundTheme ??
              "arena",
            email: authUser.email,
            fullName:
              data.profile?.fullName ||
              (authUser.user_metadata?.full_name as string | undefined) ||
              "",
          };
          const activePlan =
            data.activePlan ?? createInitialPlanFromProfile(mergedProfile);
          const nextState: AthlixClientState = {
            profile: mergedProfile,
            activePlan,
            completedDayKeys: data.completedDayKeys?.length
              ? data.completedDayKeys
              : (data.workoutLogs ?? []).map(
                  (log: WorkoutLogEntry) => `${log.programSlug}:${log.dayNumber}`
                ),
            workoutLogs: data.workoutLogs ?? [],
          };
          setState(nextState);
          saveLocalState(nextState);
        }
      } else {
        setState(loadLocalState());
      }
    } catch {
      setState(loadLocalState());
    } finally {
      setIsLoading(false);
    }
  }, [isConfigured]);

  useEffect(() => {
    let active = true;

    const init = async () => {
      await Promise.resolve();
      if (active) {
        await refreshFromServer();
      }
    };
    void init();

    if (!isConfigured) {
      return () => {
        active = false;
      };
    }
    const supabase = createBrowserSupabaseClient();
    if (!supabase) {
      return () => {
        active = false;
      };
    }

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(() => {
      void refreshFromServer();
    });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, [isConfigured, refreshFromServer]);

  useEffect(() => {
    document.documentElement.dataset.athlixTheme = state.profile.backgroundTheme ?? "arena";
  }, [state.profile.backgroundTheme]);

  const persistState = useCallback((next: AthlixClientState) => {
    setState(next);
    saveLocalState(next);
  }, []);

  const updateProfile = useCallback(
    async (patch: Partial<UserProfileData>, regeneratePlan = false) => {
      const nextProfile: UserProfileData = {
        ...state.profile,
        ...patch,
        updatedAt: new Date().toISOString(),
      };
      const nextPlan = regeneratePlan
        ? createInitialPlanFromProfile(nextProfile)
        : state.activePlan;

      const nextState: AthlixClientState = {
        ...state,
        profile: nextProfile,
        activePlan: nextPlan,
      };
      persistState(nextState);

      if (isConfigured && user) {
        await fetch("/api/profile", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ profile: nextProfile, activePlan: nextPlan }),
        }).catch(() => undefined);
        if (patch.backgroundTheme) {
          const supabase = createBrowserSupabaseClient();
          await supabase?.auth
            .updateUser({ data: { background_theme: patch.backgroundTheme } })
            .catch(() => undefined);
        }
      }
    },
    [isConfigured, persistState, state, user]
  );

  const switchMode = useCallback(
    async (mode: TrainingMode) => {
      const defaultGoals =
        mode === "athlete"
          ? (["jumping-ability", "agility", "speed"] as UserProfileData["goals"])
          : (["strength", "mobility", "wellbeing"] as UserProfileData["goals"]);

      const hasCompatibleGoal = state.profile.goals.some((g) =>
        mode === "athlete"
          ? ["jumping-ability", "speed", "agility", "endurance", "coordination", "strength"].includes(g)
          : ["strength", "mobility", "endurance", "flexibility", "balance", "wellbeing"].includes(g)
      );

      await updateProfile(
        {
          activeMode: mode,
          goals: hasCompatibleGoal ? state.profile.goals : defaultGoals,
        },
        true
      );
    },
    [state.profile.goals, updateProfile]
  );

  const setActivePlan = useCallback(
    async (plan: GeneratedPlan) => {
      const nextState: AthlixClientState = {
        ...state,
        activePlan: plan,
        profile: {
          ...state.profile,
          activeMode: plan.mode,
          selectedSport: plan.sportSlug ?? state.profile.selectedSport,
        },
      };
      persistState(nextState);

      if (isConfigured && user) {
        await fetch("/api/profile", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ profile: nextState.profile, activePlan: plan }),
        }).catch(() => undefined);
      }
    },
    [isConfigured, persistState, state, user]
  );

  const logWorkout = useCallback(
    async (entry: Omit<WorkoutLogEntry, "id" | "completedAt">) => {
      const created: WorkoutLogEntry = {
        ...entry,
        id: `log-${Date.now()}`,
        completedAt: new Date().toISOString(),
      };
      const key = `${state.activePlan.id}:${entry.dayNumber}`;
      const nextCompleted = state.completedDayKeys.includes(key)
        ? state.completedDayKeys
        : [...state.completedDayKeys, key];

      const nextState: AthlixClientState = {
        ...state,
        completedDayKeys: nextCompleted,
        workoutLogs: [created, ...state.workoutLogs],
      };
      persistState(nextState);

      if (isConfigured && user) {
        const response = await fetch("/api/workouts/log", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(created),
        }).catch(() => null);
        if (response?.ok) {
          const result = await response.json().catch(() => null);
          const serverId = result?.log?.id as string | undefined;
          if (serverId) {
            persistState({
              ...nextState,
              workoutLogs: nextState.workoutLogs.map((log) =>
                log.id === created.id ? { ...log, id: serverId } : log
              ),
            });
          }
        }
      }
    },
    [isConfigured, persistState, state, user]
  );

  const undoWorkout = useCallback(
    async (logId: string) => {
      const removed = state.workoutLogs.find((log) => log.id === logId);
      if (!removed) return;
      const stillLoggedForDay = state.workoutLogs.some(
        (log) => log.id !== logId && log.programSlug === removed.programSlug && log.dayNumber === removed.dayNumber
      );
      const keysToRemove = [
        `${state.activePlan.id}:${removed.dayNumber}`,
        `${removed.programSlug}:${removed.dayNumber}`,
      ];
      const nextState: AthlixClientState = {
        ...state,
        completedDayKeys: stillLoggedForDay
          ? state.completedDayKeys
          : state.completedDayKeys.filter((key) => !keysToRemove.includes(key)),
        workoutLogs: state.workoutLogs.filter((log) => log.id !== logId),
      };
      persistState(nextState);
      if (isConfigured && user) {
        await fetch("/api/workouts/log", {
          method: "DELETE",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ id: logId }),
        }).catch(() => undefined);
      }
    },
    [isConfigured, persistState, state, user]
  );

  const signOut = useCallback(async () => {
    if (isConfigured) {
      const supabase = createBrowserSupabaseClient();
      if (supabase) {
        await supabase.auth.signOut();
      }
    }
    setUser(null);
  }, [isConfigured]);

  return (
    <AuthContext.Provider
      value={{
        user,
        isSupabaseConfigured: isConfigured,
        isLoading,
        state,
        switchMode,
        updateProfile,
        setActivePlan,
        logWorkout,
        undoWorkout,
        signOut,
        refreshFromServer,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAthlix() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAthlix must be used inside AuthProvider");
  }
  return ctx;
}
