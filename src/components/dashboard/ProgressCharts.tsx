"use client";

import React from "react";
import type { GoalProgressItem, WorkoutLogEntry } from "@/types/athlix";

interface WeeklyBarChartProps {
  logs: WorkoutLogEntry[];
}

export function WeeklyMinutesChart({ logs }: WeeklyBarChartProps) {
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const todayIdx = 0;

  const dayTotals = days.map((label, idx) => {
    const matching = logs.filter((log) => {
      const d = (new Date(log.completedAt).getDay() + 6) % 7;
      return d === idx;
    });
    const minutes = matching.reduce((acc, item) => acc + item.durationMinutes, 0);
    return {
      label,
      minutes,
      isToday: idx === todayIdx,
    };
  });

  const maxMinutes = Math.max(60, ...dayTotals.map((d) => d.minutes));

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between text-xs text-zinc-400">
        <span>Active Training Minutes by Weekday</span>
        <span className="font-mono text-[#C6FF3D]">Peak {maxMinutes}m</span>
      </div>

      <svg
        viewBox="0 0 350 130"
        className="h-36 w-full overflow-visible"
        role="img"
        aria-label="Weekly training minutes bar chart"
      >
        <line
          x1="0"
          y1="100"
          x2="350"
          y2="100"
          stroke="rgba(255,255,255,0.08)"
          strokeWidth="1"
        />
        <line
          x1="0"
          y1="50"
          x2="350"
          y2="50"
          stroke="rgba(255,255,255,0.05)"
          strokeDasharray="4 4"
          strokeWidth="1"
        />
        {dayTotals.map((bar, idx) => {
          const barHeight = Math.max(8, Math.round((bar.minutes / maxMinutes) * 84));
          const x = 14 + idx * 48;
          const y = 100 - barHeight;
          const fill =
            bar.minutes > 0 ? "#C6FF3D" : bar.isToday ? "rgba(198,255,61,0.28)" : "#27272A";
          return (
            <g key={bar.label}>
              <rect
                x={x}
                y={y}
                width="26"
                height={barHeight}
                rx="6"
                fill={fill}
              />
              {bar.minutes > 0 && (
                <text
                  x={x + 13}
                  y={y - 6}
                  textAnchor="middle"
                  fill="#C6FF3D"
                  fontSize="9"
                  fontFamily="monospace"
                >
                  {bar.minutes}m
                </text>
              )}
              <text
                x={x + 13}
                y="118"
                textAnchor="middle"
                fill={bar.isToday ? "#FFFFFF" : "#A1A1AA"}
                fontSize="10"
                fontWeight={bar.isToday ? "700" : "500"}
              >
                {bar.label}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

export function GoalProgressPanel({ goals }: { goals: GoalProgressItem[] }) {
  return (
    <div className="space-y-4">
      {goals.map((item) => (
        <div key={item.goal} className="space-y-1.5">
          <div className="flex items-center justify-between text-xs">
            <span className="font-medium text-zinc-200">{item.label}</span>
            <div className="flex items-center gap-2 font-mono">
              {item.deltaWeek > 0 && (
                <span className="text-emerald-400">+{item.deltaWeek}% wk</span>
              )}
              <span className="text-[#C6FF3D]">{item.currentScore}%</span>
            </div>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-white/[0.07]">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#9fd624] to-[#C6FF3D] transition-all duration-500"
              style={{ width: `${item.currentScore}%` }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
