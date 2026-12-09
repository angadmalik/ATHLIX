import { Suspense } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ExerciseLibraryClient } from "@/components/exercises/ExerciseLibraryClient";

export default function ExercisesPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#0B0B0D]">
      <Navbar />

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-14 sm:px-6 lg:px-8">
        <div className="mb-10">
          <SectionHeading
            eyebrow="Exercise Intelligence Library"
            title="Searchable movement database with safety & form cues"
            subtitle="Filter by sport, target muscle group, exercise type, difficulty, and available equipment. Open any movement for biomechanical execution steps and common mistakes."
          />
        </div>

        <Suspense
          fallback={
            <div className="card-surface p-8 text-sm text-zinc-400">
              Loading exercise filters...
            </div>
          }
        >
          <ExerciseLibraryClient />
        </Suspense>
      </main>

      <Footer />
    </div>
  );
}
