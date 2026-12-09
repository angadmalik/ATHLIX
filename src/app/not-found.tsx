import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export default function NotFoundPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#0B0B0D]">
      <Navbar />
      <main className="flex flex-1 flex-col items-center justify-center px-4 text-center">
        <span className="rounded-full border border-[#C6FF3D]/30 bg-[#C6FF3D]/10 px-3 py-1 font-mono text-xs text-[#C6FF3D]">
          404 • Route Not Found
        </span>
        <h1 className="mt-4 font-[family-name:var(--font-display)] text-4xl font-bold text-white">
          This training zone doesn&apos;t exist.
        </h1>
        <p className="mt-2 max-w-md text-sm text-zinc-400">
          Return to the ATHLIX homepage or explore our sport labs, exercise library, and
          training plan builder.
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#C6FF3D] px-5 py-3 text-sm font-bold text-[#0B0B0D]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </Link>
      </main>
      <Footer />
    </div>
  );
}
