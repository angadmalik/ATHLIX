import type { MuscleGroupSlug, PerformanceGoalSlug, SportDefinition, SportSlug } from "@/types/athlix";

export const MUSCLE_GROUP_LABELS: Record<MuscleGroupSlug, { name: string; region: string }> = {
  quadriceps: { name: "Quadriceps", region: "Lower Body" },
  hamstrings: { name: "Hamstrings", region: "Lower Body" },
  glutes: { name: "Glutes", region: "Lower Body" },
  calves: { name: "Calves & Achilles", region: "Lower Body" },
  core: { name: "Core & Trunk", region: "Midsection" },
  shoulders: { name: "Shoulders & Rotator Cuff", region: "Upper Body" },
  back: { name: "Upper & Mid Back", region: "Upper Body" },
  chest: { name: "Chest & Anterior Pressing", region: "Upper Body" },
  hips: { name: "Hip Flexors & Adductors", region: "Pelvic Complex" },
  forearms: { name: "Forearms & Grip", region: "Upper Body" },
};

export const GOAL_LABELS: Record<
  PerformanceGoalSlug,
  { name: string; mode: "athlete" | "everyday" | "both"; summary: string }
> = {
  "jumping-ability": {
    name: "Jumping Ability",
    mode: "athlete",
    summary: "Reactive vertical takeoff, triple extension power, and safe landing absorption.",
  },
  speed: {
    name: "Speed",
    mode: "athlete",
    summary: "First-step acceleration, sprint mechanics, and horizontal force production.",
  },
  agility: {
    name: "Agility",
    mode: "athlete",
    summary: "Rapid deceleration, multi-directional cuts, and reactive footwork.",
  },
  endurance: {
    name: "Endurance",
    mode: "both",
    summary: "Aerobic base, repeat-sprint recovery, and sustained work capacity.",
  },
  coordination: {
    name: "Coordination",
    mode: "athlete",
    summary: "Neuromuscular timing, limb synchronization, and dynamic rhythm under fatigue.",
  },
  strength: {
    name: "Strength",
    mode: "both",
    summary: "Foundational force production, joint resilience, and full-body control.",
  },
  mobility: {
    name: "Mobility",
    mode: "both",
    summary: "Active range of motion across hips, ankles, and thoracic spine.",
  },
  flexibility: {
    name: "Flexibility",
    mode: "everyday",
    summary: "Muscle-tendon length, relaxed end-range comfort, and posture restoration.",
  },
  balance: {
    name: "Balance",
    mode: "both",
    summary: "Single-leg stability, proprioception, and ankle-knee alignment.",
  },
  wellbeing: {
    name: "General Fitness & Wellbeing",
    mode: "everyday",
    summary: "Sustainable energy, cardiovascular health, and confident daily movement.",
  },
};

