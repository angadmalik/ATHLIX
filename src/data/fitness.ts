import type { EquipmentId, ExperienceLevel, PerformanceGoalSlug } from "@/types/athlix";

export interface FitnessPillar {
  id: string;
  goalSlug: PerformanceGoalSlug;
  title: string;
  subtitle: string;
  description: string;
  benefits: string[];
  recommendedFrequency: string;
  sampleFocus: string;
}

export const EVERYDAY_FITNESS_PILLARS: FitnessPillar[] = [
  {
    id: "pillar-strength",
    goalSlug: "strength",
    title: "General Strength",
    subtitle: "Functional full-body force & joint confidence",
    description:
      "Build practical strength across squat, hinge, push, pull, and carry patterns so daily movement, posture, and recreational activities feel effortless.",
    benefits: [
      "Supports bone density and tendon resilience",
      "Improves posture and everyday lifting mechanics",
      "Scales cleanly from bodyweight to free weights",
    ],
    recommendedFrequency: "2–4 days / week",
    sampleFocus: "Goblet Squat, Push-Up Progressions, Dumbbell Row, Glute Bridge",
  },
  {
    id: "pillar-mobility",
    goalSlug: "mobility",
    title: "Mobility",
    subtitle: "Active joint control across full range",
    description:
      "Restore smooth, pain-free joint motion in hips, thoracic spine, ankles, and shoulders through controlled active transitions rather than passive forcing.",
    benefits: [
      "Counters prolonged desk and sitting stiffness",
      "Enhances squat depth and overhead reach",
      "Reduces compensatory lower-back tension",
    ],
    recommendedFrequency: "3–6 days / week",
    sampleFocus: "World's Greatest Stretch, Thoracic Openers, 90/90 Hip Switches",
  },
  {
    id: "pillar-endurance",
    goalSlug: "endurance",
    title: "Endurance",
    subtitle: "Steady aerobic engine & sustainable stamina",
    description:
      "Develop cardiovascular efficiency and muscular stamina with approachable zone-2 pacing and joint-friendly conditioning circuits.",
    benefits: [
      "Improves resting energy and sleep quality",
      "Builds recovery speed between active sets",
      "Adaptable for outdoor runs, cycling, or home circuits",
    ],
    recommendedFrequency: "2–4 days / week",
    sampleFocus: "Tempo Shadow Boxing, Low-Impact Step Intervals, Kettlebell Conditioning",
  },
  {
    id: "pillar-flexibility",
    goalSlug: "flexibility",
    title: "Flexibility",
    subtitle: "Relaxed tissue length & recovery decompression",
    description:
      "Guided breath-led stretching sequences designed to calm the nervous system, lengthen tight muscle groups, and aid post-session recovery.",
    benefits: [
      "Eases post-workday muscular tightness",
      "Pairs breath cadence with gentle end-range holds",
      "Zero equipment required",
    ],
    recommendedFrequency: "3–7 days / week",
    sampleFocus: "Hamstring Breath Flow, Hip Flexor Release, Chest Opener",
  },
  {
    id: "pillar-balance",
    goalSlug: "balance",
    title: "Balance",
    subtitle: "Single-leg stability & proprioceptive control",
    description:
      "Strengthen foot-to-hip alignment and stabilizer muscles so you move steadily on uneven ground, stairs, and sudden directional shifts.",
    benefits: [
      "Sharpens ankle and knee stabilization",
      "Enhances core-to-hip coordination",
      "Builds long-term movement longevity",
    ],
    recommendedFrequency: "2–4 days / week",
    sampleFocus: "Single-Leg RDL Reach, Split-Stance Hold, Pallof Press",
  },
  {
    id: "pillar-wellbeing",
    goalSlug: "wellbeing",
    title: "General Fitness & Wellbeing",
    subtitle: "Balanced vitality without extreme aesthetics",
    description:
      "A holistic blend of strength, steady cardio, and mobility built around consistency, energy, and mental clarity — never extreme dieting or unrealistic ideals.",
    benefits: [
      "Realistic weekly habits designed for busy schedules",
      "Focuses on how you feel and move, not scale obsession",
      "Automatic recovery days to prevent burnout",
    ],
    recommendedFrequency: "3–5 days / week",
    sampleFocus: "Full-Body Flow, Mobility Reset, Brisk Interval Walk/Jog",
  },
];

export const EQUIPMENT_OPTIONS: { id: EquipmentId; label: string; category: string }[] = [
  { id: "bodyweight", label: "Bodyweight Only", category: "Minimal" },
  { id: "dumbbells", label: "Dumbbells", category: "Free Weights" },
  { id: "kettlebell", label: "Kettlebell", category: "Free Weights" },
  { id: "barbell", label: "Barbell & Plates", category: "Strength Lab" },
  { id: "resistance_bands", label: "Resistance Bands", category: "Portable" },
  { id: "pull_up_bar", label: "Pull-Up Bar", category: "Bodyweight+" },
  { id: "plyo_box", label: "Plyo Box / Step", category: "Power" },
  { id: "agility_cones", label: "Agility Cones", category: "Field / Court" },
  { id: "medicine_ball", label: "Medicine Ball", category: "Power" },
  { id: "jump_rope", label: "Jump Rope", category: "Conditioning" },
];

export const EXPERIENCE_OPTIONS: {
  id: ExperienceLevel;
  label: string;
  description: string;
}[] = [
  {
    id: "beginner",
    label: "Beginner",
    description: "0–6 months consistent training. Focus on clean mechanics, control, and progressive confidence.",
  },
  {
    id: "intermediate",
    label: "Intermediate",
    description: "6–24 months training. Ready for structured intensity, moderate plyometrics, and compound lifts.",
  },
  {
    id: "advanced",
    label: "Advanced",
    description: "2+ years structured training. High-velocity power, complex progressions, and targeted sport loads.",
  },
];
