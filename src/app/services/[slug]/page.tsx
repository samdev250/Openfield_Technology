import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  FolderGit2,
  Wrench,
} from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { OpenFieldSectionHeading } from "@/components/ui/OpenFieldSectionHeading";
import { PageHero } from "@/components/layout/PageHero";
import { ActionLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { BUSINESS_DIVISIONS, getDivisionBySlug } from "@/data/divisions";
import { DIVISION_MEDIA } from "@/data/media";
import { buildPageMetadata } from "@/lib/seo/metadata";

export function generateStaticParams() {
  return BUSINESS_DIVISIONS.map((division) => ({
    slug: division.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const division = getDivisionBySlug(slug);
  if (!division) {
    return buildPageMetadata({
      title: "Division Not Found",
      description: "The requested division could not be found.",
      path: `/services/${slug}`,
    });
  }

  return buildPageMetadata({
    title: division.title,
    description: division.summary,
    path: `/services/${division.slug}`,
  });
}

export default async function DivisionDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const division = getDivisionBySlug(slug);

  if (!division) {
    notFound();
  }

  return (
    <>
      <PageHero
        eyebrow={`Division ${division.number} · ${division.shortTitle}`}
        title={division.title}
        description={division.overview}
        backgroundImage={DIVISION_MEDIA[division.slug]}
        breadcrumbs={[
          { label: "Services", href: "/services" },
          { label: division.shortTitle },
        ]}
        actions={
          <>
            <ActionLink
              href={`/contact?category=project&service=${division.slug}`}
              variant="primary"
            >
              Inquire About {division.shortTitle}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ActionLink>
            <ActionLink href="/services" variant="outline-light">
              All Six Divisions
            </ActionLink>
          </>
        }
      />

      {/* Capabilities & Problems Addressed */}
      <section className="bg-white py-20">
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-6">
              <OpenFieldSectionHeading
                number={1}
                title="Services & Capabilities"
                subtitle="What this division delivers"
              />
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {division.capabilities.map((cap) => (
                  <div
                    key={cap}
                    className="flex items-start gap-2.5 border border-of-navy/10 bg-of-light p-4 text-sm font-medium text-of-navy"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-of-green"
                      aria-hidden="true"
                    />
                    <span>{cap}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 space-y-6">
              <div className="border border-of-navy/10 bg-of-light p-7">
                <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-of-navy">
                  <AlertCircle className="h-4 w-4 text-of-gold" aria-hidden="true" />
                  Problems We Solve
                </div>
                <ul className="mt-4 space-y-3 text-sm leading-relaxed text-of-navy/85">
                  {division.problemsAddressed.map((problem) => (
                    <li
                      key={problem}
                      className="border-l-2 border-of-blue/40 pl-3.5"
                    >
                      {problem}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border border-of-navy/10 bg-white p-7">
                <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-of-navy">
                  <Wrench className="h-4 w-4 text-of-blue" aria-hidden="true" />
                  Technologies &amp; Methods
                </div>
                <ul className="mt-4 space-y-2.5 text-sm text-of-navy/75">
                  {division.technologiesAndMethods.map((tech) => (
                    <li key={tech} className="flex items-start gap-2">
                      <span
                        className="mt-2 h-1.5 w-1.5 rotate-45 bg-of-blue shrink-0"
                        aria-hidden="true"
                      />
                      <span>{tech}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Engagement Process & Relevant Industries */}
      <section className="bg-of-light py-20">
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <OpenFieldSectionHeading
                number={2}
                title="Engagement Process"
              />
              <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
                {division.engagementProcess.map((stage) => (
                  <div
                    key={stage.step}
                    className="border border-of-navy/10 bg-white p-6"
                  >
                    <span className="font-mono text-xs font-bold text-of-blue">
                      STEP {stage.step}
                    </span>
                    <h3 className="mt-2 font-display text-lg font-bold text-of-navy">
                      {stage.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-of-navy/75">
                      {stage.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-4">
              <OpenFieldSectionHeading
                number={3}
                title="Relevant Industries"
              />
              <ul className="mt-6 space-y-2.5">
                {division.relevantIndustries.map((ind) => (
                  <li
                    key={ind}
                    className="rounded-xl border border-of-navy/10 bg-white px-4 py-3 text-sm font-medium text-of-navy"
                  >
                    {ind}
                  </li>
                ))}
              </ul>
              <div className="mt-5">
                <Link
                  href="/industries"
                  className="text-sm font-semibold text-of-blue hover:underline"
                >
                  Explore all industries →
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Related Projects (Verified Empty State) + Division CTA */}
      <section className="bg-white py-20">
        <Container>
          <div className="rounded-2xl border border-of-navy/12 bg-of-light p-9 text-center">
            <span className="mx-auto mb-4 inline-flex h-12 w-12 items-center justify-center bg-of-navy text-white">
              <FolderGit2 className="h-6 w-6 text-of-blue" aria-hidden="true" />
            </span>
            <OpenFieldSectionHeading
              number={4}
              title="Related Verified Projects"
              align="center"
            />
            <p className="mx-auto mt-3 max-w-xl text-sm text-of-navy/75">
              Verified portfolio items tagged under{" "}
              <strong className="text-of-navy">{division.title}</strong> will
              appear here once published from the Supabase portfolio registry.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <ActionLink
                href={`/contact?category=project&service=${division.slug}`}
                variant="primary"
              >
                Start a {division.shortTitle} Project
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ActionLink>
              <ActionLink href="/projects" variant="outline-dark">
                View Portfolio Catalogue
              </ActionLink>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
