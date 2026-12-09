import Link from "next/link";
import { AthlixLogo } from "./Navbar";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-white/[0.08] bg-[#0B0B0D]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <AthlixLogo />
            <p className="text-sm font-medium text-[#C6FF3D]">
              Train Smart. Perform Strong.
            </p>
            <p className="text-sm leading-relaxed text-zinc-400">
              Adaptive SportsTech training architecture uniting sport-specific athletic
              development and sustainable everyday fitness.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-300">
              Training Modes
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-zinc-400">
              <li>
                <Link href="/sports" className="hover:text-[#C6FF3D]">
                  Athlete Performance
                </Link>
              </li>
              <li>
                <Link href="/fitness" className="hover:text-[#C6FF3D]">
                  Everyday Fitness
                </Link>
              </li>
              <li>
                <Link href="/programs" className="hover:text-[#C6FF3D]">
                  Training Plan Builder
                </Link>
              </li>
              <li>
                <Link href="/assessment" className="hover:text-[#C6FF3D]">
                  Smart Training Profile
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-300">
              Sports & Library
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-zinc-400">
              <li>
                <Link href="/sports/basketball" className="hover:text-[#C6FF3D]">
                  Basketball & Court Power
                </Link>
              </li>
              <li>
                <Link href="/sports/football" className="hover:text-[#C6FF3D]">
                  Football Speed & Engine
                </Link>
              </li>
              <li>
                <Link href="/sports/cricket" className="hover:text-[#C6FF3D]">
                  Cricket & Rotational Lab
                </Link>
              </li>
              <li>
                <Link href="/exercises" className="hover:text-[#C6FF3D]">
                  Searchable Exercise Library
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-300">
              Account & Contact
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-zinc-400">
              <li>
                <Link href="/dashboard" className="hover:text-[#C6FF3D]">
                  Performance Dashboard
                </Link>
              </li>
              <li>
                <Link href="/profile" className="hover:text-[#C6FF3D]">
                  Profile & Preferences
                </Link>
              </li>
              <li>
                <Link href="/login" className="hover:text-[#C6FF3D]">
                  Sign In / Reset Password
                </Link>
              </li>
              <li>
                <a
                  href="mailto:support@athlix.sport"
                  className="hover:text-[#C6FF3D]"
                >
                  support@athlix.sport
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/[0.08] pt-8 text-xs text-zinc-500 sm:flex-row sm:items-center">
          <p>
            © 2026 ATHLIX SportsTech. Educational training plans only — not medical or clinical coaching advice.
          </p>
          <p className="font-mono text-zinc-400">ATHLIX PLATFORM v1.0</p>
        </div>
      </div>
    </footer>
  );
}
