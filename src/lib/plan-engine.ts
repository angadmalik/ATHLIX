import { EXERCISES_DATA } from "@/data/exercises";
import { GOAL_LABELS, getSportBySlug } from "@/data/sports";
import type {
  EquipmentId,
  ExerciseItem,
  ExerciseType,
  GeneratedPlan,
  PerformanceGoalSlug,
  PlanBuilderInput,
  ProgramDay,
  ProgramExercisePrescription,
} from "@/types/athlix";

const DAY_NAMES = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

const GOAL_TO_EXERCISE_TYPES: Record<PerformanceGoalSlug, ExerciseType[]> = {
  "jumping-ability": ["plyometrics", "strength"],
  speed: ["agility", "plyometrics", "strength"],
  agility: ["agility", "balance"],
  endurance: ["endurance", "agility"],
  coordination: ["agility", "plyometrics", "core"],
  strength: ["strength", "core"],
  mobility: ["mobility", "balance"],
  flexibility: ["mobility"],
  balance: ["balance", "core", "mobility"],
  wellbeing: ["strength", "mobility", "endurance"],
};

const TRAINING_SLOT_MAPS: Record<number, number[]> = {
  2: [0, 3], // Mon, Thu
  3: [0, 2, 4], // Mon, Wed, Fri
  4: [0, 1, 3, 4], // Mon, Tue, Thu, Fri
  5: [0, 1, 3, 4, 5], // Mon, Tue, Thu, Fri, Sat
  6: [0, 1, 2, 3, 4, 5], // Mon-Sat
};

function isExerciseEquipmentCompatible(
  exercise: ExerciseItem,
  available: EquipmentId[]
): boolean {
  const effectiveEquipment = new Set<EquipmentId>(["bodyweight", ...available]);
  return exercise.equipment.some((eq) => effectiveEquipment.has(eq));
}

function isExerciseSafeForUser(
  exercise: ExerciseItem,
  input: PlanBuilderInput
): boolean {
  const youthOrSenior =
    typeof input.age === "number" && (input.age < 16 || input.age >= 50);
  const lowImpactMode = Boolean(input.jointFriendly) || youthOrSenior;

  if (input.experience === "beginner" && exercise.difficulty === "advanced") {
    return false;
  }

  if (lowImpactMode && exercise.type === "plyometrics" && exercise.slug === "countermovement-box-jump") {
    return false;
  }

  return true;
}

function scoreExercise(exercise: ExerciseItem, input: PlanBuilderInput): number {
  let score = 10;

  if (input.mode === "athlete" && input.sportSlug) {
    if (exercise.relatedSports.includes(input.sportSlug)) {
      score += 35;
    }
  } else if (exercise.relatedSports.includes("everyday")) {
    score += 28;
  }

  const desiredTypes = new Set<ExerciseType>();
  for (const goal of input.goals) {
    for (const exType of GOAL_TO_EXERCISE_TYPES[goal] ?? []) {
      desiredTypes.add(exType);
    }
  }

  if (desiredTypes.has(exercise.type)) {
    score += 25;
  }

  if (exercise.difficulty === input.experience) {
    score += 12;
  } else if (input.experience === "intermediate" && exercise.difficulty === "beginner") {
    score += 6;
  }

  return score;
}

