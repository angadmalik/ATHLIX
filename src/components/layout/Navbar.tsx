"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Zap, UserCheck, LayoutDashboard } from "lucide-react";
import { useAthlix } from "@/components/providers/AuthProvider";

const NAV_LINKS = [
  { href: "/sports", label: "Sports" },
  { href: "/fitness", label: "Everyday Fitness" },
  { href: "/exercises", label: "Exercises" },
  { href: "/programs", label: "Plan Builder" },
  { href: "/assessment", label: "Assessment" },
];

export function AthlixLogo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <span className="relative flex h-8 w-8 items-center justify-center rounded-lg bg-[#C6FF3D] text-[#0B0B0D] shadow-[0_0_20px_rgba(198,255,61,0.35)]">
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
          <path
            d="M4 19L10.5 5H13.5L20 19H16.6L15.1 15.6H8.9L7.4 19H4ZM10.1 12.8H13.9L12 8.4L10.1 12.8Z"
            fill="currentColor"
          />
        </svg>
      </span>
      <span className="font-[family-name:var(--font-display)] text-xl font-bold tracking-tight text-white">
        ATHL<span className="text-[#C6FF3D]">IX</span>
      </span>
    </span>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const { user, state, isSupabaseConfigured } = useAthlix();

  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.08] bg-[#0B0B0D]/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="shrink-0" aria-label="ATHLIX Home">
          <AthlixLogo />
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
          {NAV_LINKS.map((item) => {
            const active =
              pathname === item.href ||
              (item.href !== "/" && pathname.startsWith(`${item.href}/`));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                  active
                    ? "bg-white/[0.08] text-[#C6FF3D]"
                    : "text-zinc-300 hover:bg-white/[0.05] hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#171719] px-3 py-1.5 text-xs font-medium text-zinc-200 transition hover:border-[#C6FF3D]/40"
            title="Switch mode or open Dashboard"
          >
            <Zap className="h-3.5 w-3.5 text-[#C6FF3D]" />
            <span>
              {state.profile.activeMode === "athlete" ? "Athlete Mode" : "Everyday Mode"}
            </span>
          </Link>

          <Link
            href="/dashboard"
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-[#171719] px-3.5 py-2 text-sm font-medium text-white transition hover:border-white/25 hover:bg-[#1E1E22]"
          >
            <LayoutDashboard className="h-4 w-4 text-[#C6FF3D]" />
            Dashboard
          </Link>

          {user ? (
            <Link
              href="/profile"
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#C6FF3D] px-4 py-2 text-sm font-semibold text-[#0B0B0D] transition hover:bg-[#d4ff6a]"
            >
              <UserCheck className="h-4 w-4" />
              Profile
            </Link>
          ) : (
            <Link
              href={isSupabaseConfigured ? "/login" : "/assessment"}
              className="inline-flex items-center rounded-xl bg-[#C6FF3D] px-4 py-2 text-sm font-semibold text-[#0B0B0D] transition hover:bg-[#d4ff6a]"
            >
              {isSupabaseConfigured ? "Sign In" : "Start Training"}
            </Link>
          )}
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#171719] text-zinc-200 lg:hidden"
          aria-expanded={mobileOpen}
          aria-label="Toggle navigation menu"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-white/[0.08] bg-[#0B0B0D] px-4 py-4 lg:hidden">
          <div className="flex flex-col gap-1.5">
            {NAV_LINKS.map((item) => {
              const active =
                pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-xl px-3.5 py-2.5 text-sm font-medium ${
                    active
                      ? "bg-[#171719] text-[#C6FF3D]"
                      : "text-zinc-300 hover:bg-[#171719]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <div className="my-2 h-px bg-white/[0.08]" />
            <div className="grid grid-cols-2 gap-2">
              <Link
                href="/dashboard"
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-[#171719] px-3 py-2.5 text-sm font-medium text-white"
              >
                <LayoutDashboard className="h-4 w-4 text-[#C6FF3D]" />
                Dashboard
              </Link>
              <Link
                href={user ? "/profile" : "/login"}
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-center rounded-xl bg-[#C6FF3D] px-3 py-2.5 text-sm font-semibold text-[#0B0B0D]"
              >
                {user ? "Profile" : "Sign In"}
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
