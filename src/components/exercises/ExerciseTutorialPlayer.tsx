"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Pause, Play, RotateCcw } from "lucide-react";

type Motion =
  | "jump"
  | "lateral"
  | "squat"
  | "hinge"
  | "stretch"
  | "sprint"
  | "pogo"
  | "bridge"
  | "rotation"
  | "press"
  | "band"
  | "swing"
  | "lunge"
  | "core"
  | "shuttle"
  | "hip"
  | "row";

const MOTION_BY_EXERCISE: Record<string, Motion> = {
  "countermovement-box-jump": "jump",
  "lateral-skater-bound": "lateral",
  "goblet-squat-tempo": "squat",
  "single-leg-rdl": "hinge",
  "worlds-greatest-stretch": "stretch",
  "split-step-shuttle-reaction": "sprint",
  "pogo-ankle-hops": "pogo",
  "nordic-eccentric-bridge": "bridge",
  "medball-rotational-scoop": "rotation",
  "pallof-anti-rotation-press": "press",
  "overhead-band-pull-apart": "band",
  "bulgarian-split-squat": "lunge",
  "wall-sprint-march-switch": "sprint",
  "kettlebell-swing-hinge": "swing",
  "depth-drop-landing": "jump",
  "multi-angle-badminton-lunge": "lateral",
  "dead-bug-core-brace": "core",
  "tempo-interval-shuttle": "shuttle",
  "hip-90-90-switch": "hip",
  "pullup-scapular-row": "row",
};

function ExerciseFigure({ motion }: { motion: Motion }) {
  const isJump = motion === "jump";
  const isLunge = motion === "lateral" || motion === "lunge" || motion === "shuttle";
  const isBand = motion === "band" || motion === "press" || motion === "row";

  return (
    <svg
      aria-hidden="true"
      className="h-full w-full"
      viewBox="0 0 420 280"
      fill="none"
      role="presentation"
    >
      <defs>
        <linearGradient id="athlix-motion-bg" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#16221a" />
          <stop offset="1" stopColor="#101115" />
        </linearGradient>
        <radialGradient id="athlix-motion-glow">
          <stop stopColor="#C6FF3D" stopOpacity=".2" />
          <stop offset="1" stopColor="#C6FF3D" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="420" height="280" rx="24" fill="url(#athlix-motion-bg)" />
      <ellipse cx="210" cy="231" rx="144" ry="48" fill="url(#athlix-motion-glow)" />
      <path d="M0 231H420" stroke="#ffffff" strokeOpacity=".12" />
      <path d="M64 251H356" stroke="#C6FF3D" strokeOpacity=".2" strokeDasharray="4 8" />
      <g className={`exercise-figure exercise-figure--${motion}`} strokeLinecap="round" strokeLinejoin="round">
        {isJump && (
          <g className="exercise-prop">
            <path d="M284 229V193H350V229" fill="#24272a" stroke="#71717a" strokeWidth="3" />
            <path d="M294 202H340" stroke="#3f4448" strokeWidth="5" />
            <path d="M301 211H333" stroke="#101115" strokeWidth="6" />
          </g>
        )}
        {motion === "sprint" && <path d="M348 177V231M364 195V231M380 211V231" stroke="#C6FF3D" strokeOpacity=".45" strokeWidth="4" />}
        {isLunge && <path d="M312 220L322 190L332 220M349 220L359 190L369 220" stroke="#C6FF3D" strokeOpacity=".55" strokeWidth="3" />}
        {isBand && <path d="M110 107H152M110 107V229" stroke="#60d9c4" strokeWidth="3" strokeDasharray="5 5" />}
        {motion === "swing" && <circle cx="252" cy="180" r="13" fill="#283039" stroke="#60d9c4" strokeWidth="3" />}
        {motion === "rotation" && <circle cx="260" cy="94" r="13" fill="#283039" stroke="#60d9c4" strokeWidth="3" />}
        {motion === "bridge" && <path d="M93 226H323" stroke="#ffffff" strokeOpacity=".15" strokeWidth="14" />}
        {motion === "core" && <path d="M94 222H326" stroke="#ffffff" strokeOpacity=".15" strokeWidth="14" />}

        <g className={`exercise-athlete exercise-athlete--${motion}`}>
          <g className="exercise-torso-head">
            <circle cx="202" cy="65" r="17" fill="#d8a47f" stroke="#f1c6a6" strokeWidth="2" />
            <path d="M190 59Q199 42 216 55" stroke="#242226" strokeWidth="7" />
            <path d="M201 84L201 148" stroke="#e4e4e7" strokeWidth="18" />
            <path d="M201 111L201 147" stroke="#C6FF3D" strokeWidth="5" />
          </g>
          <g className="exercise-arm exercise-arm--left">
            <path d="M194 96L172 117L165 142" stroke="#e4e4e7" strokeWidth="11" />
            <circle cx="165" cy="142" r="6" fill="#d8a47f" stroke="none" />
          </g>
          <g className="exercise-arm exercise-arm--right">
            <path d="M207 96L231 116L239 141" stroke="#e4e4e7" strokeWidth="11" />
            <circle cx="239" cy="141" r="6" fill="#d8a47f" stroke="none" />
          </g>
          <g className="exercise-legs">
            <g className="exercise-leg exercise-leg--left">
              <path d="M197 146L178 184L187 228" stroke="#d4d4d8" strokeWidth="13" />
              <path d="M187 228L166 232" stroke="#60d9c4" strokeWidth="9" />
              <circle cx="178" cy="184" r="5" fill="#C6FF3D" stroke="none" />
            </g>
            <g className="exercise-leg exercise-leg--right">
              <path d="M205 146L226 184L219 228" stroke="#a1a1aa" strokeWidth="13" />
              <path d="M219 228L241 232" stroke="#60d9c4" strokeWidth="9" />
              <circle cx="226" cy="184" r="5" fill="#C6FF3D" stroke="none" />
            </g>
          </g>
        </g>
      </g>
      <g fill="#C6FF3D" fontFamily="monospace" fontSize="10" letterSpacing="2">
        <text x="24" y="28">ATHLIX MOTION GUIDE</text>
        <circle cx="378" cy="24" r="3" />
      </g>
    </svg>
  );
}

