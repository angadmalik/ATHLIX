"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CheckCircle2, Clock, RotateCcw, Sparkles } from "lucide-react";
import { useAthlix } from "@/components/providers/AuthProvider";
import { getExerciseBySlug } from "@/data/exercises";
import type { GeneratedPlan, TrainingProgram } from "@/types/athlix";

export function ProgramDetailClient({ program }: { program: TrainingProgram }) {
  const { state, setActivePlan, logWorkout, undoWorkout } = useAthlix();
  const [activated, setActivated] = useState(false);

  const handleActivate = async () => {
    const converted: GeneratedPlan = {
      id: program.slug,
      title: program.title,
      mode: program.mode,
      sportSlug: program.sportSlug,
      experience: program.level,
      daysPerWeek: program.daysPerWeek,
      sessionMinutes: program.sessionMinutes,
      goals: program.goals,
      equipment: program.equipmentRequired,
      rationale: [program.summary, program.progressionRule],
      progressionNote: program.progressionRule,
      disclaimer:
        "ATHLIX training programs provide structured educational fitness guidance and are not medical or individualized professional coaching advice.",
      weeklySchedule: program.days,
      createdAt: new Date().toISOString(),
    };
    await setActivePlan(converted);
    setActivated(true);
    setTimeout(() => setActivated(false), 3000);
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/10 bg-[#171719] p-5">
        <div>
          <p className="font-mono text-xs uppercase text-[#C6FF3D]">Progression Protocol</p>
          <p className="mt-1 text-sm text-zinc-300">{program.progressionRule}</p>
        </div>
        <button
          type="button"
          onClick={handleActivate}
          className="glow-lime inline-flex items-center gap-2 rounded-xl bg-[#C6FF3D] px-5 py-3 text-sm font-bold text-[#0B0B0D] transition hover:bg-[#d4ff6a]"
        >
          <Sparkles className="h-4 w-4" />
          {activated ? "Activated on Dashboard!" : "Set as Active Program"}
        </button>
      </div>

      <div className="space-y-4">
        {program.days.map((day) => {
          const isLogged = state.completedDayKeys.includes(
            `${program.slug}:${day.dayNumber}`
          );
          const dayLog = state.workoutLogs.find(
            (log) => log.programSlug === program.slug && log.dayNumber === day.dayNumber
          );
          return (
            <div key={day.dayNumber} className="card-surface p-6">
              <div className="flex flex-col justify-between gap-4 border-b border-white/[0.08] pb-4 sm:flex-row sm:items-center">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold uppercase text-[#C6FF3D]">
                      Day {day.dayNumber} • {day.dayName}
                    </span>
                    <span
                      className={`rounded-full px-2 py-0.5 font-mono text-[10px] uppercase ${
                        day.isRecoveryDay
                          ? "bg-white/[0.06] text-zinc-300"
                          : "bg-[#C6FF3D]/15 text-[#C6FF3D]"
                      }`}
                    >
                      {day.isRecoveryDay ? "Recovery" : "Workout"}
                    </span>
                  </div>
                  <h3 className="mt-1 font-[family-name:var(--font-display)] text-xl font-bold text-white">
                    {day.title}
                  </h3>
                  <p className="text-xs text-zinc-400">{day.focus}</p>
                </div>

                <div className="flex items-center gap-3">
                  <span className="inline-flex items-center gap-1 rounded-lg border border-white/10 px-2.5 py-1 font-mono text-xs text-zinc-300">
                    <Clock className="h-3.5 w-3.5 text-[#C6FF3D]" />
                    {day.estimatedMinutes} min
                  </span>
                  <button
                    type="button"
                    onClick={() => dayLog ? void undoWorkout(dayLog.id) : void logWorkout({
                        programSlug: program.slug,
                        programTitle: program.title,
                        dayNumber: day.dayNumber,
                        dayTitle: day.title,
                        mode: program.mode,
                        durationMinutes: day.estimatedMinutes,
                        completedExercises: day.exercises.length,
                        totalExercises: day.exercises.length,
                        rpe: day.isRecoveryDay ? 4 : 7,
                      })}
                    className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold transition ${
                      isLogged
                        ? "border border-emerald-400/30 bg-emerald-400/15 text-emerald-300"
                        : "bg-[#C6FF3D] text-[#0B0B0D] hover:bg-[#d4ff6a]"
                    }`}
                  >
                    {isLogged ? <RotateCcw className="h-3.5 w-3.5" /> : <CheckCircle2 className="h-3.5 w-3.5" />}
                    {isLogged ? "Undo completion" : "Log Workout"}
                  </button>
                </div>
              </div>

              {day.exercises.length > 0 ? (
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {day.exercises.map((item, idx) => {
                    const ex = getExerciseBySlug(item.exerciseSlug);
                    return (
                      <div
                        key={`${item.exerciseSlug}-${idx}`}
                        className="flex items-center justify-between gap-3 rounded-xl border border-white/[0.06] bg-[#121215] p-3.5"
                      >
                        <div>
                          <Link
                            href={`/exercises/${item.exerciseSlug}`}
                            className="text-sm font-semibold text-white hover:text-[#C6FF3D]"
                          >
                            {ex?.name ?? item.exerciseSlug}
                          </Link>
                          <p className="mt-0.5 text-xs text-zinc-400">
                            {item.notes ?? ex?.coachingCue}
                          </p>
                        </div>
                        <div className="shrink-0 text-right font-mono text-xs">
                          <p className="text-[#C6FF3D]">
                            {item.sets} × {item.reps}
                          </p>
                          <p className="text-zinc-500">Rest {item.restSeconds}s</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <p className="mt-4 text-xs text-zinc-400">
                  Scheduled rest & regeneration day. Focus on sleep, hydration, and light mobility.
                </p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
