import { ArrowRight, Building2, CheckCircle2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/layout/PageHero";
import { ActionLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { OpenFieldSectionHeading } from "@/components/ui/OpenFieldSectionHeading";
import { INDUSTRIES_SERVED } from "@/data/company";
import { getDivisionBySlug } from "@/data/divisions";
import { INDUSTRY_MEDIA, VERIFIED_MEDIA } from "@/data/media";
import { PAGE_HERO_VIDEOS } from "@/data/media";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { getAccentClasses } from "@/lib/utils";

export const metadata = buildPageMetadata({
  title: "Industries Served",
  description:
    "Discover how Open Field Technologies engineers tailored digital platforms, AI systems, infrastructure, and training across nine sectors.",
  path: "/industries",
});

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        backgroundVideo={PAGE_HERO_VIDEOS.industries.mp4Url}
        eyebrow="Industries Served"
        title="Domain-aware engineering across nine core sectors."
        description="Different sectors carry distinct operational, security, and regulatory requirements. We combine deep engineering fundamentals with sector-specific architecture."
        backgroundImage={VERIFIED_MEDIA.corporateArchitecture}
        breadcrumbs={[{ label: "Industries" }]}
        actions={
          <ActionLink href="/contact?category=consultation" variant="primary">
            Book Sector Consultation
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </ActionLink>
        }
      />

      <section className="bg-of-light py-20">
        <Container className="space-y-10">
          <OpenFieldSectionHeading
            number={1}
            title="Industries We Serve"
            subtitle="Sector-aware engineering across nine specialized industries."
          />
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {INDUSTRIES_SERVED.map((industry, idx) => {
              const accent = getAccentClasses(industry.accent);
              const media =
                INDUSTRY_MEDIA[industry.slug] ??
                VERIFIED_MEDIA.corporateArchitecture;
              return (
                <article
                  key={industry.slug}
                  className="group flex h-full flex-col justify-between overflow-hidden border border-of-navy/10 bg-white"
                >
                  <div>
                    <div className="relative h-40 w-full overflow-hidden bg-of-navy">
                      <Image
                        src={media.url}
                        alt={media.alt}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 400px"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(11,31,68,0.08)_0%,rgba(11,31,68,0.82)_100%)]" />
                      <div className="absolute bottom-3 left-5 right-5 flex items-center justify-between text-white">
                        <span className="inline-flex items-center gap-2 text-xs font-semibold">
                          <span
                            className={`h-2 w-2 rotate-45 ${accent.dot}`}
                            aria-hidden="true"
                          />
                          Sector {String(idx + 1).padStart(2, "0")}
                        </span>
                        <Building2 className="h-4 w-4 text-white/85" aria-hidden="true" />
                      </div>
                    </div>

                    <div className="p-7 pb-0">
                      <h3 className="font-display text-xl font-bold text-of-navy">
                        {industry.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-of-navy/75">
                        {industry.summary}
                      </p>

                      <div className="mt-5 space-y-2">
                        <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-of-navy/50">
                          Key Focus Areas
                        </p>
                        <ul className="space-y-1.5">
                          {industry.focusAreas.map((area) => (
                            <li
                              key={area}
                              className="flex items-start gap-2 text-xs text-of-navy/85"
                            >
                              <CheckCircle2
                                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-of-green"
                                aria-hidden="true"
                              />
                              <span>{area}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>

                  <div className="m-7 mt-6 border-t border-of-navy/10 pt-5">
                    <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-of-navy/50">
                      Primary Divisions
                    </p>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {industry.relevantDivisions.map((slug) => {
                        const div = getDivisionBySlug(slug);
                        if (!div) return null;
                        return (
                          <Link
                            key={slug}
                            href={`/services/${slug}`}
                            className="border border-of-navy/10 bg-of-light px-2 py-1 text-[11px] font-medium text-of-navy hover:border-of-blue/40 hover:text-of-blue"
                          >
                            {div.shortTitle}
                          </Link>
                        );
                      })}
                    </div>
                    <Link
                      href={`/contact?category=consultation&service=${industry.relevantDivisions[0] ?? ""}`}
                      className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-of-blue transition-colors hover:text-of-navy"
                    >
                      Discuss this sector
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </Container>
      </section>
    </>
  );
}
