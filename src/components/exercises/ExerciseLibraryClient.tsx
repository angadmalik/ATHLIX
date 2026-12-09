"use client";

import React, { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { RotateCcw, Search, SlidersHorizontal } from "lucide-react";
import { ExerciseCard } from "@/components/ui/ExerciseCard";
import { EXERCISES_DATA } from "@/data/exercises";
import { EQUIPMENT_OPTIONS } from "@/data/fitness";
import { MUSCLE_GROUP_LABELS, SPORTS_DATA } from "@/data/sports";
import type {
  EquipmentId,
  ExerciseType,
  ExperienceLevel,
  MuscleGroupSlug,
  SportSlug,
} from "@/types/athlix";

const EXERCISE_TYPES: ExerciseType[] = [
  "plyometrics",
  "strength",
  "agility",
  "mobility",
  "endurance",
  "balance",
  "core",
];

const DIFFICULTIES: ExperienceLevel[] = ["beginner", "intermediate", "advanced"];

export function ExerciseLibraryClient() {
  const searchParams = useSearchParams();
  const initialSport = searchParams.get("sport") ?? "all";
  const initialMuscle = searchParams.get("muscle") ?? "all";

  const [query, setQuery] = useState("");
  const [sportFilter, setSportFilter] = useState<string>(initialSport);
  const [muscleFilter, setMuscleFilter] = useState<string>(initialMuscle);
  const [typeFilter, setTypeFilter] = useState<string>("all");
  const [difficultyFilter, setDifficultyFilter] = useState<string>("all");
  const [equipmentFilter, setEquipmentFilter] = useState<string>("all");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return EXERCISES_DATA.filter((ex) => {
      if (q) {
        const hay = `${ex.name} ${ex.description} ${ex.type} ${ex.targetMuscles.join(" ")}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      if (sportFilter !== "all") {
        if (!ex.relatedSports.includes(sportFilter as SportSlug | "everyday")) {
          return false;
        }
      }
      if (muscleFilter !== "all") {
        if (!ex.targetMuscles.includes(muscleFilter as MuscleGroupSlug)) {
          return false;
        }
      }
      if (typeFilter !== "all" && ex.type !== typeFilter) {
        return false;
      }
      if (difficultyFilter !== "all" && ex.difficulty !== difficultyFilter) {
        return false;
      }
      if (equipmentFilter !== "all") {
        if (!ex.equipment.includes(equipmentFilter as EquipmentId)) {
          return false;
        }
      }
      return true;
    });
  }, [query, sportFilter, muscleFilter, typeFilter, difficultyFilter, equipmentFilter]);

  const resetFilters = () => {
    setQuery("");
    setSportFilter("all");
    setMuscleFilter("all");
    setTypeFilter("all");
    setDifficultyFilter("all");
    setEquipmentFilter("all");
  };

  return (
    <div className="space-y-8">
      {/* Search & Filter Panel */}
      <div className="card-surface space-y-5 p-5 sm:p-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-zinc-400" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search exercises, muscle groups, or movement patterns..."
              aria-label="Search exercises"
              className="w-full rounded-xl border border-white/10 bg-[#121215] py-2.5 pr-4 pl-10 text-sm text-white placeholder:text-zinc-500"
            />
          </div>
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-[#121215] px-4 py-2.5 text-xs font-semibold text-zinc-300 transition hover:border-[#C6FF3D]/40 hover:text-[#C6FF3D]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset Filters
          </button>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          <div>
            <label htmlFor="filter-sport" className="mb-1 block font-mono text-[11px] uppercase text-zinc-400">
              Sport / Mode
            </label>
            <select
              id="filter-sport"
              value={sportFilter}
              onChange={(e) => setSportFilter(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-[#121215] px-3 py-2 text-xs text-white"
            >
              <option value="all">All Sports & Modes</option>
              <option value="everyday">Everyday Fitness</option>
              {SPORTS_DATA.map((sport) => (
                <option key={sport.slug} value={sport.slug}>
                  {sport.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="filter-muscle" className="mb-1 block font-mono text-[11px] uppercase text-zinc-400">
              Muscle Group
            </label>
            <select
              id="filter-muscle"
              value={muscleFilter}
              onChange={(e) => setMuscleFilter(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-[#121215] px-3 py-2 text-xs text-white"
            >
              <option value="all">All Muscle Groups</option>
              {Object.entries(MUSCLE_GROUP_LABELS).map(([slug, info]) => (
                <option key={slug} value={slug}>
                  {info.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="filter-type" className="mb-1 block font-mono text-[11px] uppercase text-zinc-400">
              Exercise Type
            </label>
            <select
              id="filter-type"
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-[#121215] px-3 py-2 text-xs text-white"
            >
              <option value="all">All Types</option>
              {EXERCISE_TYPES.map((t) => (
                <option key={t} value={t}>
                  {t.charAt(0).toUpperCase() + t.slice(1)}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="filter-difficulty" className="mb-1 block font-mono text-[11px] uppercase text-zinc-400">
              Difficulty
            </label>
            <select
              id="filter-difficulty"
              value={difficultyFilter}
              onChange={(e) => setDifficultyFilter(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-[#121215] px-3 py-2 text-xs text-white"
            >
              <option value="all">All Levels</option>
              {DIFFICULTIES.map((d) => (
                <option key={d} value={d}>
                  {d.charAt(0).toUpperCase() + d.slice(1)}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="filter-equipment" className="mb-1 block font-mono text-[11px] uppercase text-zinc-400">
              Equipment
            </label>
            <select
              id="filter-equipment"
              value={equipmentFilter}
              onChange={(e) => setEquipmentFilter(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-[#121215] px-3 py-2 text-xs text-white"
            >
              <option value="all">Any Equipment</option>
              {EQUIPMENT_OPTIONS.map((eq) => (
                <option key={eq.id} value={eq.id}>
                  {eq.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Results Header */}
      <div className="flex items-center justify-between text-sm text-zinc-400">
        <span className="inline-flex items-center gap-2">
          <SlidersHorizontal className="h-4 w-4 text-[#C6FF3D]" />
          Showing <strong className="text-white">{filtered.length}</strong> of{" "}
          {EXERCISES_DATA.length} exercises
        </span>
      </div>

      {/* Empty State or Grid */}
      {filtered.length === 0 ? (
        <div className="card-surface flex flex-col items-center justify-center px-6 py-16 text-center">
          <p className="font-[family-name:var(--font-display)] text-xl font-bold text-white">
            No matching exercises found
          </p>
          <p className="mt-2 max-w-md text-sm text-zinc-400">
            Try clearing one of your equipment, muscle group, or difficulty filters to
            discover compatible movements.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-5 rounded-xl bg-[#C6FF3D] px-5 py-2.5 text-sm font-bold text-[#0B0B0D]"
          >
            Show All Exercises
          </button>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((exercise) => (
            <ExerciseCard key={exercise.id} exercise={exercise} />
          ))}
        </div>
      )}
    </div>
  );
}