export function ExerciseTutorialPlayer({
  name,
  slug,
  image,
  videoUrl,
  instructions,
  coachingCue,
}: {
  name: string;
  slug: string;
  image: string;
  videoUrl?: string;
  instructions: string[];
  coachingCue: string;
}) {
  const [started, setStarted] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [stepIndex, setStepIndex] = useState(0);
  const [animationKey, setAnimationKey] = useState(0);
  const motion = MOTION_BY_EXERCISE[slug] ?? "squat";
  const safeInstructions = instructions.length ? instructions : [coachingCue];

  useEffect(() => {
    if (!started || !playing || videoUrl) return;
    const stepTimer = window.setInterval(() => {
      setStepIndex((current) => (current + 1) % safeInstructions.length);
    }, 3600);
    return () => window.clearInterval(stepTimer);
  }, [playing, safeInstructions.length, started, videoUrl]);

  const startPlayback = () => {
    setStarted(true);
    setPlaying(true);
    setStepIndex(0);
  };

  const replay = () => {
    setStepIndex(0);
    setAnimationKey((current) => current + 1);
    setPlaying(true);
  };

  return (
    <div className="relative aspect-[16/10] overflow-hidden rounded-3xl border border-white/10 bg-[#171719]">
      {!started ? (
        <>
          <Image src={image} alt={name} fill className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0D]/80 via-transparent to-transparent" />
          <button
            type="button"
            onClick={startPlayback}
            aria-label={`Play tutorial for ${name}`}
            className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-white focus-visible:outline-offset-4"
          >
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#C6FF3D] text-[#0B0B0D] shadow-[0_0_32px_rgba(198,255,61,0.35)] transition-transform hover:scale-105">
              <Play className="ml-1 h-6 w-6 fill-current" />
            </span>
            <span className="rounded-full border border-white/15 bg-black/60 px-3 py-1.5 text-xs font-semibold backdrop-blur">
              Play exercise guide
            </span>
          </button>
        </>
      ) : videoUrl ? (
        <video
          key={videoUrl}
          src={videoUrl}
          aria-label={`${name} tutorial`}
          controls
          autoPlay
          playsInline
          onError={() => setPlaying(false)}
          className="absolute inset-0 h-full w-full bg-black object-contain"
        />
      ) : (
        <div className="exercise-tutorial-scene absolute inset-0 flex flex-col justify-between p-3 sm:p-5">
          <div className="min-h-0 flex-1 overflow-hidden rounded-2xl">
            <div
              key={animationKey}
              data-motion={motion}
              className={`exercise-motion-canvas ${playing ? "is-playing" : "is-paused"}`}
            >
              <ExerciseFigure motion={motion} />
            </div>
          </div>
          <div className="mt-3 rounded-2xl border border-white/10 bg-black/65 p-3 backdrop-blur sm:p-4">
            <div className="flex items-center justify-between gap-3">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#C6FF3D]">
                Step {stepIndex + 1} of {safeInstructions.length}
              </p>
              <span className="text-[10px] uppercase tracking-wider text-zinc-400">Illustrated motion</span>
            </div>
            <p aria-live="polite" className="mt-1.5 min-h-10 text-sm leading-relaxed text-white sm:text-base">
              {safeInstructions[stepIndex]}
            </p>
            <div className="mt-3 flex items-center justify-between gap-3">
              <p className="min-w-0 truncate text-xs text-zinc-400">Cue: {coachingCue}</p>
              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={() => setPlaying((current) => !current)}
                  aria-label={playing ? "Pause exercise animation" : "Resume exercise animation"}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition hover:bg-white/10"
                >
                  {playing ? <Pause className="h-4 w-4 fill-current" /> : <Play className="ml-0.5 h-4 w-4 fill-current" />}
                </button>
                <button
                  type="button"
                  onClick={replay}
                  aria-label="Replay exercise animation"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#C6FF3D]/35 bg-[#C6FF3D]/10 text-[#C6FF3D] transition hover:bg-[#C6FF3D]/20"
                >
                  <RotateCcw className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
