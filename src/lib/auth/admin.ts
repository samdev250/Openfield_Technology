import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export type AppRole =
  | "super_admin"
  | "content_admin"
  | "project_manager"
  | "hr_admin"
  | "bd_admin";

export type AdminResource =
  | "overview"
  | "inquiries"
  | "products"
  | "projects"
  | "articles"
  | "careers"
  | "applications"
  | "announcements"
  | "roles"
  | "settings";

export interface AdminSessionContext {
  userId: string;
  email: string;
  fullName: string | null;
  roles: AppRole[];
}

const RESOURCE_PERMISSIONS: Record<AdminResource, AppRole[]> = {
  overview: [
    "super_admin",
    "content_admin",
    "project_manager",
    "hr_admin",
    "bd_admin",
  ],
  inquiries: ["super_admin", "bd_admin", "project_manager"],
  products: ["super_admin", "content_admin", "project_manager"],
  projects: ["super_admin", "content_admin", "project_manager"],
  articles: ["super_admin", "content_admin"],
  careers: ["super_admin", "hr_admin"],
  applications: ["super_admin", "hr_admin"],
  announcements: ["super_admin", "content_admin"],
  roles: ["super_admin"],
  settings: ["super_admin"],
};

export function canAccessResource(
  roles: AppRole[],
  resource: AdminResource
): boolean {
  const allowed = RESOURCE_PERMISSIONS[resource];
  return roles.some((role) => allowed.includes(role));
}

export async function getAdminSessionContext(): Promise<AdminSessionContext | null> {
  const serverClient = await createSupabaseServerClient();
  if (!serverClient) {
    return null;
  }

  const {
    data: { user },
    error,
  } = await serverClient.auth.getUser();

  if (error || !user || !user.email) {
    return null;
  }

  const adminClient = createSupabaseAdminClient();
  const client = adminClient ?? serverClient;

  const { data: profile } = await client
    .from("profiles")
    .select("full_name, is_active")
    .eq("id", user.id)
    .maybeSingle();

  if (profile && profile.is_active === false) {
    return null;
  }

  const { data: roleRows } = await client
    .from("user_roles")
    .select("role")
    .eq("user_id", user.id);

  const roles = Array.isArray(roleRows)
    ? (roleRows.map((r) => r.role) as AppRole[])
    : [];

  if (roles.length === 0) {
    return null;
  }

  return {
    userId: user.id,
    email: user.email,
    fullName: profile?.full_name ?? null,
    roles,
  };
}
