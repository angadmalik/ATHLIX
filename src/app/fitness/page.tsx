"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, HeartPulse, ShieldCheck, Sparkles } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ExerciseCard } from "@/components/ui/ExerciseCard";
import { EQUIPMENT_OPTIONS, EVERYDAY_FITNESS_PILLARS, EXPERIENCE_OPTIONS } from "@/data/fitness";
import { EXERCISES_DATA } from "@/data/exercises";
import { TRAINING_PROGRAMS_DATA } from "@/data/programs";
import type { EquipmentId, ExperienceLevel, PerformanceGoalSlug } from "@/types/athlix";

export default function EverydayFitnessPage() {
  const [selectedGoals, setSelectedGoals] = useState<PerformanceGoalSlug[]>([
    "strength",
    "mobility",
    "wellbeing",
  ]);
  const [experience, setExperience] = useState<ExperienceLevel>("beginner");
  const [equipment, setEquipment] = useState<EquipmentId[]>(["bodyweight", "dumbbells"]);
  const [preferenceNote, setPreferenceNote] = useState("Low-impact & joint-friendly");

  const toggleGoal = (slug: PerformanceGoalSlug) => {
    setSelectedGoals((prev) =>
      prev.includes(slug) ? (prev.length > 1 ? prev.filter((g) => g !== slug) : prev) : [...prev, slug]
    );
  };

  const toggleEquipment = (id: EquipmentId) => {
    setEquipment((prev) =>
      prev.includes(id) ? (prev.length > 1 ? prev.filter((e) => e !== id) : prev) : [...prev, id]
    );
  };

  const matchedExercises = useMemo(() => {
    return EXERCISES_DATA.filter((ex) => {
      const fitsEveryday = ex.relatedSports.includes("everyday");
      const fitsLevel =
        experience === "beginner"
          ? ex.difficulty === "beginner"
          : experience === "intermediate"
            ? ex.difficulty !== "advanced"
            : true;
      const fitsEquip = ex.equipment.some(
        (eq) => eq === "bodyweight" || equipment.includes(eq)
      );
      return fitsEveryday && fitsLevel && fitsEquip;
    }).slice(0, 6);
  }, [equipment, experience]);

  const everydayPrograms = TRAINING_PROGRAMS_DATA.filter((p) => p.mode === "everyday");

  const builderQuery = `/programs?mode=everyday&goals=${selectedGoals.join(",")}&level=${experience}&equipment=${equipment.join(",")}`;

  return (
    <div className="flex min-h-screen flex-col bg-[#0B0B0D]">
      <Navbar />

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-14 sm:px-6 lg:px-8">
        {/* Hero */}
        <section className="grid gap-8 border-b border-white/[0.08] pb-12 lg:grid-cols-12 lg:items-center">
          <div className="space-y-5 lg:col-span-7">
            <SectionHeading
              eyebrow="Everyday Fitness Mode"
              title="Strength, mobility & energy built for real life."
              subtitle="Designed for people who want resilient joints, steady stamina, and sustainable daily movement — with zero body-shaming, zero unrealistic ideals, and zero automatic weight prescriptions."
            />
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href={builderQuery}
                className="glow-lime inline-flex items-center gap-2 rounded-xl bg-[#C6FF3D] px-5 py-3 text-sm font-bold text-[#0B0B0D] transition hover:bg-[#d4ff6a]"
              >
                Build My Everyday Plan
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/assessment"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-[#171719] px-5 py-3 text-sm font-semibold text-white transition hover:border-[#C6FF3D]/40"
              >
                Save in Smart Profile
              </Link>
            </div>
          </div>

          <div className="card-surface space-y-4 p-6 lg:col-span-5">
            <div className="flex items-center gap-2 text-[#C6FF3D]">
              <ShieldCheck className="h-5 w-5" />
              <h2 className="font-[family-name:var(--font-display)] text-lg font-bold text-white">
                Healthy Training Philosophy
              </h2>
            </div>
            <ul className="space-y-2.5 text-sm text-zinc-300">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#C6FF3D]" />
                <span>Progress is measured by movement confidence, energy, and consistency.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#C6FF3D]" />
                <span>Never automatically prescribes weight loss or weight gain targets.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#C6FF3D]" />
                <span>Mandatory rest and active recovery days prevent overload and fatigue.</span>
              </li>
            </ul>
          </div>
        </section>

        {/* 6 Pillars */}
        <section className="mt-14">
          <SectionHeading
            eyebrow="Six Core Pillars"
            title="Pick the qualities you want to cultivate"
            subtitle="Click any pillar below to include or remove it from your custom recommendation filter."
          />

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {EVERYDAY_FITNESS_PILLARS.map((pillar) => {
              const selected = selectedGoals.includes(pillar.goalSlug);
              return (
                <button
                  key={pillar.id}
                  type="button"
                  onClick={() => toggleGoal(pillar.goalSlug)}
                  className={`card-surface flex flex-col justify-between p-6 text-left transition ${
                    selected
                      ? "border-[#C6FF3D] bg-[#171719] shadow-[0_0_25px_-10px_rgba(198,255,61,0.4)]"
                      : "opacity-85 hover:opacity-100"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs uppercase text-[#C6FF3D]">
                        {pillar.recommendedFrequency}
                      </span>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                          selected
                            ? "bg-[#C6FF3D] text-[#0B0B0D]"
                            : "bg-white/[0.06] text-zinc-400"
                        }`}
                      >
                        {selected ? "Selected" : "Select"}
                      </span>
                    </div>
                    <h3 className="mt-3 font-[family-name:var(--font-display)] text-xl font-bold text-white">
                      {pillar.title}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-zinc-300">
                      {pillar.subtitle}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                      {pillar.description}
                    </p>
                  </div>

                  <div className="mt-5 border-t border-white/[0.06] pt-3 text-xs text-zinc-400">
                    <span className="font-semibold text-zinc-300">Focus: </span>
                    {pillar.sampleFocus}
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Interactive Preferences & Equipment Selector */}
        <section className="mt-16 grid gap-6 lg:grid-cols-12">
          <div className="card-surface space-y-6 p-6 lg:col-span-5">
            <div className="flex items-center gap-2 text-[#C6FF3D]">
              <Sparkles className="h-5 w-5" />
              <h2 className="font-[family-name:var(--font-display)] text-xl font-bold text-white">
                Tailor Your Experience
              </h2>
            </div>

            <div>
              <label className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                Experience Level
              </label>
              <div className="mt-2.5 grid gap-2">
                {EXPERIENCE_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setExperience(opt.id)}
                    className={`rounded-xl border p-3 text-left transition ${
                      experience === opt.id
                        ? "border-[#C6FF3D] bg-[#C6FF3D]/10"
                        : "border-white/10 bg-[#121215] hover:border-white/25"
                    }`}
                  >
                    <p className="text-sm font-semibold text-white">{opt.label}</p>
                    <p className="mt-0.5 text-xs text-zinc-400">{opt.description}</p>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                Available Equipment
              </label>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {EQUIPMENT_OPTIONS.slice(0, 7).map((item) => {
                  const active = equipment.includes(item.id);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => toggleEquipment(item.id)}
                      className={`rounded-xl border px-3 py-1.5 text-xs font-medium transition ${
                        active
                          ? "border-[#C6FF3D] bg-[#C6FF3D] text-[#0B0B0D] font-semibold"
                          : "border-white/10 bg-[#121215] text-zinc-300 hover:border-white/25"
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label
                htmlFor="training-preference-select"
                className="text-xs font-semibold uppercase tracking-wider text-zinc-400"
              >
                Training Preference
              </label>
              <select
                id="training-preference-select"
                value={preferenceNote}
                onChange={(e) => setPreferenceNote(e.target.value)}
                className="mt-2 w-full rounded-xl border border-white/10 bg-[#121215] px-3.5 py-2.5 text-sm text-white"
              >
                <option value="Low-impact & joint-friendly">Low-impact & joint-friendly</option>
                <option value="Short morning energy sessions">Short morning energy sessions</option>
                <option value="Balanced strength & mobility">Balanced strength & mobility</option>
                <option value="Stress decompression & flexibility">Stress decompression & flexibility</option>
              </select>
            </div>

            <Link
              href={builderQuery}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#C6FF3D] px-5 py-3 text-sm font-bold text-[#0B0B0D] transition hover:bg-[#d4ff6a]"
            >
              Generate Custom Everyday Plan
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="space-y-6 lg:col-span-7">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <HeartPulse className="h-5 w-5 text-[#C6FF3D]" />
                <h2 className="font-[family-name:var(--font-display)] text-xl font-bold text-white">
                  Matched Exercises ({matchedExercises.length})
                </h2>
              </div>
              <Link
                href="/exercises"
                className="text-xs font-semibold text-[#C6FF3D] hover:underline"
              >
                Open full library
              </Link>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              {matchedExercises.map((ex) => (
                <ExerciseCard key={ex.id} exercise={ex} />
              ))}
            </div>
          </div>
        </section>

        {/* Everyday Program Template */}
        <section className="mt-16">
          <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold text-white">
            Featured Everyday Blueprint
          </h2>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {everydayPrograms.map((program) => (
              <Link
                key={program.id}
                href={`/programs/${program.slug}`}
                className="group card-surface p-6"
              >
                <span className="rounded-full bg-[#C6FF3D]/15 px-2.5 py-0.5 font-mono text-xs uppercase text-[#C6FF3D]">
                  {program.fitnessPillar}
                </span>
                <h3 className="mt-4 font-[family-name:var(--font-display)] text-xl font-bold text-white group-hover:text-[#C6FF3D]">
                  {program.title}
                </h3>
                <p className="mt-2 text-sm text-zinc-400">{program.summary}</p>
                <p className="mt-4 font-mono text-xs text-zinc-300">
                  {program.daysPerWeek} days/wk • {program.sessionMinutes} min • {program.level}
                </p>
              </Link>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
