"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, CheckCircle2, Info, ShieldCheck, Sparkles } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ModeToggle } from "@/components/ui/ModeToggle";
import { useAthlix } from "@/components/providers/AuthProvider";
import { computeOptionalContextualBmi } from "@/lib/athlix-store";
import { EQUIPMENT_OPTIONS, EXPERIENCE_OPTIONS } from "@/data/fitness";
import { GOAL_LABELS, SPORTS_DATA } from "@/data/sports";
import type {
  EquipmentId,
  ExperienceLevel,
  PerformanceGoalSlug,
  SportSlug,
  TrainingMode,
} from "@/types/athlix";

const FUNCTIONAL_PREFS = [
  "Dynamic warm-ups",
  "Low-impact landings",
  "Structured recovery days",
  "Short high-focus sessions",
  "Mobility & breath cool-downs",
];

export default function AssessmentPage() {
  const router = useRouter();
  const { state, updateProfile } = useAthlix();

  const [fullName, setFullName] = useState(state.profile.fullName);
  const [age, setAge] = useState(state.profile.age?.toString() ?? "");
  const [heightCm, setHeightCm] = useState(state.profile.heightCm?.toString() ?? "");
  const [weightKg, setWeightKg] = useState(state.profile.weightKg?.toString() ?? "");
  const [mode, setMode] = useState<TrainingMode>(state.profile.activeMode);
  const [selectedSport, setSelectedSport] = useState<SportSlug>(state.profile.selectedSport);
  const [experienceLevel, setExperienceLevel] = useState<ExperienceLevel>(
    state.profile.experienceLevel
  );
  const [readinessLevel, setReadinessLevel] = useState<"building" | "steady" | "high">(
    state.profile.readinessLevel
  );
  const [goals, setGoals] = useState<PerformanceGoalSlug[]>(state.profile.goals);
  const [equipment, setEquipment] = useState<EquipmentId[]>(state.profile.availableEquipment);
  const [weeklyAvailability, setWeeklyAvailability] = useState<number>(
    state.profile.weeklyAvailability
  );
  const [sessionMinutes, setSessionMinutes] = useState<30 | 45 | 60 | 75>(
    state.profile.preferredSessionMinutes
  );
  const [jointFriendly, setJointFriendly] = useState<boolean>(
    state.profile.jointFriendlyPreference
  );
  const [functionalPrefs, setFunctionalPrefs] = useState<string[]>(
    state.profile.functionalPreferences
  );
  const [submitting, setSubmitting] = useState(false);

  const parsedHeight = heightCm ? Number(heightCm) : null;
  const parsedWeight = weightKg ? Number(weightKg) : null;
  const contextualBmi = computeOptionalContextualBmi(parsedHeight, parsedWeight);

  const modeGoals: PerformanceGoalSlug[] =
    mode === "athlete"
      ? ["jumping-ability", "speed", "agility", "endurance", "coordination", "strength", "mobility"]
      : ["strength", "mobility", "endurance", "flexibility", "balance", "wellbeing"];

  const handleModeChange = (next: TrainingMode) => {
    setMode(next);
    setGoals(
      next === "athlete"
        ? ["jumping-ability", "agility", "strength"]
        : ["strength", "mobility", "wellbeing"]
    );
  };

  const toggleGoal = (goal: PerformanceGoalSlug) => {
    setGoals((prev) =>
      prev.includes(goal) ? (prev.length > 1 ? prev.filter((g) => g !== goal) : prev) : [...prev, goal]
    );
  };

  const toggleEquipment = (id: EquipmentId) => {
    setEquipment((prev) =>
      prev.includes(id) ? (prev.length > 1 ? prev.filter((e) => e !== id) : prev) : [...prev, id]
    );
  };

  const togglePref = (pref: string) => {
    setFunctionalPrefs((prev) =>
      prev.includes(pref) ? prev.filter((p) => p !== pref) : [...prev, pref]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    await updateProfile(
      {
        fullName: fullName.trim(),
        age: age ? Number(age) : null,
        heightCm: parsedHeight,
        weightKg: parsedWeight,
        activeMode: mode,
        selectedSport,
        experienceLevel,
        readinessLevel,
        goals,
        availableEquipment: equipment,
        weeklyAvailability,
        preferredSessionMinutes: sessionMinutes,
        jointFriendlyPreference: jointFriendly,
        functionalPreferences: functionalPrefs,
      },
      true
    );
    setSubmitting(false);
    router.push("/dashboard");
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#0B0B0D]">
      <Navbar />

      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-14 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Smart Training Profile"
          title="Calibrate your personalised training engine"
          subtitle="We collect only what matters to build safe, effective sessions: your sport or fitness focus, experience, goals, equipment, weekly rhythm, and functional readiness."
        />

        <form onSubmit={handleSubmit} className="mt-10 space-y-8">
          {/* Step 1: Mode & Sport */}
          <section className="card-surface space-y-5 p-6">
            <h2 className="font-[family-name:var(--font-display)] text-xl font-bold text-white">
              1. Primary Training Mode & Sport
            </h2>
            <ModeToggle mode={mode} onChange={handleModeChange} />

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="assess-name" className="block text-xs font-medium text-zinc-300">
                  Your Name (optional)
                </label>
                <input
                  id="assess-name"
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="How should ATHLIX greet you?"
                  className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#121215] px-3.5 py-2.5 text-sm text-white"
                />
              </div>

              {mode === "athlete" && (
                <div>
                  <label htmlFor="assess-sport" className="block text-xs font-medium text-zinc-300">
                    Primary Sport
                  </label>
                  <select
                    id="assess-sport"
                    value={selectedSport}
                    onChange={(e) => setSelectedSport(e.target.value as SportSlug)}
                    className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#121215] px-3.5 py-2.5 text-sm text-white"
                  >
                    {SPORTS_DATA.map((s) => (
                      <option key={s.slug} value={s.slug}>
                        {s.name}
                      </option>
                    ))}
                  </select>
                </div>
              )}
            </div>
          </section>

          {/* Step 2: Essential & Optional Physical Context */}
          <section className="card-surface space-y-5 p-6">
            <h2 className="font-[family-name:var(--font-display)] text-xl font-bold text-white">
              2. Age & Optional Contextual Metrics
            </h2>

            <div className="grid gap-4 sm:grid-cols-3">
              <div>
                <label htmlFor="assess-age" className="block text-xs font-medium text-zinc-300">
                  Age (for age-appropriate pacing)
                </label>
                <input
                  id="assess-age"
                  type="number"
                  min={13}
                  max={100}
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                  placeholder="e.g. 24"
                  className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#121215] px-3.5 py-2.5 text-sm text-white"
                />
              </div>
              <div>
                <label htmlFor="assess-height" className="block text-xs font-medium text-zinc-300">
                  Height in cm (Optional)
                </label>
                <input
                  id="assess-height"
                  type="number"
                  min={100}
                  max={250}
                  value={heightCm}
                  onChange={(e) => setHeightCm(e.target.value)}
                  placeholder="Optional"
                  className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#121215] px-3.5 py-2.5 text-sm text-white"
                />
              </div>
              <div>
                <label htmlFor="assess-weight" className="block text-xs font-medium text-zinc-300">
                  Weight in kg (Optional)
                </label>
                <input
                  id="assess-weight"
                  type="number"
                  min={30}
                  max={250}
                  value={weightKg}
                  onChange={(e) => setWeightKg(e.target.value)}
                  placeholder="Optional"
                  className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#121215] px-3.5 py-2.5 text-sm text-white"
                />
              </div>
            </div>

            <div className="flex items-start gap-3 rounded-xl border border-white/10 bg-[#121215] p-4 text-xs text-zinc-400">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#C6FF3D]" />
              <div className="space-y-1">
                <p className="text-zinc-200">
                  Optional Contextual BMI:{" "}
                  <span className="font-mono text-[#C6FF3D]">
                    {contextualBmi ?? "Not calculated"}
                  </span>
                </p>
                <p>
                  BMI is purely optional contextual information. ATHLIX never uses BMI alone
                  to classify athletes, judge fitness, prescribe weight changes, or assign
                  exercises.
                </p>
              </div>
            </div>
          </section>

          {/* Step 3: Experience, Goals & Readiness */}
          <section className="card-surface space-y-6 p-6">
            <h2 className="font-[family-name:var(--font-display)] text-xl font-bold text-white">
              3. Experience, Goals & Readiness
            </h2>

            <div className="grid gap-3 md:grid-cols-3">
              {EXPERIENCE_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setExperienceLevel(opt.id)}
                  className={`rounded-xl border p-4 text-left transition ${
                    experienceLevel === opt.id
                      ? "border-[#C6FF3D] bg-[#C6FF3D]/10"
                      : "border-white/10 bg-[#121215] hover:border-white/25"
                  }`}
                >
                  <p className="text-sm font-bold text-white">{opt.label}</p>
                  <p className="mt-1 text-xs text-zinc-400">{opt.description}</p>
                </button>
              ))}
            </div>

            <div>
              <span className="mb-2 block text-xs font-semibold uppercase tracking-wider text-zinc-400">
                Select Training Goals
              </span>
              <div className="flex flex-wrap gap-2">
                {modeGoals.map((goal) => {
                  const active = goals.includes(goal);
                  return (
                    <button
                      key={goal}
                      type="button"
                      onClick={() => toggleGoal(goal)}
                      className={`rounded-xl border px-3.5 py-2 text-xs font-medium transition ${
                        active
                          ? "border-[#C6FF3D] bg-[#C6FF3D] font-semibold text-[#0B0B0D]"
                          : "border-white/10 bg-[#121215] text-zinc-300 hover:border-white/25"
                      }`}
                    >
                      {GOAL_LABELS[goal]?.name ?? goal}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <div>
                <label htmlFor="assess-readiness" className="block text-xs font-medium text-zinc-300">
                  Current Readiness
                </label>
                <select
                  id="assess-readiness"
                  value={readinessLevel}
                  onChange={(e) =>
                    setReadinessLevel(e.target.value as "building" | "steady" | "high")
                  }
                  className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#121215] px-3.5 py-2.5 text-sm text-white"
                >
                  <option value="building">Building Momentum (Ease In)</option>
                  <option value="steady">Steady Routine</option>
                  <option value="high">High Energy & Ready</option>
                </select>
              </div>
              <div>
                <label htmlFor="assess-days" className="block text-xs font-medium text-zinc-300">
                  Weekly Availability
                </label>
                <select
                  id="assess-days"
                  value={weeklyAvailability}
                  onChange={(e) => setWeeklyAvailability(Number(e.target.value))}
                  className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#121215] px-3.5 py-2.5 text-sm text-white"
                >
                  {[2, 3, 4, 5, 6].map((d) => (
                    <option key={d} value={d}>
                      {d} days / week
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="assess-duration" className="block text-xs font-medium text-zinc-300">
                  Preferred Session Length
                </label>
                <select
                  id="assess-duration"
                  value={sessionMinutes}
                  onChange={(e) =>
                    setSessionMinutes(Number(e.target.value) as 30 | 45 | 60 | 75)
                  }
                  className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#121215] px-3.5 py-2.5 text-sm text-white"
                >
                  {[30, 45, 60, 75].map((m) => (
                    <option key={m} value={m}>
                      {m} minutes
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </section>

          {/* Step 4: Equipment & Functional Preferences */}
          <section className="card-surface space-y-5 p-6">
            <h2 className="font-[family-name:var(--font-display)] text-xl font-bold text-white">
              4. Available Equipment & Functional Preferences
            </h2>

            <div className="flex flex-wrap gap-2">
              {EQUIPMENT_OPTIONS.map((eq) => {
                const active = equipment.includes(eq.id);
                return (
                  <button
                    key={eq.id}
                    type="button"
                    onClick={() => toggleEquipment(eq.id)}
                    className={`rounded-xl border px-3 py-1.5 text-xs font-medium transition ${
                      active
                        ? "border-[#C6FF3D] bg-[#C6FF3D] font-semibold text-[#0B0B0D]"
                        : "border-white/10 bg-[#121215] text-zinc-300"
                    }`}
                  >
                    {eq.label}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap gap-2 pt-2">
              {FUNCTIONAL_PREFS.map((pref) => {
                const active = functionalPrefs.includes(pref);
                return (
                  <button
                    key={pref}
                    type="button"
                    onClick={() => togglePref(pref)}
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs transition ${
                      active
                        ? "border-[#C6FF3D]/50 bg-[#C6FF3D]/15 text-[#C6FF3D]"
                        : "border-white/10 bg-[#121215] text-zinc-400"
                    }`}
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    {pref}
                  </button>
                );
              })}
            </div>

            <label className="flex cursor-pointer items-center justify-between rounded-xl border border-white/10 bg-[#121215] px-4 py-3 text-xs text-zinc-300">
              <span>Enable joint-friendly scaling (reduces high-impact rebounding)</span>
              <input
                type="checkbox"
                checked={jointFriendly}
                onChange={(e) => setJointFriendly(e.target.checked)}
                className="h-4 w-4 accent-[#C6FF3D]"
              />
            </label>
          </section>

          <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#C6FF3D]/30 bg-[#171719] p-6 sm:flex-row sm:items-center">
            <div className="flex items-start gap-3">
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#C6FF3D]" />
              <p className="text-xs leading-relaxed text-zinc-300">
                Your profile automatically tunes your weekly plan, exercise recommendations,
                and dashboard telemetry. Educational guidance only — not medical advice.
              </p>
            </div>
            <button
              type="submit"
              disabled={submitting}
              className="glow-lime inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#C6FF3D] px-6 py-3.5 text-sm font-bold text-[#0B0B0D] transition hover:bg-[#d4ff6a]"
            >
              <Sparkles className="h-4 w-4" />
              {submitting ? "Generating Dashboard..." : "Save & Build My Dashboard"}
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </form>
      </main>

      <Footer />
    </div>
  );
}
