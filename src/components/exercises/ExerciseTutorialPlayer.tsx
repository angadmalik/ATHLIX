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

function ExerciseFigure({ motion, slug }: { motion: Motion; slug: string }) {
  const isJump = motion === "jump";
  const isLunge = motion === "lateral" || motion === "lunge" || motion === "shuttle";
  const isBand = motion === "band" || motion === "press" || motion === "row";
  const hasCones = ["split-step-shuttle-reaction", "tempo-interval-shuttle", "multi-angle-badminton-lunge"].includes(slug);
  const hasBox = slug === "countermovement-box-jump" || slug === "depth-drop-landing";
  const hasMat = ["worlds-greatest-stretch", "nordic-eccentric-bridge", "dead-bug-core-brace", "hip-90-90-switch"].includes(slug);
  const hasHandWeight = slug === "single-leg-rdl" || slug === "bulgarian-split-squat" || slug === "kettlebell-swing-hinge";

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
        <linearGradient id="athlix-training-top" x1="178" y1="88" x2="228" y2="151" gradientUnits="userSpaceOnUse">
          <stop stopColor="#59636b" />
          <stop offset=".48" stopColor="#30363b" />
          <stop offset="1" stopColor="#20252b" />
        </linearGradient>
        <linearGradient id="athlix-training-shorts" x1="184" y1="144" x2="218" y2="164" gradientUnits="userSpaceOnUse">
          <stop stopColor="#394047" />
          <stop offset="1" stopColor="#191d21" />
        </linearGradient>
      </defs>
      <rect width="420" height="280" rx="24" fill="url(#athlix-motion-bg)" />
      <ellipse cx="210" cy="231" rx="144" ry="48" fill="url(#athlix-motion-glow)" />
      <path d="M0 231H420" stroke="#ffffff" strokeOpacity=".12" />
      <path d="M64 251H356" stroke="#C6FF3D" strokeOpacity=".2" strokeDasharray="4 8" />
      <g className={`exercise-figure exercise-figure--${motion}`} strokeLinecap="round" strokeLinejoin="round">
        {hasBox && (
          <g className="exercise-prop">
            <path d="M284 229V193H350V229" fill="#24272a" stroke="#71717a" strokeWidth="3" />
            <path d="M290 198H344" stroke="#3f4448" strokeWidth="5" />
            <path d="M300 210H334" stroke="#101115" strokeWidth="7" />
            <path d="M292 222H342" stroke="#C6FF3D" strokeOpacity=".55" strokeWidth="2" />
          </g>
        )}
        {hasCones && <g fill="#ff9b52" stroke="#ffd2a6" strokeWidth="1.5"><path d="M69 225L80 193L91 225Z"/><path d="M340 225L351 193L362 225Z"/><path d="M350 225L361 199L372 225Z"/></g>}
        {isBand && <g><path d="M110 107H152M110 107V229" stroke="#71717a" strokeWidth="5"/><path d="M110 107H164" stroke="#60d9c4" strokeWidth="3" strokeDasharray="5 5"/></g>}
        {hasMat && <g><path d="M94 231H327" stroke="#232a30" strokeWidth="18"/><path d="M94 222H327" stroke="#60d9c4" strokeOpacity=".65" strokeWidth="2" strokeDasharray="6 6"/></g>}
        {slug === "nordic-eccentric-bridge" && <path d="M122 205H160V223H122ZM130 205V194M152 205V194" fill="#283039" stroke="#71717a" strokeWidth="3"/>}
        {slug === "pullup-scapular-row" && <g stroke="#9ca3af" strokeWidth="5"><path d="M112 168H315"/><path d="M128 168V228M299 168V228"/></g>}
        {slug === "wall-sprint-march-switch" && <g><path d="M365 67V231" stroke="#71717a" strokeWidth="7"/><path d="M354 76V229" stroke="#ffffff" strokeOpacity=".12" strokeWidth="2"/></g>}
        {slug === "medball-rotational-scoop" && <circle cx="260" cy="107" r="14" fill="#283039" stroke="#ff9b52" strokeWidth="4"/>}
        {slug === "bulgarian-split-squat" && <g><path d="M106 207H165V222H106ZM112 207V196M159 207V196" fill="#283039" stroke="#71717a" strokeWidth="3"/></g>}

        <g className={`exercise-athlete exercise-athlete--${motion}`}>
          <g className="exercise-torso-head">
            <circle cx="202" cy="65" r="17" fill="#d8a47f" stroke="#f1c6a6" strokeWidth="2" />
            <path d="M188 61Q192 43 208 46Q220 48 219 60L214 57Q205 54 198 57L190 67Z" fill="#26252a" />
            <path d="M208 67L212 68" stroke="#3b2825" strokeWidth="2" />
            <path d="M195 81Q201 77 208 82L222 91L229 126L216 151Q201 158 184 149L177 124L182 96Z" fill="url(#athlix-training-top)" stroke="#16191d" strokeWidth="3" />
            <path d="M198 89L199 142" stroke="#C6FF3D" strokeOpacity=".8" strokeWidth="4" />
            <path d="M186 143Q201 148 218 142L225 158Q207 167 181 158Z" fill="url(#athlix-training-shorts)" stroke="#151719" strokeWidth="3" />
            <path d="M181 120Q201 128 226 120" stroke="#ffffff" strokeOpacity=".1" strokeWidth="2" />
          </g>
          <g className="exercise-arm exercise-arm--left">
            {slug === "goblet-squat-tempo" ? (
              <><path d="M194 96L184 110" stroke="#30363b" strokeWidth="15"/><path d="M184 110L193 117" stroke="#d8a47f" strokeWidth="9"/><circle cx="193" cy="117" r="5" fill="#d8a47f" stroke="none"/></>
            ) : (
              <><path d="M194 96L172 117" stroke="#30363b" strokeWidth="15"/><path d="M172 117L165 142" stroke="#d8a47f" strokeWidth="9"/><circle cx="172" cy="117" r="5" fill="#c78f6d" stroke="none"/><circle cx="165" cy="142" r="6" fill="#d8a47f" stroke="none"/></>
            )}
          </g>
          <g className="exercise-arm exercise-arm--right">
            {slug === "goblet-squat-tempo" ? (
              <><path d="M207 96L218 110" stroke="#30363b" strokeWidth="15"/><path d="M218 110L209 117" stroke="#d8a47f" strokeWidth="9"/><circle cx="209" cy="117" r="5" fill="#d8a47f" stroke="none"/></>
            ) : (
              <><path d="M207 96L231 116" stroke="#30363b" strokeWidth="15"/><path d="M231 116L239 141" stroke="#d8a47f" strokeWidth="9"/><circle cx="231" cy="116" r="5" fill="#c78f6d" stroke="none"/><circle cx="239" cy="141" r="6" fill="#d8a47f" stroke="none"/></>
            )}
            {hasHandWeight && slug !== "kettlebell-swing-hinge" && (
              <g className="exercise-held-weight" stroke="#60d9c4" strokeLinecap="round">
                <path d="M232 151H250" strokeWidth="4"/><path d="M232 145V157M250 145V157" strokeWidth="6"/>
              </g>
            )}
            {slug === "kettlebell-swing-hinge" && (
              <g className="exercise-held-weight">
                <path d="M229 146C229 134 249 134 249 146" stroke="#60d9c4" strokeWidth="4"/>
                <path d="M225 152Q239 142 253 152L249 169Q239 178 229 169Z" fill="#283039" stroke="#60d9c4" strokeWidth="3"/>
              </g>
            )}
            {slug === "goblet-squat-tempo" && (
              <g className="exercise-held-weight" stroke="#60d9c4" strokeLinecap="round">
                <path d="M193 119H209" strokeWidth="4"/><path d="M193 113V125M209 113V125" strokeWidth="6"/>
              </g>
            )}
          </g>
          <g className="exercise-legs">
            <g className="exercise-leg exercise-leg--left">
              <path d="M197 151L178 184" stroke="#25292f" strokeWidth="20" />
              <path d="M178 184L187 228" stroke="#383d43" strokeWidth="15" />
              <path d="M187 228Q176 226 165 233Q165 238 191 238" fill="#202a30" stroke="#60d9c4" strokeWidth="3" />
              <circle cx="178" cy="184" r="5" fill="#C6FF3D" stroke="none" />
            </g>
            <g className="exercise-leg exercise-leg--right">
              <path d="M205 151L226 184" stroke="#20242a" strokeWidth="20" />
              <path d="M226 184L219 228" stroke="#343940" strokeWidth="15" />
              <path d="M219 228Q230 226 242 233Q242 238 215 238" fill="#202a30" stroke="#60d9c4" strokeWidth="3" />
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
    <div className="relative aspect-[16/10] overflow-hidden rounded-3xl border border-white/10 bg-[#171719] lg:aspect-video">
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
              <ExerciseFigure motion={motion} slug={slug} />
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
