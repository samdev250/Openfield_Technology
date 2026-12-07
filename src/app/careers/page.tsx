import { ArrowRight, Briefcase, GraduationCap, Users } from "lucide-react";
import { CareerApplicationForm } from "@/components/forms/CareerApplicationForm";
import { PageHero } from "@/components/layout/PageHero";
import { ActionLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { OpenFieldSectionHeading } from "@/components/ui/OpenFieldSectionHeading";
import { VERIFIED_MEDIA } from "@/data/media";
import { PAGE_HERO_VIDEOS } from "@/data/media";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { createSupabasePublicClient } from "@/lib/supabase/public";

export const metadata = buildPageMetadata({
  title: "Careers & Opportunities",
  description:
    "Explore full-time roles, internships, graduate tracks, and mentorship opportunities at Open Field Technologies.",
  path: "/careers",
});

interface CareerRow {
  id: string;
  title: string;
  slug: string;
  opportunity_type: string;
  location: string;
  summary: string;
}

export default async function CareersPage() {
  const supabase = createSupabasePublicClient();
  let openings: CareerRow[] = [];

  if (supabase) {
    const { data } = await supabase
      .from("careers")
      .select("id, title, slug, opportunity_type, location, summary")
      .eq("published", true)
      .eq("is_open", true)
      .order("created_at", { ascending: false });

    if (Array.isArray(data)) {
      openings = data as CareerRow[];
    }
  }

  const pathways = [
    {
      icon: Briefcase,
      title: "Engineering & Specialist Roles",
      description:
        "Software engineers, AI builders, systems architects, UI/UX designers, and cybersecurity specialists building production systems.",
    },
    {
      icon: GraduationCap,
      title: "Internships & Graduate Tracks",
      description:
        "Structured hands-on placements connected to our Technology Education & Professional Development division.",
    },
    {
      icon: Users,
      title: "Mentorship & Collaboration",
      description:
        "Work alongside multidisciplinary engineers across software, AI, infrastructure, and emerging technology R&D.",
    },
  ];

  return (
    <>
      <PageHero
        backgroundVideo={PAGE_HERO_VIDEOS.careers.mp4Url}
        eyebrow="Careers"
        title="Build serious technology from Rwanda to the world."
        description="Explore open positions, internships, and graduate pathways at Open Field Technologies."
        backgroundImage={VERIFIED_MEDIA.engineeringCollaboration}
        breadcrumbs={[{ label: "Careers" }]}
        accentColor="green"
      />

      <section className="bg-white py-16">
        <Container className="space-y-10">
          <OpenFieldSectionHeading
            number={1}
            title="Career Pathways"
            subtitle="Multidisciplinary tracks across engineering, applied AI, and education."
          />
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {pathways.map(({ icon: Icon, title, description }) => (
              <div
                key={title}
                className="border border-of-navy/10 bg-of-light p-6"
              >
                <Icon className="h-6 w-6 text-of-blue" aria-hidden="true" />
                <h3 className="mt-4 font-display text-lg font-bold text-of-navy">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-of-navy/75">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-of-light py-20">
        <Container className="space-y-10">
          <OpenFieldSectionHeading
            number={2}
            title="Careers & Opportunities"
            subtitle="Open positions, internships, and graduate placements."
          />
          {openings.length > 0 ? (
            <>
              <div className="space-y-4">
                {openings.map((job) => (
                  <article
                    key={job.id}
                    className="flex flex-col justify-between gap-4 border border-of-navy/10 bg-white p-6 sm:flex-row sm:items-center"
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="border border-of-blue/25 bg-of-blue/10 px-2.5 py-1 font-mono text-[11px] font-semibold uppercase text-of-blue">
                          {job.opportunity_type.replace("_", " ")}
                        </span>
                        <span className="text-xs text-of-navy/60">
                          {job.location}
                        </span>
                      </div>
                      <h3 className="mt-2 font-display text-xl font-bold text-of-navy">
                        {job.title}
                      </h3>
                      <p className="mt-1 text-sm text-of-navy/75">{job.summary}</p>
                    </div>
                    <a
                      href="#career-application-form"
                      className="inline-flex h-9 items-center gap-1.5 bg-of-navy px-4 text-xs font-semibold text-white hover:bg-of-navy/90 shrink-0"
                    >
                      Apply Below
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </article>
                ))}
              </div>
              <div id="career-application-form">
                <CareerApplicationForm careers={openings} />
              </div>
            </>
          ) : (
            <div className="rounded-2xl border border-of-navy/12 bg-white p-10 text-center shadow-sm">
              <span className="mx-auto inline-flex h-12 w-12 items-center justify-center bg-of-navy text-white">
                <Briefcase className="h-6 w-6 text-of-blue" aria-hidden="true" />
              </span>
              <h3 className="mt-4 font-display text-2xl font-bold text-of-navy">
                No Active Job Postings Published Yet
              </h3>
              <p className="mx-auto mt-2.5 max-w-xl text-sm leading-relaxed text-of-navy/75">
                Open roles, internship cohorts, and the secure CV upload form
                activate automatically as soon as opportunities are published in
                Supabase.
              </p>
              <div className="mt-7 flex flex-wrap justify-center gap-3">
                <ActionLink href="/contact?category=general" variant="primary">
                  Express Career Interest
                </ActionLink>
                <ActionLink
                  href="/services/technology-education"
                  variant="outline-dark"
                >
                  Explore Education &amp; Internships
                </ActionLink>
              </div>
            </div>
          )}
        </Container>
      </section>
    </>
  );
}
