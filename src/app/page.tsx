import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  CheckCircle2,
  Cpu,
  Flame,
  HeartPulse,
  Layers,
  ShieldCheck,
  Sparkles,
  Target,
  TrendingUp,
} from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SportCard } from "@/components/ui/SportCard";
import { SPORTS_DATA } from "@/data/sports";
import { TRAINING_PROGRAMS_DATA } from "@/data/programs";

const HOW_IT_WORKS_STEPS = [
  {
    step: "01",
    title: "Select Your Mode & Profile",
    description:
      "Choose Athlete Performance for sport-specific readiness or Everyday Fitness for functional health — switch between both anytime on one account.",
    icon: Target,
  },
  {
    step: "02",
    title: "Calibrate Goals & Equipment",
    description:
      "Complete your Smart Training Profile with experience level, weekly schedule, session length, and available equipment.",
    icon: Cpu,
  },
  {
    step: "03",
    title: "Generate Transparent Plans",
    description:
      "Our rules-based engine builds balanced weekly workouts with safe progressions, rest days, and clear exercise coaching cues.",
    icon: Layers,
  },
  {
    step: "04",
    title: "Track Sessions & Progress",
    description:
      "Log workouts, monitor training streaks, visualize goal momentum, and adapt intensity as your capacity grows.",
    icon: TrendingUp,
  },
];

const BENEFITS = [
  {
    title: "Transparent Rules-Based Logic",
    description:
      "Every set, rep, and recovery day has a clear rationale tied to your sport demands, readiness, and available gear.",
    icon: ShieldCheck,
  },
  {
    title: "Dual-Mode Architecture",
    description:
      "Peak for tournament season in Athlete Mode or prioritize mobility and energy in Everyday Mode without separate accounts.",
    icon: Sparkles,
  },
  {
    title: "Healthy, Evidence-Grounded Design",
    description:
      "No extreme aesthetic prescriptions or BMI-only classifications. Progress centers on movement quality, consistency, and capability.",
    icon: HeartPulse,
  },
];

