"use client";

import React, { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { AlertCircle, ArrowRight, CheckCircle2, KeyRound, Lock, Mail } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { createBrowserSupabaseClient } from "@/lib/supabase/client";
import { useAthlix } from "@/components/providers/AuthProvider";

function LoginFormContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const nextPath = searchParams.get("next") ?? "/dashboard";
  const { isSupabaseConfigured } = useAthlix();

  const [mode, setMode] = useState<"login" | "reset">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setMessage(null);

    if (!email.trim() || !password) {
      setError("Please enter both your email and password.");
      return;
    }

    const supabase = createBrowserSupabaseClient();
    if (!supabase) {
      setError(
        "Supabase credentials are not configured in .env.local yet. Configure NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY to enable live login."
      );
      return;
    }

    setLoading(true);
    const { error: authError } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });
    setLoading(false);

    if (authError) {
      setError(authError.message);
      return;
    }

    router.push(nextPath);
    router.refresh();
  };

  const handlePasswordReset = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setMessage(null);

    if (!email.trim()) {
      setError("Enter your account email to receive a password reset link.");
      return;
    }

    const supabase = createBrowserSupabaseClient();
    if (!supabase) {
      setError(
        "Supabase credentials are not configured yet. Add your project keys to .env.local to send password reset emails."
      );
      return;
    }

    setLoading(true);
    const redirectTo =
      typeof window !== "undefined"
        ? `${window.location.origin}/api/auth/callback?next=/profile`
        : undefined;

    const { error: resetError } = await supabase.auth.resetPasswordForEmail(
      email.trim(),
      { redirectTo }
    );
    setLoading(false);

    if (resetError) {
      setError(resetError.message);
      return;
    }

    setMessage("Password reset instructions sent. Check your inbox.");
  };

  return (
    <div className="mx-auto w-full max-w-md space-y-6">
      <div className="space-y-2 text-center">
        <span className="inline-flex rounded-full border border-[#C6FF3D]/30 bg-[#C6FF3D]/10 px-3 py-1 font-mono text-xs uppercase text-[#C6FF3D]">
          ATHLIX Account Access
        </span>
        <h1 className="font-[family-name:var(--font-display)] text-3xl font-bold text-white">
          {mode === "login" ? "Welcome back" : "Reset your password"}
        </h1>
        <p className="text-sm text-zinc-400">
          {mode === "login"
            ? "Access both Athlete Performance and Everyday Fitness from one account."
            : "We'll send a secure Supabase recovery link to your email."}
        </p>
      </div>

      {!isSupabaseConfigured && (
        <div className="rounded-2xl border border-amber-400/30 bg-amber-400/10 p-4 text-xs leading-relaxed text-amber-200">
          <p className="font-semibold">Supabase Not Connected (Development Mode)</p>
          <p className="mt-1 text-amber-200/85">
            Live authentication requires <code className="font-mono">NEXT_PUBLIC_SUPABASE_URL</code> and{" "}
            <code className="font-mono">NEXT_PUBLIC_SUPABASE_ANON_KEY</code> in{" "}
            <code className="font-mono">.env.local</code>. You can still explore the full
            interactive preview without logging in:
          </p>
          <Link
            href="/dashboard"
            className="mt-2.5 inline-flex items-center gap-1.5 font-semibold text-[#C6FF3D] hover:underline"
          >
            Continue to Local Preview Dashboard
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

        {mode === "login" ? (
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label htmlFor="login-email" className="block text-xs font-medium text-zinc-300">
                Email Address
              </label>
              <div className="relative mt-1.5">
                <Mail className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-zinc-500" />
                <input
                  id="login-email"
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
              <div className="flex items-center justify-between">
                <label htmlFor="login-password" className="block text-xs font-medium text-zinc-300">
                  Password
                </label>
                <button
                  type="button"
                  onClick={() => {
                    setMode("reset");
                    setError(null);
                    setMessage(null);
                  }}
                  className="text-xs text-[#C6FF3D] hover:underline"
                >
                  Forgot password?
                </button>
              </div>
              <div className="relative mt-1.5">
                <Lock className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-zinc-500" />
                <input
                  id="login-password"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full rounded-xl border border-white/10 bg-[#121215] py-2.5 pr-3.5 pl-10 text-sm text-white placeholder:text-zinc-600"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-[#C6FF3D] py-3 text-sm font-bold text-[#0B0B0D] transition hover:bg-[#d4ff6a] disabled:opacity-60"
            >
              {loading ? "Signing in..." : "Sign In"}
            </button>
          </form>
        ) : (
          <form onSubmit={handlePasswordReset} className="space-y-4">
            <div>
              <label htmlFor="reset-email" className="block text-xs font-medium text-zinc-300">
                Account Email
              </label>
              <div className="relative mt-1.5">
                <KeyRound className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-zinc-500" />
                <input
                  id="reset-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="athlete@domain.com"
                  className="w-full rounded-xl border border-white/10 bg-[#121215] py-2.5 pr-3.5 pl-10 text-sm text-white placeholder:text-zinc-600"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-[#C6FF3D] py-3 text-sm font-bold text-[#0B0B0D] transition hover:bg-[#d4ff6a] disabled:opacity-60"
            >
              {loading ? "Sending link..." : "Send Reset Link"}
            </button>

            <button
              type="button"
              onClick={() => {
                setMode("login");
                setError(null);
                setMessage(null);
              }}
              className="w-full text-center text-xs text-zinc-400 hover:text-white"
            >
              Back to Sign In
            </button>
          </form>
        )}

        <p className="mt-6 border-t border-white/[0.08] pt-5 text-center text-xs text-zinc-400">
          New to ATHLIX?{" "}
          <Link href="/signup" className="font-semibold text-[#C6FF3D] hover:underline">
            Create an account
          </Link>
        </p>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#0B0B0D]">
      <Navbar />
      <main className="flex flex-1 items-center justify-center px-4 py-16 sm:px-6">
        <Suspense fallback={<div className="text-sm text-zinc-400">Loading login...</div>}>
          <LoginFormContent />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
