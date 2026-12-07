import { ArrowRight, Compass, Globe, ShieldCheck, Target } from "lucide-react";
import Link from "next/link";
import { PageHero } from "@/components/layout/PageHero";
import { ActionLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { WHY_OPEN_FIELD_PILLARS } from "@/data/company";
import { BUSINESS_DIVISIONS } from "@/data/divisions";
import { VERIFIED_MEDIA } from "@/data/media";
import { PAGE_HERO_VIDEOS } from "@/data/media";
import { BRAND_CONFIG } from "@/lib/brand";
import { buildPageMetadata } from "@/lib/seo/metadata";

export const metadata = buildPageMetadata({
  title: "About Open Field Technologies",
  description:
    "Learn about Open Field Technologies—our mission, vision, values, six business divisions, innovation philosophy, and international ambitions from Rwanda.",
  path: "/about",
});

export default function AboutPage() {
  const orgUnits = [
    {
      role: "Engineering & Product Delivery",
      detail: "Software Engineering & Development + Digital Solutions & Transformation",
    },
    {
      role: "Intelligence & Emerging R&D",
      detail: "Artificial Intelligence & Automation + Research, Innovation & Emerging Technologies",
    },
    {
      role: "Infrastructure, Trust & Capability",
      detail: "IT Infrastructure & Cybersecurity + Technology Education & Professional Development",
    },
  ];

  return (
    <>
      <PageHero
        backgroundVideo={PAGE_HERO_VIDEOS.about.mp4Url}
        eyebrow="About Open Field"
        title="Technology Without Boundaries."
        description="Open Field Technologies is a technology engineering, innovation, and digital solutions company headquartered in Rwanda—committed to transforming ambitious ideas into dependable, globally competitive systems."
        backgroundImage={VERIFIED_MEDIA.engineeringCollaboration}
        breadcrumbs={[{ label: "About" }]}
        actions={
          <ActionLink href="/contact" variant="primary">
            Start a Conversation
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </ActionLink>
        }
      />

      {/* Vision, Mission & Philosophy */}
      <section className="bg-white py-20">
        <Container>
          <SectionHeader
            number={1}
            title="Our Mission & Vision"
            subtitle="Purpose, international direction, and grounded engineering philosophy."
          />
          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
            <div className="border border-of-navy/10 bg-of-light p-7">
              <Target className="h-6 w-6 text-of-blue" aria-hidden="true" />
              <h3 className="mt-4 font-display text-xl font-bold text-of-navy">
                Our Vision
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-of-navy/75">
                To be a trusted international technology engineering and
                innovation leader from Rwanda—setting a benchmark for reliable
                software, applied AI, secure infrastructure, and technical
                talent across Africa and global markets.
              </p>
            </div>

            <div className="border border-of-navy/10 bg-of-light p-7">
              <Compass className="h-6 w-6 text-of-green" aria-hidden="true" />
              <h3 className="mt-4 font-display text-xl font-bold text-of-navy">
                Our Mission
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-of-navy/75">
                To engineer intelligent technologies, craft resilient digital
                platforms, safeguard critical IT foundations, and empower people
                and organizations with practical digital capabilities.
              </p>
            </div>

            <div className="border border-of-navy/10 bg-of-navy p-7 text-white">
              <Globe className="h-6 w-6 text-of-gold" aria-hidden="true" />
              <h3 className="mt-4 font-display text-xl font-bold text-white">
                Innovation Philosophy
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-of-light/85">
                {BRAND_CONFIG.philosophy} We ground emerging technologies—AI,
                automation, IoT, and robotics—in real-world reliability,
                security, and measurable institutional value.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* Values */}
      <section className="bg-of-light py-20">
        <Container>
          <SectionHeader
            number={2}
            title="Core Values"
            subtitle="Seven principles guiding our engineering culture."
          />
          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_OPEN_FIELD_PILLARS.map((pillar) => (
              <div
                key={pillar.title}
                className="border border-of-navy/10 bg-white p-6"
              >
                <h3 className="font-display text-lg font-bold text-of-navy">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-of-navy/75">
                  {pillar.summary}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Organizational Structure & Divisions */}
      <section className="bg-white py-20">
        <Container>
          <SectionHeader
            number={3}
            title="Structure & Scope"
            subtitle="Six integrated divisions built for end-to-end delivery."
            description="Open Field operates without artificial silos—connecting software architecture, AI, transformation strategy, infrastructure security, R&D, and talent development."
          />

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {orgUnits.map((unit) => (
              <div
                key={unit.role}
                className="border border-of-navy/12 bg-of-light p-6"
              >
                <ShieldCheck className="h-5 w-5 text-of-blue" aria-hidden="true" />
                <h3 className="mt-3 font-display text-lg font-bold text-of-navy">
                  {unit.role}
                </h3>
                <p className="mt-2 text-sm text-of-navy/75">{unit.detail}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {BUSINESS_DIVISIONS.map((div) => (
              <Link
                key={div.slug}
                href={`/services/${div.slug}`}
                className="group border border-of-navy/10 p-5 transition-colors hover:border-of-blue/40 hover:bg-of-light"
              >
                <span className="font-mono text-xs text-of-navy/50">
                  DIVISION {div.number}
                </span>
                <h3 className="mt-1.5 font-display text-base font-bold text-of-navy group-hover:text-of-blue">
                  {div.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-of-navy/75">
                  {div.tagline}
                </p>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* Strategic Direction & International Ambitions */}
      <section className="bg-of-navy py-20 text-white">
        <Container size="narrow" className="text-center">
          <SectionHeader
            number={4}
            title="Strategic Direction"
            subtitle="Rooted in Rwanda. Engineered for East Africa, Africa, and the world."
            description="Our strategic roadmap focuses on building sovereign-grade digital capabilities locally while collaborating with regional and international partners on enterprise platforms, AI systems, and applied technology research."
            tone="dark"
            align="center"
          />
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <ActionLink href="/services" variant="primary">
              Explore Our Services
            </ActionLink>
            <ActionLink href="/contact" variant="outline-light">
              Contact Our Team
            </ActionLink>
          </div>
        </Container>
      </section>
    </>
  );
}
