import { Suspense } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PlanBuilderClient } from "@/components/programs/PlanBuilderClient";

export default function ProgramsPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#0B0B0D]">
      <Navbar />

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-14 sm:px-6 lg:px-8">
        <div className="mb-10">
          <SectionHeading
            eyebrow="Training Plan Builder"
            title="Transparent, rules-based training schedules"
            subtitle="Configure your mode, sport, goals, experience, equipment, weekly availability, and session length to generate a structured 7-day plan with built-in recovery."
          />
        </div>

        <Suspense
          fallback={
            <div className="card-surface p-8 text-sm text-zinc-400">
              Initializing Training Plan Builder...
            </div>
          }
        >
          <PlanBuilderClient />
        </Suspense>
      </main>

      <Footer />
    </div>
  );
}
