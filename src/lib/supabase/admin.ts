import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { getSupabasePublicEnv, getSupabaseServiceRoleKey } from "@/lib/env";

/**
 * Server-only Supabase administrative client using the Service Role key.
 * Strictly for validated backend API routes and never for browser bundles.
 */
export function createSupabaseAdminClient(): SupabaseClient | null {
  const publicEnv = getSupabasePublicEnv();
  const serviceRoleKey = getSupabaseServiceRoleKey();

  if (!publicEnv || !serviceRoleKey) {
    return null;
  }

  return createClient(publicEnv.url, serviceRoleKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });
}