const SAMPLE_TESTIMONIALS = [
  {
    name: "Jordan R.",
    role: "Club Basketball Guard (Sample Profile)",
    quote:
      "Pairing court vertical drills with structured deceleration days made my fourth-quarter landings noticeably steadier.",
    metric: "+4 Weeks • Athlete Mode",
  },
  {
    name: "Priya N.",
    role: "Product Engineer & Runner (Sample Profile)",
    quote:
      "Everyday Fitness gave me 40-minute strength and hip mobility sessions I can actually finish before work without burning out.",
    metric: "3 Days/Wk • Everyday Mode",
  },
  {
    name: "Marcus T.",
    role: "Amateur Football & Badminton (Sample Profile)",
    quote:
      "Having an exercise library with common mistakes and safety cues stopped me from rushing single-leg work.",
    metric: "Dual-Mode • Intermediate",
  },
];

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#0B0B0D]">
      <Navbar />

      <main>
        {/* Hero Section */}
        <section className="relative overflow-hidden border-b border-white/[0.08] bg-athlix-grid">
          <div className="pointer-events-none absolute -top-40 left-1/2 h-[500px] w-[700px] -translate-x-1/2 rounded-full bg-[#C6FF3D]/10 blur-[120px]" />

          <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-24">
            <div className="space-y-7 lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#C6FF3D]/30 bg-[#C6FF3D]/10 px-3.5 py-1.5 font-mono text-xs uppercase tracking-wider text-[#C6FF3D]">
                <span className="h-2 w-2 rounded-full bg-[#C6FF3D]" />
                Train Smart. Perform Strong.
              </div>

              <h1 className="font-[family-name:var(--font-display)] text-4xl font-bold tracking-tight text-white sm:text-6xl lg:leading-[1.05]">
                Unlock Your Athletic{" "}
                <span className="text-[#C6FF3D]">Potential.</span>
              </h1>

              <p className="max-w-xl text-base leading-relaxed text-zinc-300 sm:text-lg">
                ATHLIX combines sport-specific athletic conditioning and sustainable
                everyday fitness into one intelligent platform. Personalised weekly plans,
                biomechanical exercise guides, and clear progress telemetry — built for
                every stage of your training journey.
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <Link
                  href="/assessment"
                  className="glow-lime inline-flex items-center gap-2 rounded-xl bg-[#C6FF3D] px-6 py-3.5 text-sm font-bold text-[#0B0B0D] transition hover:bg-[#d4ff6a]"
                >
                  Start Training
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/sports"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-[#171719] px-6 py-3.5 text-sm font-semibold text-white transition hover:border-[#C6FF3D]/50 hover:bg-[#1E1E22]"
                >
                  Explore Sports
                </Link>
              </div>

              <div className="grid grid-cols-3 gap-4 border-t border-white/[0.08] pt-6">
                <div>
                  <p className="font-[family-name:var(--font-display)] text-2xl font-bold text-white">
                    2 Modes
                  </p>
                  <p className="text-xs text-zinc-400">Athlete & Everyday</p>
                </div>
                <div>
                  <p className="font-[family-name:var(--font-display)] text-2xl font-bold text-[#C6FF3D]">
                    6 Sports
                  </p>
                  <p className="text-xs text-zinc-400">Court, Field & Track</p>
                </div>
                <div>
                  <p className="font-[family-name:var(--font-display)] text-2xl font-bold text-white">
                    20+ Drills
                  </p>
                  <p className="text-xs text-zinc-400">Form & Safety Cued</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#171719] shadow-2xl">
                <div className="relative aspect-[16/10] w-full">
                  <Image
                    src="/images/hero-athlete.jpg"
                    alt="Athlete launching from starting blocks in dark SportsTech performance studio"
                    fill
                    priority
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0D] via-transparent to-transparent" />
                </div>

                <div className="grid grid-cols-2 gap-3 border-t border-white/[0.08] bg-[#121215]/95 p-4 sm:grid-cols-3">
                  <div className="rounded-xl border border-white/[0.06] bg-[#171719] p-3">
                    <p className="font-mono text-[10px] uppercase text-zinc-400">
                      Plan Engine
                    </p>
                    <p className="mt-1 text-sm font-semibold text-white">
                      Rules-Based
                    </p>
                  </div>
                  <div className="rounded-xl border border-white/[0.06] bg-[#171719] p-3">
                    <p className="font-mono text-[10px] uppercase text-zinc-400">
                      Recovery Logic
                    </p>
                    <p className="mt-1 text-sm font-semibold text-[#C6FF3D]">
                      Auto-Scheduled
                    </p>
                  </div>
                  <div className="col-span-2 rounded-xl border border-white/[0.06] bg-[#171719] p-3 sm:col-span-1">
                    <p className="font-mono text-[10px] uppercase text-zinc-400">
                      Account Sync
                    </p>
                    <p className="mt-1 text-sm font-semibold text-white">
                      Dual-Mode Ready
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Dual Mode Introduction */}
        <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Two Primary Modes"
            title="One account. Two tailored training systems."
            subtitle="Switch seamlessly between competitive sport conditioning and sustainable everyday wellbeing as your season or life schedule shifts."
          />

          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {/* Athlete Performance Card */}
            <div className="card-surface overflow-hidden">
              <div className="relative h-56 w-full bg-[#121215]">
                <Image
                  src="/images/mode-athlete.jpg"
                  alt="Athlete Performance court agility mode"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#171719] via-[#171719]/40 to-transparent" />
                <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-[#C6FF3D] px-3 py-1 text-xs font-bold text-[#0B0B0D]">
                  <Flame className="h-3.5 w-3.5" />
                  Mode 01
                </span>
              </div>
              <div className="space-y-4 p-6 sm:p-8">
                <h3 className="font-[family-name:var(--font-display)] text-2xl font-bold text-white">
                  Athlete Performance
                </h3>
                <p className="text-sm leading-relaxed text-zinc-400">
                  Built for beginners through competitive athletes across Basketball,
                  Football, Cricket, Volleyball, Badminton, and Athletics. Target vertical
                  jump, acceleration, agility, coordination, and sport resilience.
                </p>
                <ul className="space-y-2 text-sm text-zinc-300">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-[#C6FF3D]" />
                    Sport-specific demand profiles & muscle maps
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-[#C6FF3D]" />
                    Plyometrics, deceleration & repeat-sprint progressions
                  </li>
                </ul>
                <Link
                  href="/sports"
                  className="inline-flex items-center gap-2 pt-2 text-sm font-semibold text-[#C6FF3D] hover:underline"
                >
                  Explore Athlete Performance
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            {/* Everyday Fitness Card */}
            <div className="card-surface overflow-hidden">
              <div className="relative h-56 w-full bg-[#121215]">
                <Image
                  src="/images/mode-everyday.svg"
                  alt="Everyday Fitness mobility and strength mode"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#171719] via-[#171719]/20 to-transparent" />
                <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full border border-[#C6FF3D]/40 bg-[#0B0B0D]/80 px-3 py-1 text-xs font-semibold text-[#C6FF3D] backdrop-blur-md">
                  <HeartPulse className="h-3.5 w-3.5" />
                  Mode 02
                </span>
              </div>
              <div className="space-y-4 p-6 sm:p-8">
                <h3 className="font-[family-name:var(--font-display)] text-2xl font-bold text-white">
                  Everyday Fitness
                </h3>
                <p className="text-sm leading-relaxed text-zinc-400">
                  Designed for general strength, mobility, endurance, flexibility, balance,
                  and lifelong wellbeing — without unrealistic body ideals or automatic
                  weight-change prescriptions.
                </p>
                <ul className="space-y-2 text-sm text-zinc-300">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-[#C6FF3D]" />
                    Scales cleanly from bodyweight at home to full gym gear
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-[#C6FF3D]" />
                    Joint-friendly options & built-in stress-relief recovery
                  </li>
                </ul>
                <Link
                  href="/fitness"
                  className="inline-flex items-center gap-2 pt-2 text-sm font-semibold text-[#C6FF3D] hover:underline"
                >
                  Explore Everyday Fitness
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Popular Sports */}
        <section className="border-y border-white/[0.08] bg-[#121215]/50">
          <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <SectionHeading
                eyebrow="Popular Sports"
                title="Dedicated performance labs for 6 core sports"
                subtitle="Every sport page maps physical demands, primary muscle groups, targeted exercises, and weekly programs."
              />
              <Link
                href="/sports"
                className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-[#C6FF3D] hover:underline"
              >
                View all sports
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {SPORTS_DATA.map((sport) => (
                <SportCard key={sport.id} sport={sport} />
              ))}
            </div>
          </div>
        </section>

        {/* Featured Training Programs */}
        <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="Featured Programs"
              title="Structured blocks ready to start or customize"
              subtitle="Use a proven 4-week template as-is, or launch the Training Plan Builder to adapt sets, days, and equipment to your life."
            />
            <Link
              href="/programs"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-[#C6FF3D] hover:underline"
            >
              Open Plan Builder
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {TRAINING_PROGRAMS_DATA.map((program) => (
              <Link
                key={program.id}
                href={`/programs/${program.slug}`}
                className="group card-surface flex flex-col justify-between p-6"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="rounded-full bg-[#C6FF3D]/15 px-2.5 py-0.5 font-mono font-medium uppercase text-[#C6FF3D]">
                      {program.mode === "athlete" ? "Athlete Performance" : "Everyday Fitness"}
                    </span>
                    <span className="rounded-full border border-white/10 px-2.5 py-0.5 font-mono uppercase text-zinc-300">
                      {program.level}
                    </span>
                    <span className="font-mono text-zinc-400">
                      {program.daysPerWeek} days/wk • {program.sessionMinutes} min
                    </span>
                  </div>

                  <h3 className="mt-4 font-[family-name:var(--font-display)] text-xl font-bold text-white transition-colors group-hover:text-[#C6FF3D]">
                    {program.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                    {program.summary}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-white/[0.06] pt-4 text-xs text-zinc-300">
                  <span>{program.durationWeeks}-Week Structured Cycle</span>
                  <span className="inline-flex items-center gap-1 font-semibold text-[#C6FF3D]">
                    Inspect Schedule
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* How ATHLIX Works */}
        <section className="border-y border-white/[0.08] bg-[#121215]/50">
          <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
            <SectionHeading
              eyebrow="How ATHLIX Works"
              title="From assessment to daily execution in minutes"
              align="center"
            />

            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {HOW_IT_WORKS_STEPS.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.step} className="card-surface p-6">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-sm font-bold text-[#C6FF3D]">
                        STEP {item.step}
                      </span>
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#C6FF3D]/10 text-[#C6FF3D]">
                        <Icon className="h-5 w-5" />
                      </div>
                    </div>
                    <h3 className="mt-5 font-[family-name:var(--font-display)] text-lg font-bold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Benefits & Sample Testimonials */}
        <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Why Personalised Training"
            title="Designed for longevity, clarity, and real-world capability"
          />

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {BENEFITS.map((benefit) => {
              const Icon = benefit.icon;
              return (
                <div key={benefit.title} className="card-surface p-6">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#C6FF3D]/10 text-[#C6FF3D]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 font-[family-name:var(--font-display)] text-lg font-bold text-white">
                    {benefit.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                    {benefit.description}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="mt-20">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <SectionHeading
                eyebrow="Sample Community Feedback"
                title="Built for diverse athletes and everyday movers"
              />
              <span className="rounded-full border border-white/10 bg-[#171719] px-3 py-1 font-mono text-xs text-zinc-400">
                Sample Content (Illustrative Examples)
              </span>
            </div>

            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {SAMPLE_TESTIMONIALS.map((item) => (
                <blockquote
                  key={item.name}
                  className="card-surface flex flex-col justify-between p-6"
                >
                  <p className="text-sm leading-relaxed text-zinc-300">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                  <footer className="mt-6 border-t border-white/[0.06] pt-4">
                    <p className="font-semibold text-white">{item.name}</p>
                    <p className="text-xs text-zinc-400">{item.role}</p>
                    <p className="mt-1 font-mono text-[11px] text-[#C6FF3D]">
                      {item.metric}
                    </p>
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>

          {/* Bottom CTA Banner */}
          <div className="mt-20 overflow-hidden rounded-3xl border border-[#C6FF3D]/30 bg-gradient-to-br from-[#171719] via-[#121215] to-[#0B0B0D] p-8 sm:p-12">
            <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-2xl space-y-3">
                <p className="font-mono text-xs uppercase tracking-wider text-[#C6FF3D]">
                  Ready to calibrate your week?
                </p>
                <h2 className="font-[family-name:var(--font-display)] text-3xl font-bold text-white sm:text-4xl">
                  Build your Smart Training Profile in under 2 minutes.
                </h2>
                <p className="text-sm leading-relaxed text-zinc-400 sm:text-base">
                  Set your sport or everyday focus, available equipment, and weekly rhythm
                  to unlock an adaptive plan and progress dashboard.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/assessment"
                  className="glow-lime inline-flex items-center gap-2 rounded-xl bg-[#C6FF3D] px-6 py-3.5 text-sm font-bold text-[#0B0B0D] transition hover:bg-[#d4ff6a]"
                >
                  Create Training Profile
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/exercises"
                  className="inline-flex items-center rounded-xl border border-white/15 bg-[#171719] px-5 py-3.5 text-sm font-semibold text-white transition hover:border-white/30"
                >
                  Browse Exercise Library
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
