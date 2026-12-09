export function getSupabaseEnv() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  const isPlaceholder =
    !url ||
    !anonKey ||
    url.includes("your-project-ref") ||
    anonKey.includes("your-public-anon-key");

  return {
    url: url ?? "",
    anonKey: anonKey ?? "",
    isConfigured: !isPlaceholder,
  };
}
