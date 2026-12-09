import { NextResponse } from "next/server";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import type { WorkoutLogEntry } from "@/types/athlix";

export async function POST(request: Request) {
  const supabase = await createServerSupabaseClient();
  if (!supabase) {
    return NextResponse.json(
      { error: "Supabase is not configured.", supabaseConfigured: false },
      { status: 503 }
    );
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const entry = (await request.json()) as Partial<WorkoutLogEntry>;
  if (!entry.programSlug || !entry.dayTitle) {
    return NextResponse.json({ error: "Invalid workout log payload." }, { status: 400 });
  }

  const { data, error } = await supabase
    .from("workout_logs")
    .insert({
      user_id: user.id,
      program_slug: entry.programSlug,
      program_title: entry.programTitle ?? "Custom Plan",
      day_number: entry.dayNumber ?? 1,
      day_title: entry.dayTitle,
      mode: entry.mode ?? "athlete",
      duration_minutes: entry.durationMinutes ?? 45,
      completed_exercises: entry.completedExercises ?? 0,
      total_exercises: entry.totalExercises ?? 0,
      rpe: entry.rpe ?? 7,
      notes: entry.notes ?? null,
    })
    .select()
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ log: data });
}

export async function DELETE(request: Request) {
  const supabase = await createServerSupabaseClient();
  if (!supabase) return NextResponse.json({ error: "Supabase is not configured." }, { status: 503 });

  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = (await request.json()) as { id?: string };
  if (!id) return NextResponse.json({ error: "Workout log id is required." }, { status: 400 });

  const { error } = await supabase.from("workout_logs").delete().eq("id", id).eq("user_id", user.id);
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ deleted: true });
}
