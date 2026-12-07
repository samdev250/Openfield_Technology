import { PageHero } from "@/components/layout/PageHero";
import { PAGE_HERO_VIDEOS } from "@/data/media";
import { Container } from "@/components/ui/Container";
import { BRAND_CONFIG } from "@/lib/brand";
import { buildPageMetadata } from "@/lib/seo/metadata";

export const metadata = buildPageMetadata({
  title: "Terms of Service",
  description:
    "Terms governing the use of the Open Field Technologies corporate website and inquiry services.",
  path: "/terms-of-service",
});

export default function TermsOfServicePage() {
  return (
    <>
      <PageHero
        backgroundVideo={PAGE_HERO_VIDEOS.legal.mp4Url}
        eyebrow="Legal & Governance"
        title="Terms of Service"
        description={`Terms governing access to and use of ${BRAND_CONFIG.companyName} digital properties.`}
        breadcrumbs={[{ label: "Terms of Service" }]}
      />

      <section className="bg-white py-16">
        <Container size="narrow" className="space-y-8 text-sm leading-relaxed text-of-navy/85">
          <div>
            <h2 className="font-display text-xl font-bold text-of-navy">
              1. Acceptable Use
            </h2>
            <p className="mt-2">
              You agree to use this website lawfully and not to attempt
              unauthorized access, automated scraping that degrades service,
              spam submissions, or interference with platform security controls.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-of-navy">
              2. Intellectual Property &amp; Brand Protection
            </h2>
            <p className="mt-2">
              All brand names, trademarks, logos, software architectures, and
              published materials belonging to {BRAND_CONFIG.companyName} remain
              protected intellectual property and may not be reproduced or
              redistributed without prior written authorization.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-of-navy">
              3. Service Engagements
            </h2>
            <p className="mt-2">
              Information published on this website describes our service
              divisions and capabilities and does not constitute a binding
              commercial contract. Specific project deliverables, timelines, and
              commercial terms are governed by signed master service agreements.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-of-navy">
              4. Governing Jurisdiction
            </h2>
            <p className="mt-2">
              These terms are governed in accordance with applicable laws of the
              Republic of Rwanda, without prejudice to mandatory protections
              applicable to international engagements.
            </p>
          </div>
        </Container>
      </section>
    </>
  );
}
