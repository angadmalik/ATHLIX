import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ShieldAlert } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ProgramDetailClient } from "@/components/programs/ProgramDetailClient";
import { TRAINING_PROGRAMS_DATA, getProgramBySlug } from "@/data/programs";

export async function generateStaticParams() {
  return TRAINING_PROGRAMS_DATA.map((p) => ({ program: p.slug }));
}

export default async function ProgramDetailPage({
  params,
}: {
  params: Promise<{ program: string }>;
}) {
  const { program: slug } = await params;
  const program = getProgramBySlug(slug);

  if (!program) {
    notFound();
  }

  return (
    <div className="flex min-h-screen flex-col bg-[#0B0B0D]">
      <Navbar />

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-12 sm:px-6 lg:px-8">
        <Link
          href="/programs"
          className="inline-flex items-center gap-2 text-sm text-zinc-400 transition hover:text-[#C6FF3D]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Training Plan Builder
        </Link>

        <header className="mt-6 space-y-4 border-b border-white/[0.08] pb-8">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="rounded-full bg-[#C6FF3D]/15 px-3 py-1 font-mono uppercase text-[#C6FF3D]">
              {program.mode === "athlete" ? "Athlete Performance" : "Everyday Fitness"}
            </span>
            <span className="rounded-full border border-white/10 px-3 py-1 font-mono uppercase text-zinc-300">
              {program.level}
            </span>
            <span className="font-mono text-zinc-400">
              {program.durationWeeks} weeks • {program.daysPerWeek} days/week •{" "}
              {program.sessionMinutes} min/session
            </span>
          </div>

          <h1 className="font-[family-name:var(--font-display)] text-3xl font-bold text-white sm:text-5xl">
            {program.title}
          </h1>
          <p className="max-w-3xl text-base text-zinc-400">{program.summary}</p>
        </header>

        <div className="mt-8">
          <ProgramDetailClient program={program} />
        </div>

        <div className="mt-10 flex items-start gap-2.5 rounded-2xl border border-white/10 bg-[#171719] p-4 text-xs text-zinc-400">
          <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-zinc-400" />
          <span>
            This program is an educational training template and is not presented as medical
            advice or individualized professional coaching.
          </span>
        </div>
      </main>

      <Footer />
    </div>
  );
}
