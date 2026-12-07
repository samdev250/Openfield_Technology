import { ArrowRight, BookOpen, BriefcaseBusiness, Code2, GraduationCap, Lightbulb, ShieldCheck, Users } from "lucide-react";
import Link from "next/link";
import { PageHero } from "@/components/layout/PageHero";
import { ActionLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { OpenFieldSectionHeading } from "@/components/ui/OpenFieldSectionHeading";
import { VERIFIED_MEDIA } from "@/data/media";
import { PAGE_HERO_VIDEOS } from "@/data/media";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { createSupabasePublicClient } from "@/lib/supabase/public";

export const metadata = buildPageMetadata({
  title: "Internships",
  description:
    "Apply for practical technology internships at Open Field Technologies in software engineering, AI, digital systems, cybersecurity, and innovation.",
  path: "/internships",
});

interface CareerRow {
  id: string;
  title: string;
  slug: string;
  opportunity_type: string;
  location: string;
  summary: string;
}

const TRACKS = [
  { icon: Code2, title: "Software Engineering", description: "Build web platforms, APIs, and internal systems with production engineering practices.", color: "text-of-blue", border: "border-of-blue/20" },
  { icon: Lightbulb, title: "AI & Data", description: "Work on practical AI workflows, data pipelines, and intelligent product features.", color: "text-of-green", border: "border-of-green/20" },
  { icon: ShieldCheck, title: "IT & Cybersecurity", description: "Learn infrastructure, networking, and security-by-design operations in real environments.", color: "text-of-gold", border: "border-of-gold/25" },
  { icon: BookOpen, title: "Design & Product", description: "Contribute to UI/UX, product research, and clear digital experiences for real users.", color: "text-of-navy", border: "border-of-navy/15" },
] as const;

const BENEFITS = [
  "Mentorship from practicing engineers and specialists",
  "Real project work with clear deliverables",
  "Professional workflows: planning, reviews, documentation, and delivery",
  "Career growth pathway into graduate and specialist roles",
];

const STEPS = [
  { number: "01", title: "Apply", detail: "Submit your profile, area of interest, and what you want to learn." },
  { number: "02", title: "Review", detail: "We review your application and match you to a suitable track." },
  { number: "03", title: "Interview", detail: "A short conversation to understand your goals and readiness." },
  { number: "04", title: "Onboard & Build", detail: "Join a team, get mentorship, and contribute to real work." },
];

export default async function InternshipsPage() {
  const supabase = createSupabasePublicClient();
  let openings: CareerRow[] = [];

  if (supabase) {
    const { data } = await supabase
      .from("careers")
      .select("id, title, slug, opportunity_type, location, summary")
      .eq("published", true)
      .eq("is_open", true)
      .ilike("opportunity_type", "%intern%")
      .order("created_at", { ascending: false });
    if (Array.isArray(data)) openings = data as CareerRow[];
  }

  return (
    <>
      <PageHero
        backgroundVideo={PAGE_HERO_VIDEOS.internships.mp4Url}
        eyebrow="Internships"
        title="Learn by building real technology."
        description="Practical internships at Open Field Technologies for students and early-career talent ready to work on real systems, real teams, and real impact."
        backgroundImage={VERIFIED_MEDIA.engineeringCollaboration}
        breadcrumbs={[{ label: "Internships" }]}
        accentColor="green"
      />

      <section className="bg-white py-16 lg:py-20">
        <Container className="space-y-10">
          <OpenFieldSectionHeading
            number={1}
            title="Internship Tracks"
            subtitle="Choose a practical path aligned with your skills and career goals."
            description="Our internships are structured around Open Field's core divisions, giving you hands-on experience in professional technology delivery."
          />
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
            {TRACKS.map(({ icon: Icon, title, description, color, border }) => (
              <article key={title} className={`border ${border} bg-of-light p-6`}>
                <Icon className={`h-6 w-6 ${color}`} aria-hidden="true" />
                <h3 className="mt-4 font-display text-lg font-bold text-of-navy">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-of-navy/75">{description}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-of-light py-16 lg:py-20">
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5 space-y-5">
              <OpenFieldSectionHeading
                number={2}
                title="What You Gain"
                subtitle="Experience that prepares you for the workplace."
              />
              <p className="text-sm leading-relaxed text-of-navy/75">
                Open Field internships are built for learning through contribution. You work with clear guidance, professional standards, and meaningful feedback.
              </p>
              <ActionLink href="/contact?category=general&service=technology-education" variant="primary" size="sm">
                Apply for an Internship
                <ArrowRight className="ml-1.5 h-4 w-4" aria-hidden="true" />
              </ActionLink>
            </div>
            <div className="lg:col-span-7 border border-of-navy/10 bg-white p-6 sm:p-8">
              <ul className="space-y-4">
                {BENEFITS.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-of-navy/80">
                    <span className="mt-1.5 h-2 w-2 shrink-0 rotate-45 bg-of-green" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8 grid grid-cols-1 gap-4 border-t border-of-navy/10 pt-6 sm:grid-cols-3">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-of-navy/45">Format</p>
                  <p className="mt-1 text-sm font-semibold text-of-navy">Hands-on, mentor-led</p>
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-of-navy/45">Focus</p>
                  <p className="mt-1 text-sm font-semibold text-of-navy">Real projects & skills</p>
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-of-navy/45">Location</p>
                  <p className="mt-1 text-sm font-semibold text-of-navy">Rwanda / hybrid by role</p>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-white py-16 lg:py-20">
        <Container className="space-y-10">
          <OpenFieldSectionHeading
            number={3}
            title="How It Works"
            subtitle="A simple, transparent application process."
            align="center"
          />
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
            {STEPS.map((step) => (
              <div key={step.number} className="border border-of-navy/10 bg-of-light p-6">
                <p className="font-mono text-xs font-semibold tracking-[0.14em] text-of-blue">{step.number}</p>
                <h3 className="mt-3 font-display text-lg font-bold text-of-navy">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-of-navy/75">{step.detail}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-of-navy py-16 lg:py-20 text-white">
        <Container className="space-y-10">
          <div className="max-w-3xl">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-of-gold">Open Internship Opportunities</p>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight sm:text-4xl">Ready to start your journey?</h2>
            <p className="mt-4 text-base leading-relaxed text-white/80">
              Apply for an open internship below, or send a general internship application and we will contact you when a matching track is available.
            </p>
          </div>

          {openings.length > 0 ? (
            <div className="space-y-4">
              {openings.map((job) => (
                <article key={job.id} className="flex flex-col justify-between gap-4 border border-white/12 bg-white/5 p-6 sm:flex-row sm:items-center">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="border border-of-green/30 bg-of-green/10 px-2.5 py-1 font-mono text-[11px] font-semibold uppercase text-of-green">{job.opportunity_type.replace(/_/g, " ")}</span>
                      <span className="text-xs text-white/60">{job.location}</span>
                    </div>
                    <h3 className="mt-2 font-display text-xl font-bold text-white">{job.title}</h3>
                    <p className="mt-1 text-sm text-white/75">{job.summary}</p>
                  </div>
                  <Link href="/careers#career-application-form" className="inline-flex h-9 items-center gap-1.5 bg-of-blue px-4 text-xs font-semibold text-white hover:bg-of-blue/90 shrink-0">
                    Apply Now
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </article>
              ))}
            </div>
          ) : (
            <div className="border border-white/12 bg-white/5 p-8 sm:p-10">
              <div className="flex items-start gap-4">
                <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center border border-of-gold/30 bg-of-gold/10">
                  <GraduationCap className="h-6 w-6 text-of-gold" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-display text-xl font-bold text-white">No internship openings published right now</h3>
                  <p className="mt-2 max-w-2xl text-sm leading-relaxed text-white/75">
                    We still welcome internship applications. Send your interest and we will reach out when a suitable track opens.
                  </p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <ActionLink href="/contact?category=general&service=technology-education" variant="primary" size="sm">Submit Internship Interest</ActionLink>
                    <ActionLink href="/careers" variant="outline-light" size="sm">View All Careers</ActionLink>
                  </div>
                </div>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 gap-4 border-t border-white/10 pt-8 sm:grid-cols-3">
            <div className="flex items-center gap-3 text-sm text-white/80"><Users className="h-4 w-4 text-of-gold" aria-hidden="true" /><span>Mentored by practitioners</span></div>
            <div className="flex items-center gap-3 text-sm text-white/80"><BriefcaseBusiness className="h-4 w-4 text-of-gold" aria-hidden="true" /><span>Real project exposure</span></div>
            <div className="flex items-center gap-3 text-sm text-white/80"><GraduationCap className="h-4 w-4 text-of-gold" aria-hidden="true" /><span>Growth-focused learning</span></div>
          </div>
        </Container>
      </section>
    </>
  );
}
