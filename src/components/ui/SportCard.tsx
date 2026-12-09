import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { SportDefinition } from "@/types/athlix";

export function SportCard({ sport }: { sport: SportDefinition }) {
  return (
    <Link
      href={`/sports/${sport.slug}`}
      className="group card-surface relative flex flex-col overflow-hidden"
    >
      <div className="relative h-48 w-full overflow-hidden bg-[#121215]">
        <Image
          src={sport.image}
          alt={`${sport.name} training preview`}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#171719] via-[#171719]/30 to-transparent" />
        <span className="absolute top-3 left-3 rounded-full border border-white/15 bg-[#0B0B0D]/80 px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider text-zinc-200 backdrop-blur-md">
          {sport.category}
        </span>
      </div>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-[family-name:var(--font-display)] text-xl font-bold text-white group-hover:text-[#C6FF3D] transition-colors">
              {sport.name}
            </h3>
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-[#0B0B0D] text-zinc-400 transition group-hover:border-[#C6FF3D]/40 group-hover:text-[#C6FF3D]">
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </div>
          <p className="mt-2 text-sm leading-relaxed text-zinc-400">
            {sport.tagline}
          </p>
        </div>

        <div className="mt-5 space-y-2 border-t border-white/[0.06] pt-4">
          {sport.demandProfile.slice(0, 2).map((metric) => (
            <div key={metric.label} className="space-y-1">
              <div className="flex justify-between text-xs">
                <span className="text-zinc-400">{metric.label}</span>
                <span className="font-mono text-[#C6FF3D]">{metric.score}</span>
              </div>
              <div className="h-1.5 overflow-hidden rounded-full bg-white/[0.06]">
                <div
                  className="h-full rounded-full bg-[#C6FF3D]"
                  style={{ width: `${metric.score}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </Link>
  );
}
