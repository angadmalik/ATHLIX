"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { CheckCircle2, LogOut, Save, Shield, UserCheck } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ModeToggle } from "@/components/ui/ModeToggle";
import { useAthlix } from "@/components/providers/AuthProvider";
import { computeOptionalContextualBmi } from "@/lib/athlix-store";
import { EQUIPMENT_OPTIONS } from "@/data/fitness";
import { SPORTS_DATA } from "@/data/sports";
import type { BackgroundTheme, EquipmentId, ExperienceLevel, SportSlug, UserProfileData } from "@/types/athlix";

function ProfileEditorForm({
  initialProfile,
  onSave,
}: {
  initialProfile: UserProfileData;
  onSave: (patch: Partial<UserProfileData>) => Promise<void>;
}) {
  const [fullName, setFullName] = useState(initialProfile.fullName);
  const [age, setAge] = useState(initialProfile.age?.toString() ?? "");
  const [heightCm, setHeightCm] = useState(initialProfile.heightCm?.toString() ?? "");
  const [weightKg, setWeightKg] = useState(initialProfile.weightKg?.toString() ?? "");
  const [selectedSport, setSelectedSport] = useState<SportSlug>(initialProfile.selectedSport);
  const [experienceLevel, setExperienceLevel] = useState<ExperienceLevel>(
    initialProfile.experienceLevel
  );
  const [weeklyAvailability, setWeeklyAvailability] = useState(
    initialProfile.weeklyAvailability
  );
  const [equipment, setEquipment] = useState<EquipmentId[]>(
    initialProfile.availableEquipment
  );
  const [backgroundTheme, setBackgroundTheme] = useState<BackgroundTheme>(
    initialProfile.backgroundTheme ?? "arena"
  );
  const [savedNotice, setSavedNotice] = useState(false);

  const parsedHeight = heightCm ? Number(heightCm) : null;
  const parsedWeight = weightKg ? Number(weightKg) : null;
  const contextualBmi = computeOptionalContextualBmi(parsedHeight, parsedWeight);

  const toggleEquipment = (id: EquipmentId) => {
    setEquipment((prev) =>
      prev.includes(id) ? (prev.length > 1 ? prev.filter((x) => x !== id) : prev) : [...prev, id]
    );
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    await onSave({
      fullName: fullName.trim(),
      age: age ? Number(age) : null,
      heightCm: parsedHeight,
      weightKg: parsedWeight,
      selectedSport,
      experienceLevel,
      weeklyAvailability,
      availableEquipment: equipment,
      backgroundTheme,
    });
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 3000);
  };

  return (
    <form onSubmit={handleSave} className="mt-8 space-y-6">
      {savedNotice && (
        <div className="flex items-center gap-2 rounded-xl border border-[#C6FF3D]/40 bg-[#C6FF3D]/10 px-4 py-3 text-sm text-[#C6FF3D]">
          <CheckCircle2 className="h-4 w-4" />
          Profile updated and active training plan synchronized.
        </div>
      )}

      <div className="grid gap-6 md:grid-cols-2">
        <div className="card-surface space-y-4 p-6">
          <h2 className="flex items-center gap-2 font-[family-name:var(--font-display)] text-lg font-bold text-white">
            <UserCheck className="h-5 w-5 text-[#C6FF3D]" />
            Personal & Optional Context
          </h2>

          <div>
            <label htmlFor="prof-name" className="block text-xs font-medium text-zinc-300">
              Display Name
            </label>
            <input
              id="prof-name"
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Enter your name"
              className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#121215] px-3.5 py-2.5 text-sm text-white"
            />
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div>
              <label htmlFor="prof-age" className="block text-xs font-medium text-zinc-300">
                Age
              </label>
              <input
                id="prof-age"
                type="number"
                min={13}
                max={100}
                value={age}
                onChange={(e) => setAge(e.target.value)}
                placeholder="Optional"
                className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#121215] px-3 py-2.5 text-sm text-white"
              />
            </div>
            <div>
              <label htmlFor="prof-height" className="block text-xs font-medium text-zinc-300">
                Height (cm)
              </label>
              <input
                id="prof-height"
                type="number"
                min={100}
                max={250}
                value={heightCm}
                onChange={(e) => setHeightCm(e.target.value)}
                placeholder="Optional"
                className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#121215] px-3 py-2.5 text-sm text-white"
              />
            </div>
            <div>
              <label htmlFor="prof-weight" className="block text-xs font-medium text-zinc-300">
                Weight (kg)
              </label>
              <input
                id="prof-weight"
                type="number"
                min={30}
                max={250}
                value={weightKg}
                onChange={(e) => setWeightKg(e.target.value)}
                placeholder="Optional"
                className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#121215] px-3 py-2.5 text-sm text-white"
              />
            </div>
          </div>

          <div className="rounded-xl border border-white/[0.07] bg-[#121215] p-3.5 text-xs text-zinc-400">
            <div className="flex items-center justify-between">
              <span className="font-medium text-zinc-300">Optional Contextual BMI:</span>
              <span className="font-mono text-[#C6FF3D]">
                {contextualBmi ? `${contextualBmi}` : "Not provided"}
              </span>
            </div>
            <p className="mt-1.5 leading-relaxed">
              BMI is shown strictly as optional context and is never used to classify
              athletes, judge fitness, prescribe weight changes, or assign workouts.
            </p>
          </div>
        </div>

        <div className="card-surface space-y-4 p-6">
          <h2 className="flex items-center gap-2 font-[family-name:var(--font-display)] text-lg font-bold text-white">
            <Shield className="h-5 w-5 text-[#C6FF3D]" />
            Sport, Readiness & Schedule
          </h2>

          <div>
            <label htmlFor="prof-sport" className="block text-xs font-medium text-zinc-300">
              Primary Sport (Athlete Mode)
            </label>
            <select
              id="prof-sport"
              value={selectedSport}
              onChange={(e) => setSelectedSport(e.target.value as SportSlug)}
              className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#121215] px-3.5 py-2.5 text-sm text-white"
            >
              {SPORTS_DATA.map((s) => (
                <option key={s.slug} value={s.slug}>
                  {s.name}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="prof-exp" className="block text-xs font-medium text-zinc-300">
                Experience Level
              </label>
              <select
                id="prof-exp"
                value={experienceLevel}
                onChange={(e) => setExperienceLevel(e.target.value as ExperienceLevel)}
                className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#121215] px-3.5 py-2.5 text-sm text-white"
              >
                <option value="beginner">Beginner</option>
                <option value="intermediate">Intermediate</option>
                <option value="advanced">Advanced</option>
              </select>
            </div>
            <div>
              <label htmlFor="prof-days" className="block text-xs font-medium text-zinc-300">
                Days / Week
              </label>
              <select
                id="prof-days"
                value={weeklyAvailability}
                onChange={(e) => setWeeklyAvailability(Number(e.target.value))}
                className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#121215] px-3.5 py-2.5 text-sm text-white"
              >
                {[2, 3, 4, 5, 6].map((d) => (
                  <option key={d} value={d}>
                    {d} days / week
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <span className="block text-xs font-medium text-zinc-300">
              Available Equipment
            </span>
            <div className="mt-2 flex flex-wrap gap-2">
              {EQUIPMENT_OPTIONS.map((eq) => {
                const active = equipment.includes(eq.id);
                return (
                  <button
                    key={eq.id}
                    type="button"
                    onClick={() => toggleEquipment(eq.id)}
                    className={`rounded-lg border px-2.5 py-1 text-xs transition ${
                      active
                        ? "border-[#C6FF3D] bg-[#C6FF3D] font-semibold text-[#0B0B0D]"
                        : "border-white/10 bg-[#121215] text-zinc-300"
                    }`}
                  >
                    {eq.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <section className="card-surface mt-6 space-y-4 p-6" aria-labelledby="background-theme-heading">
        <div>
          <h2 id="background-theme-heading" className="font-[family-name:var(--font-display)] text-lg font-bold text-white">
            Choose your background
          </h2>
          <p className="mt-1 text-sm text-zinc-400">Pick a color theme that feels comfortable. Your choice is saved with your profile.</p>
        </div>
        <div className="grid gap-3 sm:grid-cols-3">
          {([
            { id: "arena", label: "Arena Black", swatch: "#0B0B0D" },
            { id: "ocean", label: "Ocean Blue", swatch: "#081522" },
            { id: "forest", label: "Forest Green", swatch: "#0B1711" },
          ] as const).map((theme) => (
            <button
              key={theme.id}
              type="button"
              aria-pressed={backgroundTheme === theme.id}
              onClick={() => {
                setBackgroundTheme(theme.id);
                document.documentElement.dataset.athlixTheme = theme.id;
              }}
              className={`flex min-h-14 items-center gap-3 rounded-xl border px-4 py-3 text-left text-sm font-medium transition ${backgroundTheme === theme.id ? "border-[#C6FF3D] bg-[#C6FF3D]/10 text-white" : "border-white/10 bg-[#121215] text-zinc-300 hover:border-white/25"}`}
            >
              <span className="h-7 w-7 rounded-full border border-white/20" style={{ backgroundColor: theme.swatch }} />
              {theme.label}
              {backgroundTheme === theme.id && <span className="ml-auto text-xs text-[#C6FF3D]">Selected</span>}
            </button>
          ))}
        </div>
      </section>

      <div className="flex flex-wrap items-center justify-between gap-4">
        <Link
          href="/assessment"
          className="text-sm font-medium text-zinc-400 hover:text-[#C6FF3D]"
        >
          Run full Smart Training Assessment →
        </Link>
        <button
          type="submit"
          className="glow-lime inline-flex items-center gap-2 rounded-xl bg-[#C6FF3D] px-6 py-3 text-sm font-bold text-[#0B0B0D] transition hover:bg-[#d4ff6a]"
        >
          <Save className="h-4 w-4" />
          Save & Regenerate Active Plan
        </button>
      </div>
    </form>
  );
}

export default function ProfilePage() {
  const router = useRouter();
  const { user, isSupabaseConfigured, isLoading, state, switchMode, updateProfile, signOut } =
    useAthlix();

  useEffect(() => {
    if (!isLoading && isSupabaseConfigured && !user) {
      router.replace("/login?next=/profile");
    }
  }, [isLoading, isSupabaseConfigured, router, user]);

  return (
    <div className="flex min-h-screen flex-col bg-[#0B0B0D]">
      <Navbar />

      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-white/[0.08] pb-8 sm:flex-row sm:items-center">
          <div>
            <span className="font-mono text-xs uppercase tracking-wider text-[#C6FF3D]">
              Account & Training Identity
            </span>
            <h1 className="mt-1 font-[family-name:var(--font-display)] text-3xl font-bold text-white">
              User Profile
            </h1>
            <p className="mt-1 text-sm text-zinc-400">
              {user?.email
                ? `Signed in as ${user.email}`
                : isSupabaseConfigured
                  ? "Checking session..."
                  : "Local Preview Mode — settings stored locally in browser until Supabase is connected."}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <ModeToggle mode={state.profile.activeMode} onChange={switchMode} compact />
            {user && (
              <button
                type="button"
                onClick={async () => {
                  await signOut();
                  router.push("/");
                }}
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-[#171719] px-3.5 py-2 text-xs font-semibold text-zinc-200 hover:border-rose-400/40 hover:text-rose-300"
              >
                <LogOut className="h-3.5 w-3.5" />
                Sign Out
              </button>
            )}
          </div>
        </div>

        <ProfileEditorForm
          key={state.profile.updatedAt ?? "initial"}
          initialProfile={state.profile}
          onSave={(patch) => updateProfile(patch, true)}
        />
      </main>

      <Footer />
    </div>
  );
}
