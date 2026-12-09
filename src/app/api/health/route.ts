import { NextResponse } from "next/server";
import { getSupabaseEnv } from "@/lib/supabase/config";

export async function GET() {
  const { isConfigured } = getSupabaseEnv();
  return NextResponse.json({
    status: "ok",
    platform: "ATHLIX",
    supabaseConfigured: isConfigured,
    persistenceMode: isConfigured ? "supabase" : "local-preview",
    timestamp: new Date().toISOString(),
  });
}
