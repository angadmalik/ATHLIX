import { NextResponse } from "next/server";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import type { GeneratedPlan, UserProfileData } from "@/types/athlix";

export async function GET() {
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

  const [{ data: userRow }, { data: profileRow }, { data: prefRow }, { data: activeProg }, { data: logs }] =
    await Promise.all([
      supabase.from("users").select("full_name, email").eq("id", user.id).maybeSingle(),
      supabase
        .from("user_profiles")
        .select("*, sports(slug)")
        .eq("user_id", user.id)
        .maybeSingle(),
      supabase.from("training_preferences").select("*").eq("user_id", user.id).maybeSingle(),
      supabase
        .from("user_programs")
        .select("plan_snapshot")
        .eq("user_id", user.id)
        .eq("is_active", true)
        .order("updated_at", { ascending: false })
        .limit(1)
        .maybeSingle(),
      supabase
        .from("workout_logs")
        .select("*")
        .eq("user_id", user.id)
        .order("completed_at", { ascending: false })
        .limit(20),
    ]);

  const sportRel = profileRow?.sports as { slug?: string } | null;

  const profile: Partial<UserProfileData> = {
    fullName: userRow?.full_name ?? "",
    email: userRow?.email ?? user.email,
    age: profileRow?.age ?? null,
    heightCm: profileRow?.height_cm ? Number(profileRow.height_cm) : null,
    weightKg: profileRow?.weight_kg ? Number(profileRow.weight_kg) : null,
    activeMode: profileRow?.active_mode ?? "athlete",
    selectedSport: (sportRel?.slug as UserProfileData["selectedSport"]) ?? "basketball",
    experienceLevel: profileRow?.experience_level ?? "beginner",
    readinessLevel: profileRow?.readiness_level ?? "steady",
    weeklyAvailability: profileRow?.weekly_availability ?? 4,
    goals: prefRow?.selected_goals ?? ["strength", "mobility"],
    availableEquipment: prefRow?.available_equipment ?? ["bodyweight"],
    preferredSessionMinutes: prefRow?.preferred_session_minutes ?? 45,
    jointFriendlyPreference: prefRow?.joint_friendly ?? false,
    functionalPreferences: prefRow?.functional_preferences ?? [],
  };

  const mappedLogs = (logs ?? []).map((row) => ({
    id: row.id,
    programSlug: row.program_slug,
    programTitle: row.program_title,
    dayNumber: row.day_number,
    dayTitle: row.day_title,
    mode: row.mode,
    durationMinutes: row.duration_minutes,
    completedExercises: row.completed_exercises,
    totalExercises: row.total_exercises,
    rpe: row.rpe,
    notes: row.notes ?? undefined,
    completedAt: row.completed_at,
  }));

  return NextResponse.json({
    profile,
    activePlan: (activeProg?.plan_snapshot as GeneratedPlan | undefined) ?? null,
    workoutLogs: mappedLogs,
    completedDayKeys: [],
  });
}

export async function PUT(request: Request) {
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

  const body = (await request.json()) as {
    profile?: UserProfileData;
    activePlan?: GeneratedPlan;
  };

  const profile = body.profile;
  if (!profile) {
    return NextResponse.json({ error: "Missing profile payload" }, { status: 400 });
  }

  if (profile.fullName !== undefined) {
    await supabase
      .from("users")
      .update({ full_name: profile.fullName })
      .eq("id", user.id);
  }

  let selectedSportId: string | null = null;
  if (profile.selectedSport) {
    const { data: sportRow } = await supabase
      .from("sports")
      .select("id")
      .eq("slug", profile.selectedSport)
      .maybeSingle();
    selectedSportId = sportRow?.id ?? null;
  }

  await supabase.from("user_profiles").upsert(
    {
      user_id: user.id,
      age: profile.age,
      height_cm: profile.heightCm,
      weight_kg: profile.weightKg,
      active_mode: profile.activeMode,
      selected_sport_id: selectedSportId,
      experience_level: profile.experienceLevel,
      readiness_level: profile.readinessLevel,
      weekly_availability: profile.weeklyAvailability,
    },
    { onConflict: "user_id" }
  );

  await supabase.from("training_preferences").upsert(
    {
      user_id: user.id,
      selected_goals: profile.goals,
      available_equipment: profile.availableEquipment,
      preferred_session_minutes: profile.preferredSessionMinutes,
      joint_friendly: profile.jointFriendlyPreference,
      functional_preferences: profile.functionalPreferences,
    },
    { onConflict: "user_id" }
  );

  if (body.activePlan) {
    await supabase
      .from("user_programs")
      .update({ is_active: false })
      .eq("user_id", user.id)
      .eq("is_active", true);

    await supabase.from("user_programs").insert({
      user_id: user.id,
      custom_title: body.activePlan.title,
      mode: body.activePlan.mode,
      sport_slug: body.activePlan.sportSlug ?? null,
      plan_snapshot: body.activePlan,
      is_active: true,
    });
  }

  return NextResponse.json({ ok: true });
}