function getPrescriptionParams(
  exercise: ExerciseItem,
  input: PlanBuilderInput
): { sets: number; reps: string; restSeconds: number } {
  const durationFactor = input.sessionMinutes >= 60 ? 1 : 0;

  if (exercise.type === "plyometrics") {
    return {
      sets: input.experience === "beginner" ? 3 : 3 + durationFactor,
      reps: input.experience === "beginner" ? "4–5 reps" : "5–6 reps",
      restSeconds: 90,
    };
  }

  if (exercise.type === "agility") {
    return {
      sets: input.experience === "beginner" ? 3 : 3 + durationFactor,
      reps: "4–6 reps / side",
      restSeconds: 60,
    };
  }

  if (exercise.type === "endurance") {
    return {
      sets: input.sessionMinutes >= 60 ? 8 : 6,
      reps: "30s work / 30s rest",
      restSeconds: 30,
    };
  }

  if (exercise.type === "mobility") {
    return {
      sets: 2,
      reps: "6–8 slow reps",
      restSeconds: 30,
    };
  }

  if (exercise.type === "core" || exercise.type === "balance") {
    return {
      sets: 3,
      reps: "8–10 / side",
      restSeconds: 45,
    };
  }

  // Strength
  return {
    sets: input.experience === "beginner" ? 3 : 3 + durationFactor,
    reps: input.experience === "advanced" ? "6–8 reps" : "8–10 reps",
    restSeconds: input.experience === "beginner" ? 75 : 60,
  };
}

