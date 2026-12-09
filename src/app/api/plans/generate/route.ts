import { NextResponse } from "next/server";
import { generateTrainingPlan } from "@/lib/plan-engine";
import type { PlanBuilderInput } from "@/types/athlix";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Partial<PlanBuilderInput>;

    if (body.mode !== "athlete" && body.mode !== "everyday") {
      return NextResponse.json(
        { error: "Training mode must be 'athlete' or 'everyday'." },
        { status: 400 }
      );
    }

    const daysPerWeek = Number(body.daysPerWeek ?? 4);
    if (Number.isNaN(daysPerWeek) || daysPerWeek < 2 || daysPerWeek > 6) {
      return NextResponse.json(
        { error: "Training days per week must be between 2 and 6." },
        { status: 400 }
      );
    }

    const sessionMinutes = body.sessionMinutes ?? 45;
    if (![30, 45, 60, 75].includes(sessionMinutes)) {
      return NextResponse.json(
        { error: "Session duration must be 30, 45, 60, or 75 minutes." },
        { status: 400 }
      );
    }

    const plan = generateTrainingPlan({
      mode: body.mode,
      sportSlug: body.sportSlug,
      goals: Array.isArray(body.goals) ? body.goals : [],
      experience: body.experience ?? "beginner",
      equipment: Array.isArray(body.equipment) && body.equipment.length > 0 ? body.equipment : ["bodyweight"],
      daysPerWeek,
      sessionMinutes,
      age: typeof body.age === "number" ? body.age : undefined,
      jointFriendly: Boolean(body.jointFriendly),
    });

    return NextResponse.json({ plan });
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload for plan generation." },
      { status: 400 }
    );
  }
}
