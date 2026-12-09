import { NextResponse } from "next/server";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { getSupabaseEnv } from "@/lib/supabase/config";
import { generateImage, ImagineArtError } from "@/lib/imagineart";

export const maxDuration = 120;

export async function POST(request: Request) {
  const { isConfigured } = getSupabaseEnv();
  if (isConfigured) {
    const supabase = await createServerSupabaseClient();
    if (!supabase) {
      return NextResponse.json({ error: "Authentication is unavailable." }, { status: 503 });
    }
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return NextResponse.json({ error: "Sign in to generate images." }, { status: 401 });
  } else if (process.env.NODE_ENV === "production") {
    return NextResponse.json({ error: "Image generation requires authenticated accounts in production." }, { status: 503 });
  }

  let body: { prompt?: unknown };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Request body must be valid JSON." }, { status: 400 });
  }

  if (typeof body.prompt !== "string") {
    return NextResponse.json({ error: "Prompt must be a string." }, { status: 400 });
  }

  try {
    const images = await generateImage(body.prompt);
    return NextResponse.json({ images });
  } catch (error) {
    if (error instanceof ImagineArtError) {
      return NextResponse.json(
        { error: error.message, code: error.code, retryAfterSeconds: error.retryAfterSeconds },
        { status: error.status }
      );
    }
    return NextResponse.json({ error: "Image generation failed unexpectedly." }, { status: 500 });
  }
}
