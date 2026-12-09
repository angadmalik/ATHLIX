"use client";

import { useState } from "react";
import Image from "next/image";
import { Play, RotateCcw } from "lucide-react";

export function ExerciseTutorialPlayer({
  name,
  image,
  videoUrl,
}: {
  name: string;
  image: string;
  videoUrl?: string;
}) {
  const [playing, setPlaying] = useState(false);
  const [message, setMessage] = useState("");

  const startPlayback = () => {
    if (!videoUrl) {
      setMessage("The original AI tutorial video has not been generated yet. Once connected, it will play here.");
      return;
    }
    setMessage("");
    setPlaying(true);
  };

  return (
    <div className="relative aspect-[16/10] overflow-hidden rounded-3xl border border-white/10 bg-[#171719]">
      {playing && videoUrl ? (
        <video
          key={videoUrl}
          src={videoUrl}
          aria-label={`${name} AI tutorial`}
          controls
          autoPlay
          playsInline
          onError={() => {
            setPlaying(false);
            setMessage("This tutorial video could not be loaded. Please try again later.");
          }}
          className="absolute inset-0 h-full w-full bg-black object-contain"
        />
      ) : (
        <>
          <Image src={image} alt={name} fill className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0D]/80 via-transparent to-transparent" />
          <button
            type="button"
            onClick={startPlayback}
            aria-label={`Play AI tutorial for ${name}`}
            className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-white focus-visible:outline-offset-4"
          >
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#C6FF3D] text-[#0B0B0D] shadow-[0_0_32px_rgba(198,255,61,0.35)] transition-transform hover:scale-105">
              {message ? <RotateCcw className="h-6 w-6" /> : <Play className="ml-1 h-6 w-6 fill-current" />}
            </span>
            <span className="rounded-full border border-white/15 bg-black/60 px-3 py-1.5 text-xs font-semibold backdrop-blur">
              {message ? "AI video not ready" : "Play AI tutorial"}
            </span>
          </button>
        </>
      )}
      {message && (
        <p role="status" className="absolute right-3 bottom-3 left-3 rounded-xl border border-white/15 bg-black/85 px-4 py-3 text-center text-sm text-white shadow-lg">
          {message}
        </p>
      )}
    </div>
  );
}
