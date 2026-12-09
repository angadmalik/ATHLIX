import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  Dumbbell,
  Play,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { EXERCISES_DATA, getExerciseBySlug } from "@/data/exercises";
import { MUSCLE_GROUP_LABELS } from "@/data/sports";

export async function generateStaticParams() {
  return EXERCISES_DATA.map((exercise) => ({ exercise: exercise.slug }));
}

export default async function ExerciseDetailPage({
  params,
}: {
  params: Promise<{ exercise: string }>;
}) {
  const { exercise: slug } = await params;
  const exercise = getExerciseBySlug(slug);

  if (!exercise) {
    notFound();
  }

  return (
    <div className="flex min-h-screen flex-col bg-[#0B0B0D]">
      <Navbar />

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-12 sm:px-6 lg:px-8">
        <Link
          href="/exercises"
          className="inline-flex items-center gap-2 text-sm text-zinc-400 transition hover:text-[#C6FF3D]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Exercise Library
        </Link>

        {/* Top Summary & Visual Demo */}
        <div className="mt-6 grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="relative aspect-[16/10] overflow-hidden rounded-3xl border border-white/10 bg-[#171719]">
              <Image
                src={exercise.image}
                alt={exercise.name}
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0D]/85 via-transparent to-transparent" />
              <div className="absolute right-4 bottom-4 left-4 flex items-center justify-between rounded-2xl border border-white/15 bg-[#0B0B0D]/80 px-4 py-3 backdrop-blur-md">
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#C6FF3D] text-[#0B0B0D]">
                    <Play className="h-4 w-4 fill-current" />
                  </span>
                  <div>
                    <p className="font-mono text-xs font-semibold text-white">
                      Video tutorials
                    </p>
                    <p className="text-[11px] text-zinc-400">
                      Search for this exercise below
                    </p>
                  </div>
                </div>
                <span className="font-mono text-xs text-[#C6FF3D]">YouTube</span>
              </div>
            </div>
            <a
              href={`https://www.youtube.com/results?search_query=${encodeURIComponent(`${exercise.name} exercise tutorial proper form`)}`}
              target="_blank"
              rel="noreferrer"
              className="mt-3 inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#C6FF3D] px-4 py-2.5 text-sm font-bold text-[#0B0B0D] transition hover:bg-[#d4ff6a]"
            >
              <Play className="h-4 w-4 fill-current" />
              Watch video tutorials
              <ArrowUpRight className="h-4 w-4" />
              <span className="sr-only">opens in a new tab</span>
            </a>
          </div>

          <div className="space-y-5 lg:col-span-6">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-[#C6FF3D]/15 px-3 py-1 font-mono text-xs uppercase text-[#C6FF3D]">
                {exercise.type}
              </span>
              <span className="rounded-full border border-white/10 bg-[#171719] px-3 py-1 font-mono text-xs uppercase text-zinc-200">
                {exercise.difficulty}
              </span>
            </div>

            <h1 className="font-[family-name:var(--font-display)] text-3xl font-bold text-white sm:text-4xl">
              {exercise.name}
            </h1>

            <p className="text-base leading-relaxed text-zinc-300">
              {exercise.description}
            </p>

            <div className="rounded-2xl border border-[#C6FF3D]/30 bg-[#C6FF3D]/5 p-4">
              <p className="flex items-center gap-2 font-mono text-xs uppercase text-[#C6FF3D]">
                <Sparkles className="h-3.5 w-3.5" />
                Key Coaching Cue
              </p>
              <p className="mt-1 text-sm font-medium text-white">
                &ldquo;{exercise.coachingCue}&rdquo;
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-white/[0.08] bg-[#171719] p-4">
                <p className="font-mono text-[11px] uppercase text-zinc-400">
                  Target Muscle Groups
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {exercise.targetMuscles.map((muscle) => (
                    <span
                      key={muscle}
                      className="rounded-md bg-white/[0.06] px-2 py-0.5 text-xs text-zinc-200"
                    >
                      {MUSCLE_GROUP_LABELS[muscle]?.name ?? muscle}
                    </span>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-white/[0.08] bg-[#171719] p-4">
                <p className="font-mono text-[11px] uppercase text-zinc-400">
                  Equipment Required
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {exercise.equipment.map((eq) => (
                    <span
                      key={eq}
                      className="inline-flex items-center gap-1 rounded-md bg-white/[0.06] px-2 py-0.5 text-xs text-zinc-200"
                    >
                      <Dumbbell className="h-3 w-3 text-[#C6FF3D]" />
                      {eq.replace(/_/g, " ")}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-400">
              <span>Related Sports:</span>
              {exercise.relatedSports.map((sport) => (
                <Link
                  key={sport}
                  href={sport === "everyday" ? "/fitness" : `/sports/${sport}`}
                  className="rounded-full border border-white/10 px-2.5 py-0.5 capitalize text-zinc-200 hover:border-[#C6FF3D]/40 hover:text-[#C6FF3D]"
                >
                  {sport}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Instructions, Common Mistakes & Safety */}
        <section className="mt-12 grid gap-6 lg:grid-cols-3">
          <div className="card-surface p-6 lg:col-span-1">
            <h2 className="flex items-center gap-2 font-[family-name:var(--font-display)] text-lg font-bold text-white">
              <CheckCircle2 className="h-5 w-5 text-[#C6FF3D]" />
              Step-by-Step Instructions
            </h2>
            <ol className="mt-4 space-y-3 text-sm text-zinc-300">
              {exercise.instructions.map((step, index) => (
                <li key={step} className="flex gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#C6FF3D]/15 font-mono text-xs font-bold text-[#C6FF3D]">
                    {index + 1}
                  </span>
                  <span className="leading-relaxed">{step}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className="card-surface p-6 lg:col-span-1">
            <h2 className="flex items-center gap-2 font-[family-name:var(--font-display)] text-lg font-bold text-white">
              <AlertTriangle className="h-5 w-5 text-amber-400" />
              Common Mistakes
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-zinc-300">
              {exercise.commonMistakes.map((mistake) => (
                <li
                  key={mistake}
                  className="rounded-xl border border-amber-400/15 bg-amber-400/5 p-3 leading-relaxed"
                >
                  {mistake}
                </li>
              ))}
            </ul>
          </div>

          <div className="card-surface p-6 lg:col-span-1">
            <h2 className="flex items-center gap-2 font-[family-name:var(--font-display)] text-lg font-bold text-white">
              <ShieldCheck className="h-5 w-5 text-emerald-400" />
              Safety Instructions
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-zinc-300">
              {exercise.safetyInstructions.map((cue) => (
                <li
                  key={cue}
                  className="rounded-xl border border-emerald-400/15 bg-emerald-400/5 p-3 leading-relaxed"
                >
                  {cue}
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
