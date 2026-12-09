"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  AlertCircle,
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  Clock,
  Cpu,
  Dumbbell,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  RotateCcw,
} from "lucide-react";
import { ModeToggle } from "@/components/ui/ModeToggle";
import { useAthlix } from "@/components/providers/AuthProvider";
import { EQUIPMENT_OPTIONS, EXPERIENCE_OPTIONS } from "@/data/fitness";
import { GOAL_LABELS, SPORTS_DATA } from "@/data/sports";
import { getExerciseBySlug } from "@/data/exercises";
import { TRAINING_PROGRAMS_DATA } from "@/data/programs";
import { generateTrainingPlan } from "@/lib/plan-engine";
import type {
  EquipmentId,
  ExperienceLevel,
  GeneratedPlan,
  PerformanceGoalSlug,
  SportSlug,
  TrainingMode,
} from "@/types/athlix";

const ATHLETE_GOALS: PerformanceGoalSlug[] = [
  "jumping-ability",
  "speed",
  "agility",
  "endurance",
  "coordination",
  "strength",
  "mobility",
];

const EVERYDAY_GOALS: PerformanceGoalSlug[] = [
  "strength",
  "mobility",
  "endurance",
  "flexibility",
  "balance",
  "wellbeing",
];

export function PlanBuilderClient() {
  const searchParams = useSearchParams();
  const { state, setActivePlan, logWorkout, undoWorkout } = useAthlix();

  const paramMode = searchParams.get("mode") as TrainingMode | null;
  const paramSport = searchParams.get("sport") as SportSlug | null;
  const paramLevel = searchParams.get("level") as ExperienceLevel | null;
  const paramGoals = searchParams.get("goals");
  const paramEquip = searchParams.get("equipment");

  const [mode, setMode] = useState<TrainingMode>(
    paramMode === "everyday" || paramMode === "athlete"
      ? paramMode
      : state.profile.activeMode
  );
  const [sportSlug, setSportSlug] = useState<SportSlug>(
    paramSport && SPORTS_DATA.some((s) => s.slug === paramSport)
      ? paramSport
      : state.profile.selectedSport
  );
  const [goals, setGoals] = useState<PerformanceGoalSlug[]>(
    paramGoals
      ? (paramGoals.split(",") as PerformanceGoalSlug[])
      : state.profile.goals
  );
  const [experience, setExperience] = useState<ExperienceLevel>(
    paramLevel ?? state.profile.experienceLevel
  );
  const [equipment, setEquipment] = useState<EquipmentId[]>(
    paramEquip
      ? (paramEquip.split(",") as EquipmentId[])
      : state.profile.availableEquipment
  );
  const [daysPerWeek, setDaysPerWeek] = useState<number>(state.profile.weeklyAvailability);
  const [sessionMinutes, setSessionMinutes] = useState<30 | 45 | 60 | 75>(
    state.profile.preferredSessionMinutes
  );
  const [jointFriendly, setJointFriendly] = useState<boolean>(
    state.profile.jointFriendlyPreference
  );

  const [generatedPlan, setGeneratedPlan] = useState<GeneratedPlan>(() =>
    generateTrainingPlan({
      mode,
      sportSlug: mode === "athlete" ? sportSlug : undefined,
      goals,
      experience,
      equipment,
      daysPerWeek,
      sessionMinutes,
      age: state.profile.age ?? undefined,
      jointFriendly,
    })
  );
  const [selectedDayNum, setSelectedDayNum] = useState<number>(1);
  const [isGenerating, setIsGenerating] = useState(false);
  const [activatedBanner, setActivatedBanner] = useState(false);

  const availableGoals = mode === "athlete" ? ATHLETE_GOALS : EVERYDAY_GOALS;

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

  const handleModeChange = (nextMode: TrainingMode) => {
    setMode(nextMode);
    setGoals(
      nextMode === "athlete"
        ? ["jumping-ability", "agility", "strength"]
        : ["strength", "mobility", "wellbeing"]
    );
  };

  const handleGenerate = async () => {
    setIsGenerating(true);
    setActivatedBanner(false);
    try {
      const res = await fetch("/api/plans/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode,
          sportSlug: mode === "athlete" ? sportSlug : undefined,
          goals,
          experience,
          equipment,
          daysPerWeek,
          sessionMinutes,
          age: state.profile.age ?? undefined,
          jointFriendly,
        }),
      });
      if (res.ok) {
        const data = await res.json();
        setGeneratedPlan(data.plan);
        setSelectedDayNum(1);
        setIsGenerating(false);
        return;
      }
    } catch {
      // Fallback to local engine if network unavailable
    }

    const fallback = generateTrainingPlan({
      mode,
      sportSlug: mode === "athlete" ? sportSlug : undefined,
      goals,
      experience,
      equipment,
      daysPerWeek,
      sessionMinutes,
      age: state.profile.age ?? undefined,
      jointFriendly,
    });
    setGeneratedPlan(fallback);
    setSelectedDayNum(1);
    setIsGenerating(false);
  };

  const handleSaveActive = async () => {
    await setActivePlan(generatedPlan);
    setActivatedBanner(true);
    setTimeout(() => setActivatedBanner(false), 3500);
  };

  const selectedDay = useMemo(
    () =>
      generatedPlan.weeklySchedule.find((d) => d.dayNumber === selectedDayNum) ??
      generatedPlan.weeklySchedule[0],
    [generatedPlan.weeklySchedule, selectedDayNum]
  );

  const isSelectedDayLogged = state.completedDayKeys.includes(
    `${generatedPlan.id}:${selectedDay.dayNumber}`
  );
  const selectedDayLog = state.workoutLogs.find(
    (log) => log.programSlug === generatedPlan.id && log.dayNumber === selectedDay.dayNumber
  );

  const handleCompleteSelectedDay = async () => {
    await logWorkout({
      programSlug: generatedPlan.id,
      programTitle: generatedPlan.title,
      dayNumber: selectedDay.dayNumber,
      dayTitle: selectedDay.title,
      mode: generatedPlan.mode,
      durationMinutes: selectedDay.estimatedMinutes,
      completedExercises: selectedDay.exercises.length,
      totalExercises: selectedDay.exercises.length,
      rpe: selectedDay.isRecoveryDay ? 4 : 7,
      notes: "Completed via Training Plan Builder",
    });
  };

  return (
    <div className="space-y-16">
      <div className="grid gap-8 lg:grid-cols-12">
        {/* Left Controls Panel */}
        <div className="card-surface space-y-6 p-6 lg:col-span-5">
          <div className="flex items-center gap-2 text-[#C6FF3D]">
            <Cpu className="h-5 w-5" />
            <h2 className="font-[family-name:var(--font-display)] text-xl font-bold text-white">
              Plan Configuration
            </h2>
          </div>

          <div>
            <span className="mb-2 block text-xs font-semibold uppercase tracking-wider text-zinc-400">
              1. Training Mode
            </span>
            <ModeToggle mode={mode} onChange={handleModeChange} compact />
          </div>

          {mode === "athlete" && (
            <div>
              <label htmlFor="builder-sport" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-zinc-400">
                2. Sport Focus
              </label>
              <select
                id="builder-sport"
                value={sportSlug}
                onChange={(e) => setSportSlug(e.target.value as SportSlug)}
                className="w-full rounded-xl border border-white/10 bg-[#121215] px-3.5 py-2.5 text-sm text-white"
              >
                {SPORTS_DATA.map((sport) => (
                  <option key={sport.slug} value={sport.slug}>
                    {sport.name} — {sport.category}
                  </option>
                ))}
              </select>
            </div>
          )}

          <div>
            <span className="mb-2 block text-xs font-semibold uppercase tracking-wider text-zinc-400">
              {mode === "athlete" ? "3." : "2."} Training Goals
            </span>
            <div className="flex flex-wrap gap-2">
              {availableGoals.map((g) => {
                const active = goals.includes(g);
                return (
                  <button
                    key={g}
                    type="button"
                    onClick={() => toggleGoal(g)}
                    className={`rounded-xl border px-3 py-1.5 text-xs font-medium transition ${
                      active
                        ? "border-[#C6FF3D] bg-[#C6FF3D] font-semibold text-[#0B0B0D]"
                        : "border-white/10 bg-[#121215] text-zinc-300 hover:border-white/25"
                    }`}
                  >
                    {GOAL_LABELS[g]?.name ?? g}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <span className="mb-2 block text-xs font-semibold uppercase tracking-wider text-zinc-400">
              Experience Level
            </span>
            <div className="grid grid-cols-3 gap-2">
              {EXPERIENCE_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setExperience(opt.id)}
                  className={`rounded-xl border py-2 text-xs font-semibold transition ${
                    experience === opt.id
                      ? "border-[#C6FF3D] bg-[#C6FF3D]/15 text-[#C6FF3D]"
                      : "border-white/10 bg-[#121215] text-zinc-300"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="builder-days" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-zinc-400">
                Training Days / Wk
              </label>
              <select
                id="builder-days"
                value={daysPerWeek}
                onChange={(e) => setDaysPerWeek(Number(e.target.value))}
                className="w-full rounded-xl border border-white/10 bg-[#121215] px-3 py-2.5 text-sm text-white"
              >
                {[2, 3, 4, 5, 6].map((d) => (
                  <option key={d} value={d}>
                    {d} days / week
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="builder-duration" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-zinc-400">
                Session Duration
              </label>
              <select
                id="builder-duration"
                value={sessionMinutes}
                onChange={(e) =>
                  setSessionMinutes(Number(e.target.value) as 30 | 45 | 60 | 75)
                }
                className="w-full rounded-xl border border-white/10 bg-[#121215] px-3 py-2.5 text-sm text-white"
              >
                {[30, 45, 60, 75].map((m) => (
                  <option key={m} value={m}>
                    {m} minutes
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <span className="mb-2 block text-xs font-semibold uppercase tracking-wider text-zinc-400">
              Available Equipment
            </span>
            <div className="flex flex-wrap gap-1.5">
              {EQUIPMENT_OPTIONS.map((eq) => {
                const active = equipment.includes(eq.id);
                return (
                  <button
                    key={eq.id}
                    type="button"
                    onClick={() => toggleEquipment(eq.id)}
                    className={`rounded-lg border px-2.5 py-1 text-xs transition ${
                      active
                        ? "border-[#C6FF3D] bg-[#C6FF3D]/15 font-semibold text-[#C6FF3D]"
                        : "border-white/10 bg-[#121215] text-zinc-400"
                    }`}
                  >
                    {eq.label}
                  </button>
                );
              })}
            </div>
          </div>

          <label className="flex cursor-pointer items-center justify-between rounded-xl border border-white/10 bg-[#121215] px-4 py-3 text-xs text-zinc-300">
            <span>Prioritize joint-friendly / low-impact progressions</span>
            <input
              type="checkbox"
              checked={jointFriendly}
              onChange={(e) => setJointFriendly(e.target.checked)}
              className="h-4 w-4 accent-[#C6FF3D]"
            />
          </label>

          <button
            type="button"
            onClick={handleGenerate}
            disabled={isGenerating}
            className="glow-lime flex w-full items-center justify-center gap-2 rounded-xl bg-[#C6FF3D] py-3.5 text-sm font-bold text-[#0B0B0D] transition hover:bg-[#d4ff6a] disabled:opacity-60"
          >
            <RefreshCw className={`h-4 w-4 ${isGenerating ? "animate-spin" : ""}`} />
            {isGenerating ? "Generating Plan..." : "Generate Adaptive Training Plan"}
          </button>
        </div>

        {/* Right Generated Weekly Schedule & Workout Inspector */}
        <div className="space-y-6 lg:col-span-7">
          <div className="card-surface space-y-5 p-6">
            <div className="flex flex-col justify-between gap-4 border-b border-white/[0.08] pb-5 sm:flex-row sm:items-center">
              <div>
                <span className="font-mono text-xs uppercase text-[#C6FF3D]">
                  Rules-Based Output
                </span>
                <h2 className="mt-1 font-[family-name:var(--font-display)] text-2xl font-bold text-white">
                  {generatedPlan.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={handleSaveActive}
                className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-[#C6FF3D]/40 bg-[#C6FF3D]/10 px-4 py-2.5 text-xs font-bold text-[#C6FF3D] transition hover:bg-[#C6FF3D] hover:text-[#0B0B0D]"
              >
                <Sparkles className="h-4 w-4" />
                Save to My Dashboard
              </button>
            </div>

            {activatedBanner && (
              <div className="flex items-center justify-between rounded-xl border border-[#C6FF3D]/40 bg-[#C6FF3D]/10 px-4 py-2.5 text-xs text-[#C6FF3D]">
                <span className="inline-flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4" />
                  Plan saved as active on your Dashboard.
                </span>
                <Link href="/dashboard" className="font-bold underline">
                  Open Dashboard →
                </Link>
              </div>
            )}

            {/* Transparent Rules Rationale */}
            <div className="rounded-2xl border border-white/[0.06] bg-[#121215] p-4">
              <p className="flex items-center gap-2 font-mono text-xs uppercase text-zinc-300">
                <ShieldCheck className="h-4 w-4 text-[#C6FF3D]" />
                Why this plan was generated
              </p>
              <ul className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-zinc-400">
                {generatedPlan.rationale.map((line) => (
                  <li key={line}>• {line}</li>
                ))}
              </ul>
              <p className="mt-3 border-t border-white/[0.06] pt-2.5 text-xs text-zinc-300">
                <strong className="text-[#C6FF3D]">Progression Rule:</strong>{" "}
                {generatedPlan.progressionNote}
              </p>
            </div>

            {/* 7-Day Selector Tabs */}
            <div>
              <p className="mb-2.5 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-zinc-400">
                <CalendarDays className="h-4 w-4 text-[#C6FF3D]" />
                7-Day Weekly Schedule
              </p>
              <div className="grid grid-cols-7 gap-1.5">
                {generatedPlan.weeklySchedule.map((day) => {
                  const active = day.dayNumber === selectedDay.dayNumber;
                  const done = state.completedDayKeys.includes(
                    `${generatedPlan.id}:${day.dayNumber}`
                  );
                  return (
                    <button
                      key={day.dayNumber}
                      type="button"
                      onClick={() => setSelectedDayNum(day.dayNumber)}
                      className={`flex flex-col items-center rounded-xl border p-2 text-center transition ${
                        active
                          ? "border-[#C6FF3D] bg-[#C6FF3D] text-[#0B0B0D]"
                          : day.isRecoveryDay
                            ? "border-white/[0.06] bg-[#121215] text-zinc-400 hover:border-white/20"
                            : "border-white/10 bg-[#171719] text-white hover:border-[#C6FF3D]/40"
                      }`}
                    >
                      <span className="font-mono text-[10px] font-bold uppercase">
                        {day.dayName.slice(0, 3)}
                      </span>
                      <span className="mt-1 text-[10px] leading-tight">
                        {done ? "Done" : day.isRecoveryDay ? "Rest" : "Train"}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Selected Day Workout Details */}
            <div className="rounded-2xl border border-white/[0.08] bg-[#121215] p-5">
              <div className="flex flex-col justify-between gap-3 border-b border-white/[0.08] pb-4 sm:flex-row sm:items-center">
                <div>
                  <span className="font-mono text-xs uppercase text-[#C6FF3D]">
                    {selectedDay.dayName} • {selectedDay.isRecoveryDay ? "Recovery Day" : "Training Session"}
                  </span>
                  <h3 className="mt-1 font-[family-name:var(--font-display)] text-xl font-bold text-white">
                    {selectedDay.title}
                  </h3>
                  <p className="text-xs text-zinc-400">{selectedDay.focus}</p>
                </div>

                <div className="flex items-center gap-3">
                  <span className="inline-flex items-center gap-1 rounded-lg border border-white/10 px-2.5 py-1 font-mono text-xs text-zinc-300">
                    <Clock className="h-3.5 w-3.5 text-[#C6FF3D]" />
                    {selectedDay.estimatedMinutes} min
                  </span>
                  <button
                    type="button"
                    onClick={() => selectedDayLog ? void undoWorkout(selectedDayLog.id) : void handleCompleteSelectedDay()}
                    className={`inline-flex min-h-10 items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                      isSelectedDayLogged
                        ? "border border-emerald-400/30 bg-emerald-400/15 text-emerald-300"
                        : "bg-[#C6FF3D] text-[#0B0B0D] hover:bg-[#d4ff6a]"
                    }`}
                  >
                    {isSelectedDayLogged ? <RotateCcw className="h-3.5 w-3.5" /> : <CheckCircle2 className="h-3.5 w-3.5" />}
                    {isSelectedDayLogged ? "Undo completion" : "Mark Complete"}
                  </button>
                </div>
              </div>

              {selectedDay.warmup.length > 0 && (
                <div className="mt-4">
                  <p className="font-mono text-[11px] uppercase text-zinc-400">Warm-Up</p>
                  <ul className="mt-1.5 space-y-1 text-xs text-zinc-300">
                    {selectedDay.warmup.map((w) => (
                      <li key={w}>• {w}</li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="mt-4 space-y-2.5">
                <p className="font-mono text-[11px] uppercase text-zinc-400">
                  {selectedDay.exercises.length > 0 ? "Workout Prescriptions" : "Recovery Guidance"}
                </p>
                {selectedDay.exercises.length === 0 ? (
                  <p className="rounded-xl border border-white/[0.06] bg-[#171719] p-4 text-xs text-zinc-400">
                    Full rest day — prioritize 7–9 hours of sleep, hydration, and light walking.
                  </p>
                ) : (
                  selectedDay.exercises.map((item, idx) => {
                    const ex = getExerciseBySlug(item.exerciseSlug);
                    return (
                      <div
                        key={`${item.exerciseSlug}-${idx}`}
                        className="flex flex-col justify-between gap-2 rounded-xl border border-white/[0.07] bg-[#171719] p-3.5 sm:flex-row sm:items-center"
                      >
                        <div>
                          <Link
                            href={`/exercises/${item.exerciseSlug}`}
                            className="text-sm font-semibold text-white hover:text-[#C6FF3D]"
                          >
                            {idx + 1}. {ex?.name ?? item.exerciseSlug}
                          </Link>
                          <p className="mt-0.5 text-xs text-zinc-400">
                            {item.notes ?? ex?.coachingCue}
                          </p>
                        </div>
                        <div className="flex shrink-0 items-center gap-2 font-mono text-xs">
                          <span className="rounded-md bg-[#C6FF3D]/15 px-2.5 py-1 text-[#C6FF3D]">
                            {item.sets} × {item.reps}
                          </span>
                          <span className="rounded-md border border-white/10 px-2 py-1 text-zinc-300">
                            Rest {item.restSeconds}s
                          </span>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>

              {selectedDay.cooldown.length > 0 && (
                <div className="mt-4 border-t border-white/[0.06] pt-3">
                  <p className="font-mono text-[11px] uppercase text-zinc-400">Cool-Down</p>
                  <p className="mt-1 text-xs text-zinc-300">
                    {selectedDay.cooldown.join(" • ")}
                  </p>
                </div>
              )}
            </div>

            {/* Medical Disclaimer */}
            <div className="flex items-start gap-2.5 rounded-xl border border-white/10 bg-[#121215] p-3.5 text-xs text-zinc-400">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-zinc-400" />
              <span>{generatedPlan.disclaimer}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Curated Program Templates */}
      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold text-white">
              Curated 4-Week Program Blueprints
            </h2>
            <p className="mt-1 text-sm text-zinc-400">
              Inspect complete multi-day sport and everyday fitness templates.
            </p>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {TRAINING_PROGRAMS_DATA.map((prog) => (
            <Link
              key={prog.id}
              href={`/programs/${prog.slug}`}
              className="group card-surface flex flex-col justify-between p-6"
            >
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="rounded-full bg-[#C6FF3D]/15 px-2.5 py-0.5 font-mono uppercase text-[#C6FF3D]">
                    {prog.mode === "athlete" ? prog.sportSlug ?? "Athlete" : "Everyday Fitness"}
                  </span>
                  <span className="rounded-full border border-white/10 px-2.5 py-0.5 font-mono uppercase text-zinc-300">
                    {prog.level}
                  </span>
                </div>
                <h3 className="mt-4 font-[family-name:var(--font-display)] text-xl font-bold text-white group-hover:text-[#C6FF3D]">
                  {prog.title}
                </h3>
                <p className="mt-2 text-sm text-zinc-400">{prog.summary}</p>
              </div>
              <div className="mt-5 flex items-center justify-between border-t border-white/[0.06] pt-4 text-xs text-zinc-300">
                <span className="inline-flex items-center gap-1.5">
                  <Dumbbell className="h-3.5 w-3.5 text-[#C6FF3D]" />
                  {prog.daysPerWeek} days/wk • {prog.sessionMinutes} min
                </span>
                <span className="inline-flex items-center gap-1 font-semibold text-[#C6FF3D]">
                  View Full Program
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
