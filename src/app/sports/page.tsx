import Link from "next/link";
import { ArrowRight, Flame, Target } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SportCard } from "@/components/ui/SportCard";
import { GOAL_LABELS, SPORTS_DATA } from "@/data/sports";
import type { PerformanceGoalSlug } from "@/types/athlix";

const ATHLETE_GOALS: PerformanceGoalSlug[] = [
  "jumping-ability",
  "speed",
  "agility",
  "endurance",
  "coordination",
  "strength",
  "mobility",
];

export default function SportsHubPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#0B0B0D]">
      <Navbar />

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-white/[0.08] pb-10 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Athlete Performance Mode"
            title="Choose your sport. Train its exact physical demands."
            subtitle="Every sport module breaks down primary movement demands, target muscle groups, sport-specific drills, and structured weekly programs."
          />
          <Link
            href="/programs"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#C6FF3D] px-5 py-3 text-sm font-bold text-[#0B0B0D] transition hover:bg-[#d4ff6a]"
          >
            <Flame className="h-4 w-4" />
            Build Custom Sport Plan
          </Link>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SPORTS_DATA.map((sport) => (
            <SportCard key={sport.id} sport={sport} />
          ))}
        </div>

        <section className="mt-20">
          <SectionHeading
            eyebrow="Performance Pillars"
            title="Core athletic qualities targeted across sports"
          />
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {ATHLETE_GOALS.map((slug) => {
              const goal = GOAL_LABELS[slug];
              return (
                <div key={slug} className="card-surface p-5">
                  <div className="flex items-center gap-2 text-[#C6FF3D]">
                    <Target className="h-4 w-4" />
                    <h3 className="font-[family-name:var(--font-display)] text-base font-bold text-white">
                      {goal.name}
                    </h3>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-zinc-400">
                    {goal.summary}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        <div className="mt-16 flex flex-col items-start justify-between gap-4 rounded-2xl border border-white/10 bg-[#171719] p-6 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-semibold text-white">
              Not training for a specific competitive sport right now?
            </p>
            <p className="text-xs text-zinc-400">
              Switch to Everyday Fitness for strength, mobility, balance, and general wellbeing.
            </p>
          </div>
          <Link
            href="/fitness"
            className="inline-flex items-center gap-2 rounded-xl border border-[#C6FF3D]/40 bg-[#C6FF3D]/10 px-4 py-2.5 text-sm font-semibold text-[#C6FF3D] hover:bg-[#C6FF3D]/20"
          >
            Explore Everyday Fitness
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
}