export const SPORTS_DATA: SportDefinition[] = [
  {
    id: "sport-basketball",
    slug: "basketball",
    name: "Basketball",
    category: "Court & Vertical Power",
    tagline: "Explosive takeoff, lateral containment, and 4-quarter repeatability.",
    overview:
      "Basketball demands rapid vertical force production, repeated high-intensity decelerations, and resilient ankle-knee mechanics across 40–48 minutes of stop-start court transitions.",
    image: "/images/sport-basketball.jpg",
    demandProfile: [
      { label: "Vertical Power", score: 94, description: "Rebounding, shot contests, and finishing at the rim." },
      { label: "Lateral Agility", score: 90, description: "Defensive slides and closeout deceleration." },
      { label: "Repeat Sprint", score: 85, description: "Fast-break transitions and recovery speed." },
      { label: "Landing Control", score: 88, description: "Single-leg and bilateral force absorption." },
    ],
    requiredAbilities: [
      "Reactive vertical jump & approach power",
      "Lateral defensive shuffle & brake control",
      "Core anti-rotation stability through contact",
      "Ankle stiffness & knee valgus control",
    ],
    primaryMuscles: ["quadriceps", "glutes", "calves", "core", "hips"],
    performanceGoals: ["jumping-ability", "agility", "speed", "endurance", "strength"],
    keyFocusNotes: [
      "Pair plyometric jumps with eccentric deceleration strength.",
      "Prioritize ankle dorsiflexion and hip stability before high-impact court blocks.",
    ],
  },
  {
    id: "sport-football",
    slug: "football",
    name: "Football",
    category: "Field & Repeat-Sprint",
    tagline: "First-step acceleration, sharp change of direction, and 90-minute engine.",
    overview:
      "Football combines high-volume aerobic movement with explosive sprint bursts, rapid 180-degree cuts, and unilateral kicking power — requiring strong hamstrings, groin resilience, and aerobic-anaerobic conditioning.",
    image: "/images/sport-football.jpg",
    demandProfile: [
      { label: "Acceleration", score: 93, description: "0–15m bursts to beat defenders or close space." },
      { label: "Aerobic Engine", score: 92, description: "Sustained 90-minute work rate and recovery." },
      { label: "Change of Direction", score: 91, description: "Low-center-of-gravity cuts and braking." },
      { label: "Unilateral Strength", score: 87, description: "Plant-leg stability and striking mechanics." },
    ],
    requiredAbilities: [
      "Linear sprint mechanics & deceleration braking",
      "Eccentric hamstring & adductor durability",
      "High-intensity interval recovery capacity",
      "Single-leg balance during ball strikes",
    ],
    primaryMuscles: ["hamstrings", "quadriceps", "hips", "glutes", "calves"],
    performanceGoals: ["speed", "agility", "endurance", "strength", "balance"],
    keyFocusNotes: [
      "Include eccentric hamstring and adductor work twice weekly.",
      "Balance high-speed sprint days with low-impact aerobic recovery.",
    ],
  },
  {
    id: "sport-cricket",
    slug: "cricket",
    name: "Cricket",
    category: "Rotational & Skill Endurance",
    tagline: "Rotational velocity, shoulder durability, and sharp multi-hour readiness.",
    overview:
      "Cricket blends explosive rotational power for batting and bowling with sustained concentration, rapid shuttle sprints between wickets, and high-volume shoulder and lumbar protection.",
    image: "/images/sport-cricket.svg",
    demandProfile: [
      { label: "Rotational Power", score: 92, description: "Hip-to-shoulder separation for swing and pace." },
      { label: "Shoulder Resilience", score: 90, description: "Throwing and bowling deceleration control." },
      { label: "Sprint Reactivity", score: 84, description: "Quick singles and dynamic fielding dives." },
      { label: "Lumbar Stability", score: 89, description: "Bracing trunk forces at front-foot impact." },
    ],
    requiredAbilities: [
      "Thoracic rotation & hip mobility separation",
      "Rotator cuff & scapular upward-rotation control",
      "Short-shuttle acceleration and low-catch agility",
      "Anti-extension & anti-rotation core strength",
    ],
    primaryMuscles: ["core", "shoulders", "back", "hips", "hamstrings"],
    performanceGoals: ["coordination", "agility", "mobility", "strength", "endurance"],
    keyFocusNotes: [
      "Protect the throwing shoulder with scapular control and posterior cuff strength.",
      "Build rotational speed from hip drive rather than lower-back hyperextension.",
    ],
  },
  {
    id: "sport-volleyball",
    slug: "volleyball",
    name: "Volleyball",
    category: "Aerial & Reactive Court",
    tagline: "Approach jump height, overhead shoulder health, and rapid floor defense.",
    overview:
      "Volleyball athletes execute hundreds of maximal or near-maximal jumps and overhead swings per match. Training emphasizes elastic approach height, soft landings, and healthy overhead shoulder mechanics.",
    image: "/images/sport-volleyball.svg",
    demandProfile: [
      { label: "Approach Vertical", score: 96, description: "Block timing and attacking reach above the net." },
      { label: "Overhead Power", score: 89, description: "Arm swing speed with scapular stability." },
      { label: "Reactive Footwork", score: 86, description: "Split-step readiness for digs and coverage." },
      { label: "Tendon Resilience", score: 90, description: "Patellar and Achilles load management." },
    ],
    requiredAbilities: [
      "Elastic triple-extension and arm-swing timing",
      "Controlled bilateral and single-leg landing mechanics",
      "Overhead shoulder mobility and external-rotation strength",
      "Low defensive posture endurance",
    ],
    primaryMuscles: ["quadriceps", "glutes", "calves", "shoulders", "core"],
    performanceGoals: ["jumping-ability", "coordination", "mobility", "strength", "agility"],
    keyFocusNotes: [
      "Manage weekly jump volume and pair plyometrics with isometric tendon prep.",
      "Keep thoracic extension mobile to protect the hitting shoulder.",
    ],
  },
  {
    id: "sport-badminton",
    slug: "badminton",
    name: "Badminton",
    category: "High-Speed Racket",
    tagline: "Split-step lightning, deep lunge recovery, and wrist-shoulder snap.",
    overview:
      "Badminton is one of the fastest court sports on earth, requiring split-second visual reaction, deep front-court lunges, fast rear-court recovery, and crisp forearm-shoulder whip speed.",
    image: "/images/sport-badminton.svg",
    demandProfile: [
      { label: "First-Step Speed", score: 95, description: "Explosive split-step out of the base position." },
      { label: "Lunge Strength", score: 92, description: "Deep deceleration and instant push-back." },
      { label: "Anaerobic Repeat", score: 90, description: "High-tempo rallies with short 15s rests." },
      { label: "Upper Whip Control", score: 85, description: "Shoulder-forearm speed and deceleration." },
    ],
    requiredAbilities: [
      "Multi-directional split-step & shadow footwork",
      "Deep eccentric quad & glute lunge stability",
      "Hip mobility for wide corner recoveries",
      "Shoulder internal/external rotation balance",
    ],
    primaryMuscles: ["quadriceps", "glutes", "hips", "calves", "shoulders", "forearms"],
    performanceGoals: ["agility", "speed", "coordination", "endurance", "mobility"],
    keyFocusNotes: [
      "Train multi-angle lunges with upright torso control for fast base recovery.",
      "Condition high-intensity rally intervals with active breathing control.",
    ],
  },
  {
    id: "sport-athletics",
    slug: "athletics",
    name: "Athletics",
    category: "Track & Field Performance",
    tagline: "Maximal sprint velocity, elastic rhythm, and force-to-weight efficiency.",
    overview:
      "Athletics covers sprinting, jumping, and endurance track disciplines — grounded in crisp biomechanics, posture stiffness, horizontal-to-vertical force transfer, and structured progressive overload.",
    image: "/images/sport-athletics.svg",
    demandProfile: [
      { label: "Peak Velocity", score: 96, description: "Upright sprint posture and rapid ground contact." },
      { label: "Elastic Stiffness", score: 93, description: "Minimal ground-contact time and plyometric rebound." },
      { label: "Force Production", score: 91, description: "High relative lower-body strength." },
      { label: "Work Capacity", score: 88, description: "Speed endurance and aerobic recovery support." },
    ],
    requiredAbilities: [
      "Drive-phase projection & upright front-side mechanics",
      "Ankle-foot stiffness and reactive plyometric power",
      "Posterior chain strength (glutes & hamstrings)",
      "Structured tempo & recovery pacing",
    ],
    primaryMuscles: ["hamstrings", "glutes", "quadriceps", "calves", "core"],
    performanceGoals: ["speed", "jumping-ability", "strength", "endurance", "mobility"],
    keyFocusNotes: [
      "Respect high CNS recovery demands: separate maximal sprint days by 48 hours.",
      "Prioritize posture and rhythm before adding external load.",
    ],
  },
];

export function getSportBySlug(slug: string): SportDefinition | undefined {
  return SPORTS_DATA.find((sport) => sport.slug === slug);
}

export function isValidSportSlug(slug: string): slug is SportSlug {
  return SPORTS_DATA.some((sport) => sport.slug === slug);
}
