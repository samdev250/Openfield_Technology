import { ArrowRight, CheckCircle2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/layout/PageHero";
import { ActionLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { OpenFieldSectionHeading } from "@/components/ui/OpenFieldSectionHeading";
import { BUSINESS_DIVISIONS } from "@/data/divisions";
import { DIVISION_MEDIA, VERIFIED_MEDIA } from "@/data/media";
import { PAGE_HERO_VIDEOS } from "@/data/media";
import { buildPageMetadata } from "@/lib/seo/metadata";

export const metadata = buildPageMetadata({
  title: "Services & Six Business Divisions",
  description:
    "Explore Open Field Technologies' six business divisions spanning Software Engineering, AI & Automation, Digital Solutions, IT Infrastructure & Cybersecurity, R&D, and Technology Education.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        backgroundVideo={PAGE_HERO_VIDEOS.services.mp4Url}
        eyebrow="Services & Capabilities"
        title="Six specialized divisions engineered for complete digital delivery."
        description="Whether you need custom enterprise software, applied AI automation, end-to-end digital transformation, hardened IT security, emerging technology prototyping, or team upskilling, each division operates with dedicated specialists."
        backgroundImage={VERIFIED_MEDIA.productWorkstation}
        breadcrumbs={[{ label: "Services" }]}
        actions={
          <ActionLink href="/contact?category=project" variant="primary">
            Start a Project
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </ActionLink>
        }
      />

      <section className="bg-of-light py-20">
        <Container className="space-y-8">
          <OpenFieldSectionHeading
            number={1}
            title="Six Business Divisions"
            subtitle="Specialized divisions engineered for complete digital delivery."
          />
          {BUSINESS_DIVISIONS.map((division) => {
            const media = DIVISION_MEDIA[division.slug];
            return (
              <article
                key={division.slug}
                className="overflow-hidden border border-of-navy/10 bg-white"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12">
                  <div className="relative h-52 w-full lg:col-span-4 lg:h-auto lg:min-h-[260px]">
                    <Image
                      src={media.url}
                      alt={media.alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 420px"
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(11,31,68,0.08)_0%,rgba(11,31,68,0.78)_100%)]" />
                    <span
                      className="absolute inset-x-0 bottom-0 h-1"
                      style={{ backgroundColor: division.accentHex }}
                      aria-hidden="true"
                    />
                  </div>

                  <div className="p-7 sm:p-9 lg:col-span-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
                    <div className="lg:col-span-6 space-y-4">
                      <div className="flex items-center gap-3">
                        <span
                          className="h-2.5 w-2.5 rotate-45"
                          style={{ backgroundColor: division.accentHex }}
                          aria-hidden="true"
                        />
                        <span className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-of-navy/60">
                          Division {division.number}
                        </span>
                      </div>
                      <h3 className="font-display text-2xl font-bold text-of-navy">
                        {division.title}
                      </h3>
                      <p className="text-sm font-medium text-of-blue">
                        {division.tagline}
                      </p>
                      <p className="text-sm leading-relaxed text-of-navy/75">
                        {division.overview}
                      </p>
                      <div className="pt-2 flex flex-wrap gap-3">
                        <ActionLink
                          href={`/services/${division.slug}`}
                          variant="secondary"
                          size="sm"
                        >
                          View Division Details
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </ActionLink>
                        <Link
                          href={`/contact?category=project&service=${division.slug}`}
                          className="inline-flex h-9 items-center border border-of-navy/15 px-3.5 text-xs font-medium text-of-navy hover:bg-of-light"
                        >
                          Request Consultation
                        </Link>
                      </div>
                    </div>

                    <div className="lg:col-span-6 lg:border-l lg:border-of-navy/10 lg:pl-7">
                      <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-of-navy/60">
                        Core Capabilities
                      </h3>
                      <ul className="mt-4 grid grid-cols-1 gap-2">
                        {division.capabilities.map((cap) => (
                          <li
                            key={cap}
                            className="flex items-start gap-2 text-xs sm:text-sm text-of-navy/85"
                          >
                            <CheckCircle2
                              className="mt-0.5 h-4 w-4 shrink-0 text-of-green"
                              aria-hidden="true"
                            />
                            <span>{cap}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </Container>
      </section>
    </>
  );
}
