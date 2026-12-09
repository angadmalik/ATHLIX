import { generateTrainingPlan } from "@/lib/plan-engine";
import { GOAL_LABELS } from "@/data/sports";
import type {
  GeneratedPlan,
  GoalProgressItem,
  TrainingMode,
  UserProfileData,
  WorkoutLogEntry,
} from "@/types/athlix";

export const DEFAULT_PROFILE: UserProfileData = {
  fullName: "",
  age: null,
  heightCm: null,
  weightKg: null,
  activeMode: "athlete",
  selectedSport: "basketball",
  experienceLevel: "intermediate",
  goals: ["jumping-ability", "agility", "strength"],
  availableEquipment: ["bodyweight", "dumbbells", "plyo_box", "agility_cones"],
  weeklyAvailability: 4,
  preferredSessionMinutes: 45,
  readinessLevel: "steady",
  jointFriendlyPreference: false,
  functionalPreferences: ["Dynamic warm-ups", "Structured recovery days"],
  backgroundTheme: "arena",
};

export interface AthlixClientState {
  profile: UserProfileData;
  activePlan: GeneratedPlan;
  completedDayKeys: string[]; // format: `${planId}:${dayNumber}`
  workoutLogs: WorkoutLogEntry[];
}

const STORAGE_KEY = "athlix_client_state_v1";

export function createInitialPlanFromProfile(profile: UserProfileData): GeneratedPlan {
  return generateTrainingPlan({
    mode: profile.activeMode,
    sportSlug: profile.activeMode === "athlete" ? profile.selectedSport : undefined,
    goals: profile.goals,
    experience: profile.experienceLevel,
    equipment: profile.availableEquipment,
    daysPerWeek: profile.weeklyAvailability,
    sessionMinutes: profile.preferredSessionMinutes,
    age: profile.age ?? undefined,
    jointFriendly: profile.jointFriendlyPreference,
  });
}

export function getDefaultSampleLogs(): WorkoutLogEntry[] {
  return [
    {
      id: "sample-log-1",
      programSlug: "court-vertical-agility-4wk",
      programTitle: "Sample Session — Vertical & Lower Power",
      dayNumber: 1,
      dayTitle: "Power & Acceleration",
      mode: "athlete",
      durationMinutes: 45,
      completedExercises: 4,
      totalExercises: 4,
      rpe: 7,
      notes: "Sample demonstration log — complete a live workout below to record your own.",
      completedAt: "2026-12-08T10:00:00.000Z",
    },
    {
      id: "sample-log-2",
      programSlug: "court-vertical-agility-4wk",
      programTitle: "Sample Session — Agility & Brake Control",
      dayNumber: 2,
      dayTitle: "Agility & Repeat Conditioning",
      mode: "athlete",
      durationMinutes: 42,
      completedExercises: 4,
      totalExercises: 4,
      rpe: 8,
      notes: "Sample demonstration log.",
      completedAt: "2026-12-06T10:00:00.000Z",
    },
    {
      id: "sample-log-3",
      programSlug: "everyday-strength-mobility-foundations",
      programTitle: "Sample Session — Mobility Reset",
      dayNumber: 3,
      dayTitle: "Active Recovery & Mobility",
      mode: "everyday",
      durationMinutes: 25,
      completedExercises: 3,
      totalExercises: 3,
      rpe: 4,
      notes: "Sample demonstration log.",
      completedAt: "2026-12-04T10:00:00.000Z",
    },
  ];
}

export function createDefaultState(): AthlixClientState {
  const plan = createInitialPlanFromProfile(DEFAULT_PROFILE);
  return {
    profile: DEFAULT_PROFILE,
    activePlan: plan,
    completedDayKeys: [],
    workoutLogs: getDefaultSampleLogs(),
  };
}

export function loadLocalState(): AthlixClientState {
  if (typeof window === "undefined") {
    return createDefaultState();
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const initial = createDefaultState();
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(initial));
      return initial;
    }
    const parsed = JSON.parse(raw) as AthlixClientState;
    if (!parsed.profile || !parsed.activePlan) {
      return createDefaultState();
    }
    return parsed;
  } catch {
    return createDefaultState();
  }
}

export function saveLocalState(state: AthlixClientState): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors
  }
}

export function computeStreak(logs: WorkoutLogEntry[]): number {
  if (logs.length === 0) return 0;
  const uniqueDays = Array.from(
    new Set(logs.map((log) => log.completedAt.slice(0, 10)))
  ).sort((a, b) => (a > b ? -1 : 1));

  let streak = 1;
  for (let i = 1; i < uniqueDays.length; i++) {
    const prevMs = Date.parse(`${uniqueDays[i - 1]}T00:00:00Z`);
    const currMs = Date.parse(`${uniqueDays[i]}T00:00:00Z`);
    const diffDays = Math.round((prevMs - currMs) / 86400000);
    if (diffDays <= 2) {
      streak += 1;
    } else {
      break;
    }
  }
  return streak;
}

export function computeGoalProgress(
  profile: UserProfileData,
  logs: WorkoutLogEntry[]
): GoalProgressItem[] {
  const completedCount = logs.length;
  const baseBonus = Math.min(32, completedCount * 6);
  return profile.goals.slice(0, 4).map((goal, idx) => {
    const rawScore = Math.min(96, 48 + baseBonus + (idx % 2 === 0 ? 6 : 2));
    return {
      goal,
      label: GOAL_LABELS[goal]?.name ?? goal,
      currentScore: rawScore,
      deltaWeek: completedCount > 0 ? 4 + (idx % 3) * 2 : 0,
    };
  });
}

export function getModeLabel(mode: TrainingMode): string {
  return mode === "athlete" ? "Athlete Performance" : "Everyday Fitness";
}

/**
 * Optional contextual BMI calculation ONLY — never used to classify athletes,
 * determine fitness, prescribe weight changes, or assign exercises.
 */
export function computeOptionalContextualBmi(
  heightCm: number | null,
  weightKg: number | null
): number | null {
  if (!heightCm || !weightKg || heightCm < 100 || weightKg < 30) {
    return null;
  }
  const meters = heightCm / 100;
  return Number((weightKg / (meters * meters)).toFixed(1));
}
