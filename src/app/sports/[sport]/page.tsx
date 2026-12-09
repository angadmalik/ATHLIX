import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2, Dumbbell, Flame, ShieldAlert } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ExerciseCard } from "@/components/ui/ExerciseCard";
import { EXERCISES_DATA } from "@/data/exercises";
import { TRAINING_PROGRAMS_DATA } from "@/data/programs";
import { GOAL_LABELS, MUSCLE_GROUP_LABELS, SPORTS_DATA, getSportBySlug } from "@/data/sports";

export async function generateStaticParams() {
  return SPORTS_DATA.map((sport) => ({ sport: sport.slug }));
}

export default async function SportDetailPage({
  params,
}: {
  params: Promise<{ sport: string }>;
}) {
  const { sport: sportSlug } = await params;
  const sport = getSportBySlug(sportSlug);

  if (!sport) {
    notFound();
  }

  const sportExercises = EXERCISES_DATA.filter((ex) =>
    ex.relatedSports.includes(sport.slug)
  );
  const sportPrograms = TRAINING_PROGRAMS_DATA.filter(
    (prog) => prog.sportSlug === sport.slug || (prog.mode === "athlete" && !prog.sportSlug)
  );
  const fallbackPrograms =
    sportPrograms.length > 0
      ? sportPrograms
      : TRAINING_PROGRAMS_DATA.filter((prog) => prog.mode === "athlete");

  return (
    <div className="flex min-h-screen flex-col bg-[#0B0B0D]">
      <Navbar />

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-12 sm:px-6 lg:px-8">
        <Link
          href="/sports"
          className="inline-flex items-center gap-2 text-sm text-zinc-400 transition hover:text-[#C6FF3D]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to all sports
        </Link>

        {/* Sport Hero Overview */}
        <section className="mt-6 grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="space-y-5 lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#C6FF3D]/30 bg-[#C6FF3D]/10 px-3 py-1 font-mono text-xs uppercase text-[#C6FF3D]">
              {sport.category}
            </span>
            <h1 className="font-[family-name:var(--font-display)] text-4xl font-bold tracking-tight text-white sm:text-5xl">
              {sport.name} Performance Lab
            </h1>
            <p className="text-lg font-medium text-zinc-200">{sport.tagline}</p>
            <p className="text-sm leading-relaxed text-zinc-400 sm:text-base">
              {sport.overview}
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href={`/programs?mode=athlete&sport=${sport.slug}`}
                className="glow-lime inline-flex items-center gap-2 rounded-xl bg-[#C6FF3D] px-5 py-3 text-sm font-bold text-[#0B0B0D] transition hover:bg-[#d4ff6a]"
              >
                <Flame className="h-4 w-4" />
                Generate {sport.name} Plan
              </Link>
              <Link
                href={`/exercises?sport=${sport.slug}`}
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-[#171719] px-5 py-3 text-sm font-semibold text-white transition hover:border-[#C6FF3D]/40"
              >
                Filter {sport.name} Exercises
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative aspect-[16/10] overflow-hidden rounded-3xl border border-white/10 bg-[#171719]">
              <Image
                src={sport.image}
                alt={`${sport.name} performance visual`}
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0D]/80 via-transparent to-transparent" />
            </div>
          </div>
        </section>

        {/* Required Athletic Abilities + Muscle Groups + Goals */}
        <section className="mt-14 grid gap-6 lg:grid-cols-3">
          {/* Athletic Demand Metrics */}
          <div className="card-surface p-6 lg:col-span-2">
            <h2 className="font-[family-name:var(--font-display)] text-xl font-bold text-white">
              Required Athletic Abilities
            </h2>
            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              {sport.demandProfile.map((item) => (
                <div
                  key={item.label}
                  className="rounded-xl border border-white/[0.06] bg-[#121215] p-4"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-white">
                      {item.label}
                    </span>
                    <span className="font-mono text-sm font-bold text-[#C6FF3D]">
                      {item.score}/100
                    </span>
                  </div>
                  <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/[0.08]">
                    <div
                      className="h-full rounded-full bg-[#C6FF3D]"
                      style={{ width: `${item.score}%` }}
                    />
                  </div>
                  <p className="mt-2.5 text-xs leading-relaxed text-zinc-400">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-6 grid gap-2 sm:grid-cols-2">
              {sport.requiredAbilities.map((ability) => (
                <div
                  key={ability}
                  className="flex items-start gap-2 text-sm text-zinc-300"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#C6FF3D]" />
                  <span>{ability}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Muscle Groups & Goals */}
          <div className="space-y-6">
            <div className="card-surface p-6">
              <h2 className="font-[family-name:var(--font-display)] text-lg font-bold text-white">
                Relevant Muscle Groups
              </h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {sport.primaryMuscles.map((muscle) => (
                  <Link
                    key={muscle}
                    href={`/exercises?muscle=${muscle}`}
                    className="rounded-xl border border-white/10 bg-[#121215] px-3 py-1.5 text-xs font-medium text-zinc-200 transition hover:border-[#C6FF3D]/40 hover:text-[#C6FF3D]"
                  >
                    {MUSCLE_GROUP_LABELS[muscle]?.name ?? muscle}
                  </Link>
                ))}
              </div>
            </div>

            <div className="card-surface p-6">
              <h2 className="font-[family-name:var(--font-display)] text-lg font-bold text-white">
                Performance Goals
              </h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {sport.performanceGoals.map((goal) => (
                  <span
                    key={goal}
                    className="rounded-full border border-[#C6FF3D]/30 bg-[#C6FF3D]/10 px-3 py-1 text-xs font-medium text-[#C6FF3D]"
                  >
                    {GOAL_LABELS[goal]?.name ?? goal}
                  </span>
                ))}
              </div>
            </div>

            <div className="card-surface p-6">
              <h2 className="flex items-center gap-2 font-[family-name:var(--font-display)] text-base font-bold text-white">
                <ShieldAlert className="h-4 w-4 text-[#C6FF3D]" />
                Training Focus Notes
              </h2>
              <ul className="mt-3 space-y-2 text-xs leading-relaxed text-zinc-400">
                {sport.keyFocusNotes.map((note) => (
                  <li key={note}>• {note}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Sport-Specific Exercises */}
        <section className="mt-16">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold text-white">
                {sport.name}-Specific Exercises
              </h2>
              <p className="mt-1 text-sm text-zinc-400">
                High-transfer movements mapped to {sport.name.toLowerCase()} biomechanics.
              </p>
            </div>
            <Link
              href={`/exercises?sport=${sport.slug}`}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#C6FF3D] hover:underline"
            >
              View in library
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {sportExercises.slice(0, 6).map((exercise) => (
              <ExerciseCard key={exercise.id} exercise={exercise} />
            ))}
          </div>
        </section>

        {/* Recommended Training Programs */}
        <section className="mt-16">
          <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold text-white">
            Recommended Training Programs
          </h2>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {fallbackPrograms.map((program) => (
              <Link
                key={program.id}
                href={`/programs/${program.slug}`}
                className="group card-surface p-6"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="rounded-full bg-[#C6FF3D]/15 px-2.5 py-0.5 font-mono uppercase text-[#C6FF3D]">
                    {program.level}
                  </span>
                  <span className="font-mono text-zinc-400">
                    {program.daysPerWeek} days/wk • {program.sessionMinutes} min
                  </span>
                </div>
                <h3 className="mt-4 font-[family-name:var(--font-display)] text-xl font-bold text-white group-hover:text-[#C6FF3D]">
                  {program.title}
                </h3>
                <p className="mt-2 text-sm text-zinc-400">{program.summary}</p>
                <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#C6FF3D]">
                  <Dumbbell className="h-3.5 w-3.5" />
                  Open full weekly schedule
                  <ArrowRight className="h-3.5 w-3.5" />
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
