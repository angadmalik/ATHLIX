"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Activity,
  ArrowRight,
  Calendar,
  CheckCircle2,
  Clock,
  Dumbbell,
  Flame,
  History,
  Settings,
  Sparkles,
  Target,
  TrendingUp,
  RotateCcw,
} from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ModeToggle } from "@/components/ui/ModeToggle";
import {
  GoalProgressPanel,
  WeeklyMinutesChart,
} from "@/components/dashboard/ProgressCharts";
import { useAthlix } from "@/components/providers/AuthProvider";
import { computeGoalProgress, computeStreak } from "@/lib/athlix-store";
import { getExerciseBySlug } from "@/data/exercises";
import { getSportBySlug } from "@/data/sports";

export default function DashboardPage() {
  const router = useRouter();
  const { user, isSupabaseConfigured, isLoading, state, switchMode, logWorkout, undoWorkout } =
    useAthlix();

  const todayIndex = 0; // Monday start for deterministic prerender
  const [selectedDayNumber, setSelectedDayNumber] = useState<number>(1);
  const [checkedExercises, setCheckedExercises] = useState<Record<string, boolean>>({});
  const [rpe, setRpe] = useState<number>(7);
  const [logSuccess, setLogSuccess] = useState(false);

  useEffect(() => {
    if (!isLoading && isSupabaseConfigured && !user) {
      router.replace("/login?next=/dashboard");
    }
  }, [isLoading, isSupabaseConfigured, router, user]);

  const { profile, activePlan, workoutLogs, completedDayKeys } = state;

  const selectedDay = useMemo(
    () =>
      activePlan.weeklySchedule.find((d) => d.dayNumber === selectedDayNumber) ??
      activePlan.weeklySchedule[0],
    [activePlan.weeklySchedule, selectedDayNumber]
  );

  const isDayCompleted = completedDayKeys.includes(
    `${activePlan.id}:${selectedDay.dayNumber}`
  );
  const selectedDayLog = workoutLogs.find(
    (log) => log.programSlug === activePlan.id && log.dayNumber === selectedDay.dayNumber
  );

  const streak = useMemo(() => computeStreak(workoutLogs), [workoutLogs]);
  const goalProgress = useMemo(
    () => computeGoalProgress(profile, workoutLogs),
    [profile, workoutLogs]
  );

  const totalMinutesThisWeek = useMemo(
    () => workoutLogs.reduce((acc, log) => acc + log.durationMinutes, 0),
    [workoutLogs]
  );

  const sportInfo =
    profile.activeMode === "athlete" ? getSportBySlug(profile.selectedSport) : undefined;

  const toggleExerciseCheck = (slug: string) => {
    setCheckedExercises((prev) => ({
      ...prev,
      [`${selectedDay.dayNumber}:${slug}`]: !prev[`${selectedDay.dayNumber}:${slug}`],
    }));
  };

  const completedCheckedCount = selectedDay.exercises.filter(
    (ex) => checkedExercises[`${selectedDay.dayNumber}:${ex.exerciseSlug}`]
  ).length;

  const handleCompleteWorkout = async () => {
    await logWorkout({
      programSlug: activePlan.id,
      programTitle: activePlan.title,
      dayNumber: selectedDay.dayNumber,
      dayTitle: selectedDay.title,
      mode: profile.activeMode,
      durationMinutes: selectedDay.estimatedMinutes,
      completedExercises:
        completedCheckedCount > 0
          ? completedCheckedCount
          : selectedDay.exercises.length,
      totalExercises: selectedDay.exercises.length,
      rpe,
    });
    setLogSuccess(true);
    setTimeout(() => setLogSuccess(false), 3000);
  };

  const greetingName = profile.fullName.trim();

  return (
    <div className="flex min-h-screen flex-col bg-[#0B0B0D]">
      <Navbar />

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-10 sm:px-6 lg:px-8">
        {/* Local Preview Notice if Supabase is not connected */}
        {!isSupabaseConfigured && (
          <div className="mb-6 flex flex-col justify-between gap-3 rounded-2xl border border-[#C6FF3D]/25 bg-[#171719] px-4 py-3 text-xs text-zinc-300 sm:flex-row sm:items-center">
            <span>
              <strong className="text-[#C6FF3D]">Local Preview Mode:</strong>{" "}
              Supabase credentials are not configured yet — sample workout logs and
              local browser storage are active. Connect <code className="font-mono">.env.local</code> for cloud auth & persistence.
            </span>
            <Link
              href="/assessment"
              className="shrink-0 font-semibold text-[#C6FF3D] hover:underline"
            >
              Edit Smart Profile →
            </Link>
          </div>
        )}

        {/* Top Header & Mode Switcher */}
        <div className="flex flex-col justify-between gap-6 border-b border-white/[0.08] pb-8 lg:flex-row lg:items-center">
          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-[#C6FF3D]">
              {profile.activeMode === "athlete"
                ? `Athlete Performance • ${sportInfo?.name ?? "Multi-Sport"}`
                : "Everyday Fitness & Wellbeing"}
            </p>
            <h1 className="mt-1 font-[family-name:var(--font-display)] text-3xl font-bold text-white sm:text-4xl">
              {greetingName ? `Welcome back, ${greetingName}` : "Welcome back to ATHLIX"}
            </h1>
            <p className="mt-1 text-sm text-zinc-400">
              Active Program:{" "}
              <span className="font-semibold text-zinc-200">{activePlan.title}</span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <ModeToggle mode={profile.activeMode} onChange={switchMode} />
            <Link
              href="/profile"
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-[#171719] px-4 py-2.5 text-xs font-semibold text-zinc-200 hover:border-[#C6FF3D]/40"
            >
              <Settings className="h-4 w-4 text-[#C6FF3D]" />
              Profile
            </Link>
          </div>
        </div>

        {/* KPI Cards */}
        <section className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="card-surface p-5">
            <div className="flex items-center justify-between text-xs text-zinc-400">
              <span>Selected Mode</span>
              <Sparkles className="h-4 w-4 text-[#C6FF3D]" />
            </div>
            <p className="mt-2 font-[family-name:var(--font-display)] text-xl font-bold text-white">
              {profile.activeMode === "athlete" ? "Athlete Performance" : "Everyday Fitness"}
            </p>
            <p className="mt-1 text-xs text-zinc-400">
              Level: <span className="capitalize text-zinc-200">{profile.experienceLevel}</span>
            </p>
          </div>

          <div className="card-surface p-5">
            <div className="flex items-center justify-between text-xs text-zinc-400">
              <span>Completed Sessions</span>
              <CheckCircle2 className="h-4 w-4 text-[#C6FF3D]" />
            </div>
            <p className="mt-2 font-[family-name:var(--font-display)] text-3xl font-bold text-white">
              {workoutLogs.length}
            </p>
            <p className="mt-1 text-xs text-zinc-400">
              {totalMinutesThisWeek} total training minutes logged
            </p>
          </div>

          <div className="card-surface p-5">
            <div className="flex items-center justify-between text-xs text-zinc-400">
              <span>Training Streak</span>
              <Flame className="h-4 w-4 text-[#C6FF3D]" />
            </div>
            <p className="mt-2 font-[family-name:var(--font-display)] text-3xl font-bold text-[#C6FF3D]">
              {streak} {streak === 1 ? "day" : "days"}
            </p>
            <p className="mt-1 text-xs text-zinc-400">
              Target rhythm: {profile.weeklyAvailability} sessions/week
            </p>
          </div>

          <div className="card-surface p-5">
            <div className="flex items-center justify-between text-xs text-zinc-400">
              <span>Current Program</span>
              <Dumbbell className="h-4 w-4 text-[#C6FF3D]" />
            </div>
            <p className="mt-2 line-clamp-1 font-[family-name:var(--font-display)] text-lg font-bold text-white">
              {activePlan.title}
            </p>
            <Link
              href="/programs"
              className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-[#C6FF3D] hover:underline"
            >
              Customize in Plan Builder
              <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
        </section>

        {/* Main Grid: Today's Workout + Weekly Schedule + Progress Charts */}
        <section className="mt-8 grid gap-6 lg:grid-cols-12">
          {/* Today's Workout & Interactive Completion */}
          <div className="card-surface space-y-5 p-6 lg:col-span-7">
            <div className="flex flex-col justify-between gap-3 border-b border-white/[0.08] pb-4 sm:flex-row sm:items-center">
              <div>
                <span className="font-mono text-xs uppercase text-[#C6FF3D]">
                  {selectedDay.dayNumber === todayIndex + 1
                    ? "Today's Workout"
                    : `${selectedDay.dayName} Session`}
                </span>
                <h2 className="mt-1 font-[family-name:var(--font-display)] text-2xl font-bold text-white">
                  {selectedDay.title}
                </h2>
                <p className="text-xs text-zinc-400">{selectedDay.focus}</p>
              </div>
              <span className="inline-flex items-center gap-1.5 self-start rounded-xl border border-white/10 bg-[#121215] px-3 py-1.5 font-mono text-xs text-zinc-200">
                <Clock className="h-3.5 w-3.5 text-[#C6FF3D]" />
                {selectedDay.estimatedMinutes} min
              </span>
            </div>

            {logSuccess && (
              <div className="flex items-center gap-2 rounded-xl border border-emerald-400/30 bg-emerald-400/10 px-4 py-2.5 text-xs text-emerald-200">
                <CheckCircle2 className="h-4 w-4" />
                Session logged to your training history and progress overview!
              </div>
            )}

            {/* Warmup */}
            {selectedDay.warmup.length > 0 && (
              <div className="rounded-xl border border-white/[0.06] bg-[#121215] p-3.5 text-xs text-zinc-300">
                <span className="font-mono text-[11px] uppercase text-[#C6FF3D]">
                  Warm-Up:{" "}
                </span>
                {selectedDay.warmup.join(" • ")}
              </div>
            )}

            {/* Exercises Checklist */}
            <div className="space-y-2.5">
              {selectedDay.exercises.length === 0 ? (
                <div className="rounded-xl border border-white/[0.07] bg-[#121215] p-5 text-sm text-zinc-300">
                  <p className="font-semibold text-white">Scheduled Recovery Day</p>
                  <p className="mt-1 text-xs text-zinc-400">
                    Prioritize sleep, hydration, and 15–20 minutes of easy walking or breathing work.
                  </p>
                </div>
              ) : (
                selectedDay.exercises.map((item, idx) => {
                  const ex = getExerciseBySlug(item.exerciseSlug);
                  const checked =
                    Boolean(checkedExercises[`${selectedDay.dayNumber}:${item.exerciseSlug}`]) ||
                    isDayCompleted;
                  return (
                    <div
                      key={`${item.exerciseSlug}-${idx}`}
                      className={`flex flex-col justify-between gap-3 rounded-xl border p-3.5 transition sm:flex-row sm:items-center ${
                        checked
                          ? "border-[#C6FF3D]/40 bg-[#C6FF3D]/5"
                          : "border-white/[0.07] bg-[#121215]"
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleExerciseCheck(item.exerciseSlug)}
                          aria-label={`Mark ${ex?.name ?? item.exerciseSlug} complete`}
                          className="mt-1 h-4 w-4 accent-[#C6FF3D]"
                        />
                        <div>
                          <Link
                            href={`/exercises/${item.exerciseSlug}`}
                            className="text-sm font-semibold text-white hover:text-[#C6FF3D]"
                          >
                            {ex?.name ?? item.exerciseSlug}
                          </Link>
                          <p className="text-xs text-zinc-400">
                            {item.notes ?? ex?.coachingCue}
                          </p>
                        </div>
                      </div>

                      <div className="flex shrink-0 items-center gap-2 pl-7 font-mono text-xs sm:pl-0">
                        <span className="rounded-md bg-[#C6FF3D]/15 px-2.5 py-1 text-[#C6FF3D]">
                          {item.sets} × {item.reps}
                        </span>
                        <span className="rounded-md border border-white/10 px-2 py-1 text-zinc-400">
                          {item.restSeconds}s rest
                        </span>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {/* Complete & Log Controls */}
            <div className="flex flex-col justify-between gap-4 border-t border-white/[0.08] pt-4 sm:flex-row sm:items-center">
              <div className="flex items-center gap-3 text-xs text-zinc-300">
                <label htmlFor="rpe-select" className="font-mono uppercase text-zinc-400">
                  Session Effort (RPE 1–10):
                </label>
                <select
                  id="rpe-select"
                  value={rpe}
                  onChange={(e) => setRpe(Number(e.target.value))}
                  className="rounded-lg border border-white/10 bg-[#121215] px-2.5 py-1.5 font-mono text-xs text-white"
                >
                  {[3, 4, 5, 6, 7, 8, 9, 10].map((v) => (
                    <option key={v} value={v}>
                      {v} / 10
                    </option>
                  ))}
                </select>
              </div>

              {isDayCompleted && selectedDayLog ? (
                <button
                  type="button"
                  onClick={() => {
                    void undoWorkout(selectedDayLog.id);
                    setCheckedExercises((prev) => Object.fromEntries(
                      Object.entries(prev).filter(([key]) => !key.startsWith(`${selectedDay.dayNumber}:`))
                    ));
                  }}
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-amber-300/30 bg-amber-300/10 px-5 py-2.5 text-sm font-semibold text-amber-200 transition hover:bg-amber-300/15"
                >
                  <RotateCcw className="h-4 w-4" />
                  Undo completion
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleCompleteWorkout}
                  className="glow-lime inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#C6FF3D] px-5 py-2.5 text-sm font-bold text-[#0B0B0D] transition hover:bg-[#d4ff6a]"
                >
                  <CheckCircle2 className="h-4 w-4" />
                  Complete & Log Session
                </button>
              )}
            </div>
          </div>

          {/* Right Column: Weekly Schedule + Charts + Goal Progress */}
          <div className="space-y-6 lg:col-span-5">
            {/* Weekly Schedule */}
            <div className="card-surface space-y-4 p-6">
              <div className="flex items-center justify-between">
                <h2 className="flex items-center gap-2 font-[family-name:var(--font-display)] text-lg font-bold text-white">
                  <Calendar className="h-5 w-5 text-[#C6FF3D]" />
                  Weekly Schedule
                </h2>
                <span className="font-mono text-xs text-zinc-400">
                  {activePlan.daysPerWeek} active days
                </span>
              </div>

              <div className="space-y-2">
                {activePlan.weeklySchedule.map((day) => {
                  const isSelected = day.dayNumber === selectedDay.dayNumber;
                  const done = completedDayKeys.includes(
                    `${activePlan.id}:${day.dayNumber}`
                  );
                  return (
                    <button
                      key={day.dayNumber}
                      type="button"
                      onClick={() => setSelectedDayNumber(day.dayNumber)}
                      className={`flex w-full items-center justify-between rounded-xl border px-3.5 py-2.5 text-left text-xs transition ${
                        isSelected
                          ? "border-[#C6FF3D] bg-[#C6FF3D]/10"
                          : "border-white/[0.06] bg-[#121215] hover:border-white/20"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span className="w-8 font-mono font-bold text-[#C6FF3D]">
                          {day.dayName.slice(0, 3).toUpperCase()}
                        </span>
                        <div>
                          <p className="font-semibold text-white">{day.title}</p>
                          <p className="text-[11px] text-zinc-400">
                            {day.isRecoveryDay
                              ? "Recovery & Mobility"
                              : `${day.exercises.length} drills • ${day.estimatedMinutes}m`}
                          </p>
                        </div>
                      </div>

                      <span
                        className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] uppercase ${
                          done
                            ? "bg-emerald-400/15 text-emerald-300"
                            : day.dayNumber === todayIndex + 1
                              ? "bg-[#C6FF3D] font-bold text-[#0B0B0D]"
                              : "bg-white/[0.06] text-zinc-400"
                        }`}
                      >
                        {done ? "Done" : day.dayNumber === todayIndex + 1 ? "Today" : day.isRecoveryDay ? "Rest" : "Planned"}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Progress Overview Chart */}
            <div className="card-surface space-y-4 p-6">
              <h2 className="flex items-center gap-2 font-[family-name:var(--font-display)] text-lg font-bold text-white">
                <TrendingUp className="h-5 w-5 text-[#C6FF3D]" />
                Progress Overview
              </h2>
              <WeeklyMinutesChart logs={workoutLogs} />
            </div>

            {/* Goal Progress */}
            <div className="card-surface space-y-4 p-6">
              <h2 className="flex items-center gap-2 font-[family-name:var(--font-display)] text-lg font-bold text-white">
                <Target className="h-5 w-5 text-[#C6FF3D]" />
                Goal Progress
              </h2>
              <GoalProgressPanel goals={goalProgress} />
            </div>
          </div>
        </section>

        {/* Recent Workout History */}
        <section className="card-surface mt-8 p-6">
          <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
            <h2 className="flex items-center gap-2 font-[family-name:var(--font-display)] text-lg font-bold text-white">
              <History className="h-5 w-5 text-[#C6FF3D]" />
              Recent Workout History
            </h2>
            <span className="font-mono text-xs text-zinc-400">
              Showing latest {Math.min(6, workoutLogs.length)} entries
            </span>
          </div>

          {workoutLogs.length === 0 ? (
            <div className="py-10 text-center text-sm text-zinc-400">
              No workouts logged yet. Complete today&apos;s session above to start building your history!
            </div>
          ) : (
            <div className="mt-4 divide-y divide-white/[0.06]">
              {workoutLogs.slice(0, 6).map((log) => (
                <div
                  key={log.id}
                  className="flex flex-col justify-between gap-2 py-3.5 sm:flex-row sm:items-center"
                >
                  <div className="flex items-start gap-3">
                    <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#C6FF3D]/10 text-[#C6FF3D]">
                      <Activity className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-white">{log.dayTitle}</p>
                      <p className="text-xs text-zinc-400">
                        {log.programTitle} •{" "}
                        <span className="capitalize">{log.mode} mode</span>
                      </p>
                      {log.notes && (
                        <p className="mt-0.5 text-[11px] text-zinc-500">{log.notes}</p>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-3 pl-11 font-mono text-xs sm:pl-0">
                    <span className="rounded-md bg-white/[0.05] px-2.5 py-1 text-zinc-200">
                      {log.durationMinutes} min
                    </span>
                    <span className="rounded-md bg-[#C6FF3D]/10 px-2.5 py-1 text-[#C6FF3D]">
                      RPE {log.rpe}/10
                    </span>
                    <span className="text-zinc-500">
                      {new Date(log.completedAt).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>

      <Footer />
    </div>
  );
}
