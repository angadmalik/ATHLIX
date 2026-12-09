"use client";

import React from "react";
import { Flame, HeartPulse } from "lucide-react";
import type { TrainingMode } from "@/types/athlix";

interface ModeToggleProps {
  mode: TrainingMode;
  onChange: (mode: TrainingMode) => void;
  compact?: boolean;
}

export function ModeToggle({ mode, onChange, compact = false }: ModeToggleProps) {
  return (
    <div
      role="tablist"
      aria-label="Training Mode Switcher"
      className="inline-flex rounded-2xl border border-white/10 bg-[#121215] p-1"
    >
      <button
        type="button"
        role="tab"
        aria-selected={mode === "athlete"}
        onClick={() => onChange("athlete")}
        className={`inline-flex items-center gap-2 rounded-xl font-medium transition-all ${
          compact ? "px-3 py-1.5 text-xs" : "px-4 py-2 text-sm"
        } ${
          mode === "athlete"
            ? "bg-[#C6FF3D] text-[#0B0B0D] font-semibold shadow-sm"
            : "text-zinc-400 hover:text-white"
        }`}
      >
        <Flame className="h-4 w-4" />
        Athlete Performance
      </button>

      <button
        type="button"
        role="tab"
        aria-selected={mode === "everyday"}
        onClick={() => onChange("everyday")}
        className={`inline-flex items-center gap-2 rounded-xl font-medium transition-all ${
          compact ? "px-3 py-1.5 text-xs" : "px-4 py-2 text-sm"
        } ${
          mode === "everyday"
            ? "bg-[#C6FF3D] text-[#0B0B0D] font-semibold shadow-sm"
            : "text-zinc-400 hover:text-white"
        }`}
      >
        <HeartPulse className="h-4 w-4" />
        Everyday Fitness
      </button>
    </div>
  );
}
