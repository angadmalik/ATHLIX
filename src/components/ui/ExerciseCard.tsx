import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Dumbbell, Play } from "lucide-react";
import type { ExerciseItem } from "@/types/athlix";
import { MUSCLE_GROUP_LABELS } from "@/data/sports";

const DIFFICULTY_STYLES: Record<ExerciseItem["difficulty"], string> = {
  beginner: "border-emerald-400/30 bg-emerald-400/10 text-emerald-300",
  intermediate: "border-[#C6FF3D]/30 bg-[#C6FF3D]/10 text-[#C6FF3D]",
  advanced: "border-amber-400/30 bg-amber-400/10 text-amber-300",
};

export function ExerciseCard({ exercise }: { exercise: ExerciseItem }) {
  return (
    <Link
      href={`/exercises/${exercise.slug}`}
      className="group card-surface flex flex-col overflow-hidden"
    >
      <div className="relative h-44 w-full overflow-hidden bg-[#121215]">
        <Image
          src={exercise.image}
          alt={exercise.name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#171719] via-transparent to-transparent" />
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
          <span className="rounded-full border border-white/15 bg-[#0B0B0D]/80 px-2.5 py-0.5 font-mono text-[11px] uppercase text-zinc-200 backdrop-blur-md">
            {exercise.type}
          </span>
          <span
            className={`rounded-full border px-2.5 py-0.5 font-mono text-[11px] uppercase ${DIFFICULTY_STYLES[exercise.difficulty]}`}
          >
            {exercise.difficulty}
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-[family-name:var(--font-display)] text-lg font-bold text-white transition-colors group-hover:text-[#C6FF3D]">
              {exercise.name}
            </h3>
            <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-zinc-500 transition-colors group-hover:text-[#C6FF3D]" />
          </div>
          <p className="mt-2 line-clamp-2 text-sm text-zinc-400">
            {exercise.description}
          </p>
        </div>

        <div className="mt-4 space-y-2.5 border-t border-white/[0.06] pt-3.5 text-xs">
          <div className="flex flex-wrap gap-1.5">
            {exercise.targetMuscles.slice(0, 3).map((muscle) => (
              <span
                key={muscle}
                className="rounded-md bg-white/[0.05] px-2 py-0.5 text-zinc-300"
              >
                {MUSCLE_GROUP_LABELS[muscle]?.name ?? muscle}
              </span>
            ))}
          </div>
          <div className="flex items-center justify-between text-zinc-400">
            <span className="inline-flex items-center gap-1.5">
              <Dumbbell className="h-3.5 w-3.5 text-[#C6FF3D]" />
              {exercise.equipment[0]?.replace(/_/g, " ")}
            </span>
            <span className="font-mono text-zinc-300">{exercise.durationHint}</span>
          </div>
        </div>
        <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-xs font-semibold text-[#C6FF3D]">
          <Play className="h-3.5 w-3.5 fill-current" />
          Step-by-step instructions & video guide
        </span>
      </div>
    </Link>
  );
}
