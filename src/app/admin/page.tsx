import { Lock, ShieldAlert } from "lucide-react";
import { Suspense } from "react";
import { AdminDashboardClient } from "@/components/admin/AdminDashboardClient";
import { PageHero } from "@/components/layout/PageHero";
import { PAGE_HERO_VIDEOS } from "@/data/media";
import { ActionLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import {
  canAccessResource,
  getAdminSessionContext,
  type AdminResource,
} from "@/lib/auth/admin";
import { isSupabaseConfigured } from "@/lib/env";
import { buildPageMetadata } from "@/lib/seo/metadata";

export const metadata = buildPageMetadata({
  title: "Protected Administration Portal",
  description: "Authorized personnel access only.",
  path: "/admin",
});

const ALL_RESOURCES: AdminResource[] = [
  "overview",
  "inquiries",
  "products",
  "projects",
  "articles",
  "careers",
  "applications",
  "announcements",
  "roles",
  "settings",
];

async function AdminAccessGuard() {
  if (!isSupabaseConfigured()) {
    return (
      <div className="rounded-2xl border border-of-navy/15 bg-white p-8 shadow-sm">
        <div className="flex items-start gap-4">
          <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-of-navy text-white">
            <Lock className="h-5 w-5" aria-hidden="true" />
          </span>
          <div className="space-y-3">
            <h2 className="font-display text-xl font-bold text-of-navy">
              Administration Portal Locked (Awaiting Phase 5 Supabase Setup)
            </h2>
            <p className="text-sm leading-relaxed text-of-navy/75">
              In accordance with security policy, `/admin` never permits
              unauthenticated access or public self-registration. Once Supabase
              environment variables and SQL migrations are configured,
              authorized team members sign in via `/admin/login`.
            </p>
            <div className="flex flex-wrap gap-3">
              <ActionLink href="/" variant="secondary" size="sm">
                Return to Public Website
              </ActionLink>
              <ActionLink href="/admin/login" variant="outline-dark" size="sm">
                Admin Sign In Page
              </ActionLink>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const session = await getAdminSessionContext();

  if (!session) {
    return (
      <div className="rounded-2xl border border-of-navy/15 bg-white p-8 shadow-sm">
        <div className="flex items-start gap-4">
          <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-of-navy text-white">
            <ShieldAlert className="h-5 w-5 text-of-gold" aria-hidden="true" />
          </span>
          <div className="space-y-3">
            <h2 className="font-display text-xl font-bold text-of-navy">
              Authentication &amp; Role Verification Required
            </h2>
            <p className="text-sm leading-relaxed text-of-navy/75">
              You must be authenticated with an active assigned Open Field
              Technologies admin role to access this portal.
            </p>
            <div className="flex flex-wrap gap-3">
              <ActionLink href="/admin/login" variant="primary" size="sm">
                Sign In to Admin Portal
              </ActionLink>
              <ActionLink href="/" variant="outline-dark" size="sm">
                Return Home
              </ActionLink>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const allowedResources = ALL_RESOURCES.filter((r) =>
    canAccessResource(session.roles, r)
  );

  return (
    <AdminDashboardClient
      userEmail={session.email}
      fullName={session.fullName}
      roles={session.roles}
      allowedResources={allowedResources}
    />
  );
}

export default function AdminPage() {
  return (
    <>
      <PageHero
        backgroundVideo={PAGE_HERO_VIDEOS.admin.mp4Url}
        eyebrow="Restricted Access"
        title="Administration System"
        description="Role-gated management portal for Open Field Technologies."
      />
      <section className="bg-of-light py-16">
        <Container>
          <Suspense
            fallback={
              <div className="rounded-2xl border border-of-navy/10 bg-white p-8 text-sm text-of-navy/60">
                Verifying authorization...
              </div>
            }
          >
            <AdminAccessGuard />
          </Suspense>
        </Container>
      </section>
    </>
  );
}