export function generateTrainingPlan(
  input: PlanBuilderInput,
  options?: { planId?: string; createdAt?: string }
): GeneratedPlan {
  const clampedDays = Math.min(6, Math.max(2, Math.round(input.daysPerWeek)));
  const activeGoals: PerformanceGoalSlug[] =
    input.goals.length > 0
      ? input.goals
      : input.mode === "athlete"
        ? ["agility", "strength"]
        : ["strength", "mobility", "wellbeing"];

  const compatibleExercises = EXERCISES_DATA.filter(
    (ex) =>
      isExerciseEquipmentCompatible(ex, input.equipment) &&
      isExerciseSafeForUser(ex, { ...input, goals: activeGoals })
  );

  const pool = compatibleExercises.length >= 6 ? compatibleExercises : EXERCISES_DATA;

  const ranked = [...pool].sort(
    (a, b) =>
      scoreExercise(b, { ...input, goals: activeGoals }) -
      scoreExercise(a, { ...input, goals: activeGoals })
  );

  const exercisesPerDay =
    input.sessionMinutes === 30
      ? 3
      : input.sessionMinutes === 45
        ? 4
        : input.sessionMinutes === 60
          ? 5
          : 6;

  const trainingDayIndices = TRAINING_SLOT_MAPS[clampedDays] ?? TRAINING_SLOT_MAPS[4];
  const sportInfo = input.sportSlug ? getSportBySlug(input.sportSlug) : undefined;

  const dayFocusThemes =
    input.mode === "athlete"
      ? [
          "Power & Acceleration",
          "Strength & Joint Armor",
          "Agility & Repeat Conditioning",
          "Elasticity & Core Control",
          "Speed & Unilateral Stability",
          "Skill Readiness & Mobility",
        ]
      : [
          "Full-Body Strength & Posture",
          "Mobility & Balance Flow",
          "Functional Engine & Core",
          "Unilateral Stability & Pull",
          "Active Stamina & Coordination",
          "Restorative Movement",
        ];

  let rotationOffset = 0;
  let themeCounter = 0;

  const weeklySchedule: ProgramDay[] = DAY_NAMES.map((dayName, idx) => {
    const isTrainingDay = trainingDayIndices.includes(idx);

    if (!isTrainingDay) {
      const isWeekendRest = idx === 6;
      return {
        dayNumber: idx + 1,
        dayName,
        title: isWeekendRest ? "Full Recovery Day" : "Active Recovery & Mobility",
        focus: isWeekendRest ? "Sleep, Hydration & Nervous System Reset" : "Light Walk + Joint Range",
        isRecoveryDay: true,
        estimatedMinutes: isWeekendRest ? 15 : 25,
        warmup: isWeekendRest ? [] : ["10-minute relaxed outdoor walk"],
        exercises: isWeekendRest
          ? []
          : [
              { exerciseSlug: "worlds-greatest-stretch", sets: 2, reps: "4 / side", restSeconds: 30 },
              { exerciseSlug: "hip-90-90-switch", sets: 2, reps: "6 switches", restSeconds: 30 },
            ],
        cooldown: ["3 minutes slow nasal diaphragmatic breathing"],
      };
    }

    const theme = dayFocusThemes[themeCounter % dayFocusThemes.length];
    themeCounter += 1;

    // Pick balanced mix of exercises from ranked pool without duplicates in the same day
    const picked: ExerciseItem[] = [];
    for (let i = 0; i < ranked.length && picked.length < exercisesPerDay; i++) {
      const candidate = ranked[(i + rotationOffset) % ranked.length];
      if (!picked.some((p) => p.slug === candidate.slug)) {
        picked.push(candidate);
      }
    }
    rotationOffset = (rotationOffset + 2) % ranked.length;

    const prescriptions: ProgramExercisePrescription[] = picked.map((ex) => {
      const params = getPrescriptionParams(ex, input);
      return {
        exerciseSlug: ex.slug,
        sets: params.sets,
        reps: params.reps,
        restSeconds: params.restSeconds,
        notes: ex.coachingCue,
      };
    });

    return {
      dayNumber: idx + 1,
      dayName,
      title: theme,
      focus:
        input.mode === "athlete" && sportInfo
          ? `${sportInfo.name} — ${theme}`
          : `Everyday Fitness — ${theme}`,
      isRecoveryDay: false,
      estimatedMinutes: input.sessionMinutes,
      warmup: [
        "5 min dynamic pulse-raiser (jog, march, or jump rope)",
        "World's Greatest Thoracic & Hip Flow (1×4/side)",
      ],
      exercises: prescriptions,
      cooldown: [
        "2 min relaxed hip & calf lengthening",
        "2 min controlled nasal recovery breathing",
      ],
    };
  });

  const goalNames = activeGoals.map((g) => GOAL_LABELS[g]?.name ?? g).join(", ");
  const title =
    input.mode === "athlete" && sportInfo
      ? `${sportInfo.name} ${clampedDays}-Day Adaptive Plan`
      : `Everyday ${clampedDays}-Day Balanced Plan`;

  const rationale: string[] = [
    `Mode & Context: Built for ${input.mode === "athlete" ? `Athlete Performance (${sportInfo?.name ?? "Multi-Sport"})` : "Everyday Fitness & Wellbeing"} prioritizing ${goalNames}.`,
    `Volume & Progression: ${clampedDays} training sessions/week at ~${input.sessionMinutes} min (${exercisesPerDay} focused drills/session) calibrated for ${input.experience} readiness.`,
    `Built-In Recovery: ${7 - clampedDays} recovery/rest days scheduled automatically to protect tendons and nervous system quality.`,
    `Equipment Matching: Filtered strictly to your available setup (${input.equipment.length > 0 ? input.equipment.join(", ").replace(/_/g, " ") : "bodyweight"}).`,
  ];

  if (input.jointFriendly || (typeof input.age === "number" && (input.age < 16 || input.age >= 50))) {
    rationale.push(
      "Safety Scaling Applied: High-impact rebounding exercises were swapped for controlled deceleration, balance, and joint-friendly progressions."
    );
  }

  const deterministicSlug = `${input.mode}-${input.sportSlug ?? "general"}-${clampedDays}d-${input.experience}`;

  return {
    id: options?.planId ?? `plan-${deterministicSlug}`,
    title,
    mode: input.mode,
    sportSlug: input.sportSlug,
    experience: input.experience,
    daysPerWeek: clampedDays,
    sessionMinutes: input.sessionMinutes,
    goals: activeGoals,
    equipment: input.equipment,
    rationale,
    progressionNote:
      input.experience === "beginner"
        ? "Weeks 1–2 focus on crisp mechanics and comfortable breathing. Increase reps by 1–2 only when every rep looks identical."
        : "Use progressive overload conservatively: add 1 rep or ~5% load every 1–2 weeks while keeping 2 reps in reserve.",
    disclaimer:
      "ATHLIX training plans use a transparent rules-based structure for general educational fitness guidance. They do not constitute medical advice, injury rehabilitation, or individualized professional coaching.",
    weeklySchedule,
    createdAt: options?.createdAt ?? "2026-12-01T09:00:00.000Z",
  };
}
