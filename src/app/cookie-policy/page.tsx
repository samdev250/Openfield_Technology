import { PageHero } from "@/components/layout/PageHero";
import { PAGE_HERO_VIDEOS } from "@/data/media";
import { Container } from "@/components/ui/Container";
import { BRAND_CONFIG } from "@/lib/brand";
import { buildPageMetadata } from "@/lib/seo/metadata";

export const metadata = buildPageMetadata({
  title: "Cookie Policy",
  description:
    "Information on essential session cookies and browser preferences used by Open Field Technologies.",
  path: "/cookie-policy",
});

export default function CookiePolicyPage() {
  return (
    <>
      <PageHero
        backgroundVideo={PAGE_HERO_VIDEOS.legal.mp4Url}
        eyebrow="Legal & Governance"
        title="Cookie Policy"
        description={`How ${BRAND_CONFIG.companyName} uses strictly necessary cookies and session tokens.`}
        breadcrumbs={[{ label: "Cookie Policy" }]}
      />

      <section className="bg-white py-16">
        <Container size="narrow" className="space-y-8 text-sm leading-relaxed text-of-navy/85">
          <div>
            <h2 className="font-display text-xl font-bold text-of-navy">
              1. Essential Security &amp; Authentication Cookies
            </h2>
            <p className="mt-2">
              We use strictly necessary HTTP-only cookies to support secure
              authentication sessions for authorized portal users and to protect
              form submissions against abuse.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-of-navy">
              2. No Invasive Third-Party Ad Tracking
            </h2>
            <p className="mt-2">
              This platform does not deploy third-party advertising cookies or
              cross-site behavioral profiling trackers.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-of-navy">
              3. Managing Browser Preferences
            </h2>
            <p className="mt-2">
              You can configure your browser to block or clear cookies at any
              time; disabling strictly necessary cookies may prevent
              authenticated administrative sessions from functioning.
            </p>
          </div>
        </Container>
      </section>
    </>
  );
}
