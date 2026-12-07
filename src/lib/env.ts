/**
 * Safe environment helpers.
 * Never expose SUPABASE_SERVICE_ROLE_KEY to client bundles.
 */

export function getSiteUrl(): string {
  return (
    process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://www.openfield.rw"
  );
}

export function getSupabasePublicEnv(): {
  url: string;
  anonKey: string;
} | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim();

  if (!url || !anonKey) {
    return null;
  }

  return { url, anonKey };
}

export function isSupabaseConfigured(): boolean {
  return getSupabasePublicEnv() !== null;
}

export function getSupabaseServiceRoleKey(): string | null {
  if (typeof window !== "undefined") {
    throw new Error(
      "Security violation: Attempted to read SUPABASE_SERVICE_ROLE_KEY in a client context."
    );
  }
  return process.env.SUPABASE_SERVICE_ROLE_KEY?.trim() || null;
}
