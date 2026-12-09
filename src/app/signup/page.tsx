"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AlertCircle, ArrowRight, CheckCircle2, Lock, Mail, User } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { createBrowserSupabaseClient } from "@/lib/supabase/client";
import { useAthlix } from "@/components/providers/AuthProvider";

export default function SignupPage() {
  const router = useRouter();
  const { isSupabaseConfigured, updateProfile } = useAthlix();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setMessage(null);

    if (!fullName.trim() || !email.trim() || password.length < 8) {
      setError("Enter your name, valid email, and a password of at least 8 characters.");
      return;
    }

    const supabase = createBrowserSupabaseClient();
    if (!supabase) {
      setError(
        "Supabase credentials are not configured in .env.local yet. Add your project keys to create live accounts."
      );
      return;
    }

    setLoading(true);
    const redirectTo =
      typeof window !== "undefined"
        ? `${window.location.origin}/api/auth/callback?next=/assessment`
        : undefined;

    const { data, error: signUpError } = await supabase.auth.signUp({
      email: email.trim(),
      password,
      options: {
        emailRedirectTo: redirectTo,
        data: { full_name: fullName.trim() },
      },
    });
    setLoading(false);

    if (signUpError) {
      setError(signUpError.message);
      return;
    }

    await updateProfile({ fullName: fullName.trim(), email: email.trim() });

    if (data.session) {
      router.push("/assessment");
      router.refresh();
    } else {
      setMessage(
        "Account created! Check your inbox to verify your email, then complete your Smart Training Profile."
      );
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#0B0B0D]">
      <Navbar />

      <main className="flex flex-1 items-center justify-center px-4 py-16 sm:px-6">
        <div className="mx-auto w-full max-w-md space-y-6">
          <div className="space-y-2 text-center">
            <span className="inline-flex rounded-full border border-[#C6FF3D]/30 bg-[#C6FF3D]/10 px-3 py-1 font-mono text-xs uppercase text-[#C6FF3D]">
              Start with ATHLIX
            </span>
            <h1 className="font-[family-name:var(--font-display)] text-3xl font-bold text-white">
              Create your athlete account
            </h1>
            <p className="text-sm text-zinc-400">
              One account unlocks Athlete Performance, Everyday Fitness, and synced training logs.
            </p>
          </div>

          {!isSupabaseConfigured && (
            <div className="rounded-2xl border border-amber-400/30 bg-amber-400/10 p-4 text-xs leading-relaxed text-amber-200">
              <p className="font-semibold">Supabase Not Connected (Development Mode)</p>
              <p className="mt-1 text-amber-200/85">
                Live user registration requires Supabase keys in{" "}
                <code className="font-mono">.env.local</code>. You can build and preview your
                Smart Training Profile locally right now:
              </p>
              <Link
                href="/assessment"
                className="mt-2.5 inline-flex items-center gap-1.5 font-semibold text-[#C6FF3D] hover:underline"
              >
                Open Smart Training Assessment
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          )}

          <div className="card-surface p-6 sm:p-8">
            {error && (
              <div className="mb-4 flex items-start gap-2 rounded-xl border border-rose-500/30 bg-rose-500/10 p-3 text-xs text-rose-200">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {message && (
              <div className="mb-4 flex items-start gap-2 rounded-xl border border-emerald-400/30 bg-emerald-400/10 p-3 text-xs text-emerald-200">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{message}</span>
              </div>
            )}

            <form onSubmit={handleSignup} className="space-y-4">
              <div>
                <label htmlFor="signup-name" className="block text-xs font-medium text-zinc-300">
                  Full Name
                </label>
                <div className="relative mt-1.5">
                  <User className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-zinc-500" />
                  <input
                    id="signup-name"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Alex Morgan"
                    className="w-full rounded-xl border border-white/10 bg-[#121215] py-2.5 pr-3.5 pl-10 text-sm text-white placeholder:text-zinc-600"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="signup-email" className="block text-xs font-medium text-zinc-300">
                  Email Address
                </label>
                <div className="relative mt-1.5">
                  <Mail className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-zinc-500" />
                  <input
                    id="signup-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="athlete@domain.com"
                    className="w-full rounded-xl border border-white/10 bg-[#121215] py-2.5 pr-3.5 pl-10 text-sm text-white placeholder:text-zinc-600"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="signup-password" className="block text-xs font-medium text-zinc-300">
                  Password (minimum 8 characters)
                </label>
                <div className="relative mt-1.5">
                  <Lock className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-zinc-500" />
                  <input
                    id="signup-password"
                    type="password"
                    minLength={8}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Create a strong password"
                    className="w-full rounded-xl border border-white/10 bg-[#121215] py-2.5 pr-3.5 pl-10 text-sm text-white placeholder:text-zinc-600"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-xl bg-[#C6FF3D] py-3 text-sm font-bold text-[#0B0B0D] transition hover:bg-[#d4ff6a] disabled:opacity-60"
              >
                {loading ? "Creating Account..." : "Create Account"}
              </button>
            </form>

            <p className="mt-6 border-t border-white/[0.08] pt-5 text-center text-xs text-zinc-400">
              Already have an account?{" "}
              <Link href="/login" className="font-semibold text-[#C6FF3D] hover:underline">
                Sign in
              </Link>
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
