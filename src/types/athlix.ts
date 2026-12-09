export type TrainingMode = "athlete" | "everyday";
export type BackgroundTheme = "arena" | "ocean" | "forest";

export type ExperienceLevel = "beginner" | "intermediate" | "advanced";

export type SportSlug =
  | "basketball"
  | "football"
  | "cricket"
  | "volleyball"
  | "badminton"
  | "athletics";

export type ExerciseType =
  | "plyometrics"
  | "strength"
  | "agility"
  | "mobility"
  | "endurance"
  | "balance"
  | "core";

export type EquipmentId =
  | "bodyweight"
  | "dumbbells"
  | "kettlebell"
  | "barbell"
  | "resistance_bands"
  | "pull_up_bar"
  | "plyo_box"
  | "agility_cones"
  | "medicine_ball"
  | "jump_rope";

export type MuscleGroupSlug =
  | "quadriceps"
  | "hamstrings"
  | "glutes"
  | "calves"
  | "core"
  | "shoulders"
  | "back"
  | "chest"
  | "hips"
  | "forearms";

export type PerformanceGoalSlug =
  | "jumping-ability"
  | "speed"
  | "agility"
  | "endurance"
  | "coordination"
  | "strength"
  | "mobility"
  | "flexibility"
  | "balance"
  | "wellbeing";

export interface SportAbilityMetric {
  label: string;
  score: number; // 0-100 demand index
  description: string;
}

export interface SportDefinition {
  id: string;
  slug: SportSlug;
  name: string;
  category: string;
  tagline: string;
  overview: string;
  image: string;
  demandProfile: SportAbilityMetric[];
  requiredAbilities: string[];
  primaryMuscles: MuscleGroupSlug[];
  performanceGoals: PerformanceGoalSlug[];
  keyFocusNotes: string[];
}

export interface ExerciseItem {
  id: string;
  slug: string;
  name: string;
  type: ExerciseType;
  difficulty: ExperienceLevel;
  equipment: EquipmentId[];
  targetMuscles: MuscleGroupSlug[];
  relatedSports: (SportSlug | "everyday")[];
  image: string;
  tutorialVideoUrl?: string;
  videoPreviewLabel: string;
  durationHint: string;
  description: string;
  instructions: string[];
  commonMistakes: string[];
  safetyInstructions: string[];
  coachingCue: string;
}

export interface ProgramExercisePrescription {
  exerciseSlug: string;
  sets: number;
  reps: string;
  restSeconds: number;
  notes?: string;
}

export interface ProgramDay {
  dayNumber: number;
  dayName: string;
  title: string;
  focus: string;
  isRecoveryDay: boolean;
  estimatedMinutes: number;
  warmup: string[];
  exercises: ProgramExercisePrescription[];
  cooldown: string[];
}

export interface TrainingProgram {
  id: string;
  slug: string;
  title: string;
  mode: TrainingMode;
  sportSlug?: SportSlug;
  fitnessPillar?: string;
  level: ExperienceLevel;
  durationWeeks: number;
  daysPerWeek: number;
  sessionMinutes: number;
  goals: PerformanceGoalSlug[];
  equipmentRequired: EquipmentId[];
  summary: string;
  progressionRule: string;
  image: string;
  days: ProgramDay[];
}

export interface PlanBuilderInput {
  mode: TrainingMode;
  sportSlug?: SportSlug;
  goals: PerformanceGoalSlug[];
  experience: ExperienceLevel;
  equipment: EquipmentId[];
  daysPerWeek: number; // 2 to 6
  sessionMinutes: 30 | 45 | 60 | 75;
  age?: number;
  jointFriendly?: boolean;
}

export interface GeneratedPlan {
  id: string;
  title: string;
  mode: TrainingMode;
  sportSlug?: SportSlug;
  experience: ExperienceLevel;
  daysPerWeek: number;
  sessionMinutes: number;
  goals: PerformanceGoalSlug[];
  equipment: EquipmentId[];
  rationale: string[];
  progressionNote: string;
  disclaimer: string;
  weeklySchedule: ProgramDay[];
  createdAt: string;
}

export interface UserProfileData {
  id?: string;
  fullName: string;
  email?: string;
  age: number | null;
  heightCm: number | null;
  weightKg: number | null;
  activeMode: TrainingMode;
  selectedSport: SportSlug;
  experienceLevel: ExperienceLevel;
  goals: PerformanceGoalSlug[];
  availableEquipment: EquipmentId[];
  weeklyAvailability: number;
  preferredSessionMinutes: 30 | 45 | 60 | 75;
  readinessLevel: "building" | "steady" | "high";
  jointFriendlyPreference: boolean;
  functionalPreferences: string[];
  backgroundTheme: BackgroundTheme;
  updatedAt?: string;
}

export interface WorkoutLogEntry {
  id: string;
  programSlug: string;
  programTitle: string;
  dayNumber: number;
  dayTitle: string;
  mode: TrainingMode;
  durationMinutes: number;
  completedExercises: number;
  totalExercises: number;
  rpe: number; // 1-10 effort rating
  notes?: string;
  completedAt: string;
}

export interface GoalProgressItem {
  goal: PerformanceGoalSlug;
  label: string;
  currentScore: number; // 0-100
  deltaWeek: number;
}
