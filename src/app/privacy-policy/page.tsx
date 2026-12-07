import { PageHero } from "@/components/layout/PageHero";
import { PAGE_HERO_VIDEOS } from "@/data/media";
import { Container } from "@/components/ui/Container";
import { BRAND_CONFIG } from "@/lib/brand";
import { buildPageMetadata } from "@/lib/seo/metadata";

export const metadata = buildPageMetadata({
  title: "Privacy Policy",
  description:
    "How Open Field Technologies handles inquiry data, career applications, cookies, and security safeguards.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero
        backgroundVideo={PAGE_HERO_VIDEOS.legal.mp4Url}
        eyebrow="Legal & Governance"
        title="Privacy Policy"
        description={`Information handling and data protection practices for ${BRAND_CONFIG.companyName}.`}
        breadcrumbs={[{ label: "Privacy Policy" }]}
      />

      <section className="bg-white py-16">
        <Container size="narrow" className="space-y-8 text-sm leading-relaxed text-of-navy/85">
          <div>
            <h2 className="font-display text-xl font-bold text-of-navy">
              1. Information We Collect
            </h2>
            <p className="mt-2">
              When you submit a contact, project, consultation, partnership, or
              career inquiry on this platform, we collect only the details you
              explicitly provide—such as your name, email address, organization,
              inquiry category, project scope, and optional application
              documents.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-of-navy">
              2. How Information Is Used
            </h2>
            <p className="mt-2">
              Submitted information is used solely to evaluate and respond to
              your request, coordinate technical consultations, or review
              employment and internship applications. We do not sell personal
              information to third parties.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-of-navy">
              3. Access Controls &amp; Data Security
            </h2>
            <p className="mt-2">
              Inquiry and application records are protected by server-side
              validation, encrypted transport (TLS), role-based access control
              (RBAC), and PostgreSQL Row Level Security (RLS). Access is
              restricted exclusively to authorized Open Field Technologies
              personnel.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-of-navy">
              4. Data Retention &amp; Requests
            </h2>
            <p className="mt-2">
              You may request access to, correction of, or deletion of your
              submitted contact or career data through our{" "}
              <a href="/contact" className="text-of-blue hover:underline">
                Contact page
              </a>
              .
            </p>
          </div>
        </Container>
      </section>
    </>
  );
}
