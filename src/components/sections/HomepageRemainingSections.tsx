import {
  ArrowRight,
  Building2,
  Cpu,
  FolderGit2,
  Layers,
  Sparkles,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { ParallaxLayer } from "@/components/motion/ParallaxLayer";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { ActionLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import {
  INDUSTRIES_SERVED,
  WHY_OPEN_FIELD_PILLARS,
} from "@/data/company";
import { DIVISION_MEDIA, INDUSTRY_MEDIA, VERIFIED_MEDIA } from "@/data/media";
import { createSupabasePublicClient } from "@/lib/supabase/public";
import { getAccentClasses } from "@/lib/utils";
import type { ProductStatus, ProjectStatus } from "@/types/domain";

export function CompanyIntroSection() {
  return (
    <section className="bg-white py-20 lg:py-26">
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6 space-y-6">
            <SectionHeader
              number={1}
              title="Who We Are"
              subtitle="Engineering the digital backbone for ambitious institutions."
            />
            <p className="text-base leading-relaxed text-of-navy/75 sm:text-lg">
              Headquartered in Rwanda with an international outlook,{" "}
              <strong className="font-semibold text-of-navy">
                Open Field Technologies
              </strong>{" "}
              builds intelligent software, AI systems, resilient infrastructure,
              and emerging-technology products for businesses, public
              institutions, educational organizations, startups, and NGOs.
            </p>
            <p className="text-base leading-relaxed text-of-navy/75">
              We unite disciplined systems engineering with forward-looking R&amp;D
              so ideas move deliberately from concept to secure, scalable
              production.
            </p>
            <div className="pt-2">
              <ActionLink href="/about" variant="secondary">
                About Open Field Technologies
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ActionLink>
            </div>
          </div>

          <div className="lg:col-span-6">
            <ParallaxLayer offset={20}>
              <div className="overflow-hidden rounded-2xl border border-of-navy/12 bg-of-light shadow-lg shadow-of-navy/5">
                <div className="relative h-56 w-full sm:h-64">
                  <Image
                    src={VERIFIED_MEDIA.corporateArchitecture.url}
                    alt={VERIFIED_MEDIA.corporateArchitecture.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 600px"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-of-navy/35" />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_35%,rgba(11,31,68,0.88)_100%)]" />
                  <div className="absolute bottom-4 left-6 right-6 flex items-end justify-between gap-4 text-white">
                    <span className="font-mono text-xs uppercase tracking-[0.14em] text-of-gold">
                      Rwanda / International Reach
                    </span>
                    <span className="inline-flex items-center gap-2 border border-white/25 bg-of-navy/85 px-2.5 py-1 font-mono text-[10px] font-semibold text-white">
                      <span className="h-1.5 w-1.5 rotate-45 bg-of-green" aria-hidden="true" />
                      6 Divisions
                    </span>
                  </div>
                </div>

                <div className="p-7 sm:p-8">
                  <dl className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div className="border-b border-of-navy/10 pb-4 sm:border-b-0 sm:border-r sm:pb-0 sm:pr-5">
                      <dt className="text-xs font-medium uppercase tracking-wider text-of-navy/60">
                        Core Philosophy
                      </dt>
                      <dd className="mt-1 font-display text-base font-bold text-of-navy">
                        Ideas into innovation. Innovation into impact.
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs font-medium uppercase tracking-wider text-of-navy/60">
                        Organizations Served
                      </dt>
                      <dd className="mt-1 text-sm leading-relaxed text-of-navy/75">
                        Enterprises, government institutions, universities,
                        startups, NGOs &amp; global partners.
                      </dd>
                    </div>
                  </dl>
                </div>
              </div>
            </ParallaxLayer>
          </div>
        </div>
      </Container>
    </section>
  );
}

export async function SolutionsPreviewSection() {
  const supabase = createSupabasePublicClient();
  let publishedProducts: Array<{
    id: string;
    name: string;
    slug: string;
    short_description: string;
    status: ProductStatus;
  }> = [];

  if (supabase) {
    const { data } = await supabase
      .from("products")
      .select("id, name, slug, short_description, status")
      .eq("published", true)
      .order("is_featured", { ascending: false })
      .order("created_at", { ascending: false })
      .limit(3);
    if (Array.isArray(data)) {
      publishedProducts = data;
    }
  }

  const lifecycleStatuses = [
    {
      label: "Concept",
      description: "Early architecture & technical validation",
      tone: "border-of-navy/25 bg-of-light text-of-navy",
      bar: "bg-of-navy",
    },
    {
      label: "In Development",
      description: "Active engineering & pilot testing",
      tone: "border-of-blue/30 bg-of-blue/10 text-of-blue",
      bar: "bg-of-blue",
    },
    {
      label: "Available",
      description: "Production-ready for organizational deployment",
      tone: "border-of-green/30 bg-of-green/10 text-of-green",
      bar: "bg-of-green",
    },
    {
      label: "Discontinued",
      description: "Retired or superseded legacy releases",
      tone: "border-of-gold/45 bg-of-gold/20 text-of-navy",
      bar: "bg-of-gold",
    },
  ];

  return (
    <section className="bg-white py-20 lg:py-24">
      <Container>
        <SectionHeader
          number={3}
          title="Solutions & Products"
          subtitle="Proprietary digital platforms & product engineering."
          description="Our Solutions & Products catalogue is backed by a structured lifecycle registryâ€”distinguishing live products from active R&D initiatives."
          action={
            <ActionLink href="/solutions" variant="outline-dark">
              Explore Solutions Catalogue
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ActionLink>
          }
        />

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Visual Product Card */}
          <div className="lg:col-span-5 overflow-hidden border border-of-navy/10 bg-of-navy text-white">
            <div className="relative h-56 w-full">
              <Image
                src={VERIFIED_MEDIA.productWorkstation.url}
                alt={VERIFIED_MEDIA.productWorkstation.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 480px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(11,31,68,0.1)_0%,rgba(11,31,68,0.82)_100%)]" />
            </div>
            <div className="p-7">
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-of-gold">
                Lifecycle Registry
              </span>
              <h3 className="mt-2 font-display text-xl font-bold text-white">
                Built for Real Deployment, Never Inflated
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-of-light/80">
                Every proprietary Open Field product tracks its genuine stageâ€”from
                initial validation through live availability.
              </p>
            </div>
          </div>

          {/* Right Status Cards */}
          <div className="lg:col-span-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {lifecycleStatuses.map((status) => (
              <div key={status.label} className="flex flex-col justify-between border border-of-navy/10 bg-of-light p-6">
                <div>
                  <span className={`block h-1.5 w-1.5 rotate-45 ${status.bar}`} aria-hidden="true" />
                  <span className={`mt-4 inline-flex border px-2.5 py-1 font-mono text-[11px] font-semibold ${status.tone}`}>
                    {status.label}
                  </span>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-of-navy/75">{status.description}</p>
              </div>
            ))}
          </div>
        </div>

        {publishedProducts.length > 0 ? (
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {publishedProducts.map((product) => (
              <Link
                key={product.id}
                href={`/solutions/${product.slug}`}
                className="group border border-of-navy/10 bg-of-light p-6 transition-colors hover:border-of-blue/40 hover:bg-white"
              >
                <span className="font-mono text-[11px] font-semibold uppercase text-of-blue">
                  {product.status.replace("_", " ")}
                </span>
                <h3 className="mt-2 font-display text-lg font-bold text-of-navy group-hover:text-of-blue">
                  {product.name}
                </h3>
                <p className="mt-2 text-sm text-of-navy/75">
                  {product.short_description}
                </p>
              </Link>
            ))}
          </div>
        ) : (
          <div className="mt-8 flex flex-col items-center justify-between gap-6 border border-of-navy/12 bg-of-light p-7 sm:flex-row sm:p-8">
            <div className="flex items-start gap-4">
              <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center bg-of-navy text-white">
                <Layers className="h-5 w-5 text-of-gold" aria-hidden="true" />
              </span>
              <div>
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-of-blue">
                  Catalogue Registry / Verified Publication
                </p>
                <h3 className="mt-1 font-display text-lg font-bold text-of-navy">
                  Proprietary Solutions Ready for Release
                </h3>
                <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-of-navy/75">
                  Verified Open Field products publish here dynamically from our
                  Supabase catalogue with full specifications and live availability
                  status.
                </p>
              </div>
            </div>
            <ActionLink href="/contact?category=enterprise_solution" variant="secondary" size="sm">
              Request Solution Briefing
            </ActionLink>
          </div>
        )}
      </Container>
    </section>
  );
}

export function InnovationShowcaseSection() {
  const tracks = [
    {
      badge: "Active Capability",
      title: "Applied AI & Intelligent Agents",
      detail:
        "Domain-grounded assistants, workflow automation, and predictive decision tooling integrated directly into enterprise software.",
      media: DIVISION_MEDIA["artificial-intelligence"],
      accent: "bg-of-blue",
    },
    {
      badge: "Active Capability",
      title: "IoT & Connected Telemetry",
      detail:
        "Sensor networks, embedded-to-cloud pipelines, and real-time operational monitoring for smart environments.",
      media: DIVISION_MEDIA["research-innovation"],
      accent: "bg-of-green",
    },
    {
      badge: "Research Horizon",
      title: "Robotics & Industrial Automation",
      detail:
        "Ongoing prototyping and applied research bridging physical automation with resilient cloud control systems.",
      media: VERIFIED_MEDIA.digitalMatrix,
      accent: "bg-of-gold",
    },
  ];

  return (
    <section className="relative overflow-hidden bg-of-navy py-20 text-white lg:py-24">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <Image
          src={VERIFIED_MEDIA.innovationWave.url}
          alt=""
          fill
          sizes="100vw"
          className="object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-of-navy/88" />
      </div>

      <Container className="relative">
        <SectionHeader
          number={4}
          title="Innovation & Research"
          subtitle="Advancing applied R&D with clarity between practice and ambition."
          description="Our Research, Innovation & Emerging Technologies division explores robotics, IoT, smart systems, and AIâ€”clearly separating proven engineering practice from exploratory commercialization tracks."
          tone="dark"
          action={
            <ActionLink href="/innovation" variant="outline-light">
              Explore R&amp;D Lab
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ActionLink>
          }
        />

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {tracks.map((track, idx) => (
            <ScrollReveal key={track.title} delay={idx * 0.08}>
              <div className="group flex h-full flex-col overflow-hidden border border-white/15 bg-white/[0.04]">
                <div className="relative h-44 w-full overflow-hidden">
                  <Image
                    src={track.media.url}
                    alt={track.media.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 400px"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(11,31,68,0.12)_0%,rgba(11,31,68,0.82)_100%)]" />
                  <div className="absolute left-5 right-5 top-4 flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 border border-white/25 bg-of-navy/90 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-of-gold">
                      <Sparkles className="h-3 w-3" aria-hidden="true" />
                      {track.badge}
                    </span>
                    <Cpu className="h-5 w-5 text-white" aria-hidden="true" />
                  </div>
                  <span
                    className={`absolute inset-x-0 bottom-0 h-1 ${track.accent}`}
                    aria-hidden="true"
                  />
                </div>

                <div className="p-7">
                  <h3 className="font-display text-xl font-bold text-white">
                    {track.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-of-light/85">
                    {track.detail}
                  </p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function IndustriesSection() {
  return (
    <section className="bg-of-light py-20 lg:py-24">
      <Container>
        <SectionHeader
          number={5}
          title="Industries We Serve"
          subtitle="Engineered for diverse sectors across Rwanda and beyond."
          description="We adapt architecture, compliance, and user experience to the operational demands of nine core sectors."
          action={
            <ActionLink href="/industries" variant="outline-dark">
              View All Sectors
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ActionLink>
          }
        />

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {INDUSTRIES_SERVED.map((industry, idx) => {
            const accent = getAccentClasses(industry.accent);
            const media =
              INDUSTRY_MEDIA[industry.slug] ?? VERIFIED_MEDIA.corporateArchitecture;
            return (
              <ScrollReveal key={industry.slug} delay={idx * 0.03}>
                <article className="group flex h-full flex-col overflow-hidden border border-of-navy/10 bg-white transition-colors hover:border-of-blue/40">
                  <div className="relative h-36 w-full overflow-hidden bg-of-navy">
                    <Image
                      src={media.url}
                      alt={media.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 400px"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(11,31,68,0.1)_0%,rgba(11,31,68,0.82)_100%)]" />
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

                  <div className="p-6">
                    <h3 className="font-display text-lg font-bold text-of-navy">
                      {industry.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-of-navy/75">
                      {industry.summary}
                    </p>
                  </div>
                </article>
              </ScrollReveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

export function WhyOpenFieldSection() {
  return (
    <section className="bg-white py-20 lg:py-24">
      <Container>
        <SectionHeader
          number={6}
          title="Why Choose Open Field"
          subtitle="Principles that govern every system we ship."
          description="Instead of inflated vanity metrics, we focus on verifiable engineering discipline across seven core commitments."
        />

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {/* Featured Editorial Image Card */}
          <div className="relative min-h-[220px] overflow-hidden border border-of-navy/10 bg-of-navy text-white sm:col-span-2 lg:col-span-1">
            <Image
              src={VERIFIED_MEDIA.engineeringCollaboration.url}
              alt={VERIFIED_MEDIA.engineeringCollaboration.alt}
              fill
              sizes="(max-width: 1024px) 100vw, 320px"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(11,31,68,0.2)_0%,rgba(11,31,68,0.84)_100%)]" />
            <div className="relative flex h-full flex-col justify-end p-6">
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-of-gold">
                Engineering Culture
              </span>
              <p className="mt-1.5 font-display text-lg font-bold text-white">
                Built for long-term operational trust.
              </p>
            </div>
          </div>

          {WHY_OPEN_FIELD_PILLARS.map((pillar, idx) => {
            const accent = getAccentClasses(pillar.accent);
            return (
              <ScrollReveal key={pillar.title} delay={idx * 0.04}>
                <div className="h-full border border-of-navy/10 bg-of-light p-6">
                  <span
                    className={`inline-block h-2 w-2 rotate-45 ${accent.dot}`}
                    aria-hidden="true"
                  />
                  <h3 className="mt-4 font-display text-lg font-bold text-of-navy">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-of-navy/75">
                    {pillar.summary}
                  </p>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

export async function InsightsPreviewSection() {
  const supabase = createSupabasePublicClient();
  let posts: Array<{ id: string; title: string; slug: string; excerpt: string; category: string }> = [];

  if (supabase) {
    const { data } = await supabase
      .from("insights")
      .select("id, title, slug, excerpt, category")
      .eq("published", true)
      .order("published_at", { ascending: false })
      .limit(3);
    if (Array.isArray(data)) posts = data;
  }

  return (
    <section className="bg-of-light py-20 lg:py-24">
      <Container>
        <SectionHeader
          number={9}
          title="Insights"
          subtitle="Practical thinking on technology, AI, and digital delivery."
          description="Notes, guides, and perspectives from Open Field Technologies on building secure, useful systems."
          action={
            <ActionLink href="/insights" variant="outline-dark">
              View All Insights
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ActionLink>
          }
        />

        {posts.length > 0 ? (
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {posts.map((post) => (
              <Link key={post.id} href={`/insights/${post.slug}`} className="group border border-of-navy/10 bg-white p-6 transition-colors hover:border-of-blue/40">
                <span className="font-mono text-[11px] font-semibold uppercase text-of-blue">{post.category.replace(/_/g, " ")}</span>
                <h3 className="mt-2 font-display text-lg font-bold text-of-navy group-hover:text-of-blue">{post.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-of-navy/75">{post.excerpt}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-of-blue">Read insight <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" /></span>
              </Link>
            ))}
          </div>
        ) : (
          <div className="mt-10 flex flex-col items-start justify-between gap-6 border border-of-navy/12 bg-white p-8 sm:flex-row sm:items-center sm:p-9">
            <div>
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-of-green">Knowledge &amp; Perspectives</p>
              <h3 className="mt-1 font-display text-xl font-bold text-of-navy">Insights coming soon</h3>
              <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-of-navy/75">We publish practical articles on engineering, AI, security, and digital transformation. Explore our services in the meantime.</p>
            </div>
            <ActionLink href="/insights" variant="secondary" size="sm">Go to Insights <ArrowRight className="ml-1 h-4 w-4" aria-hidden="true" /></ActionLink>
          </div>
        )}
      </Container>
    </section>
  );
}

export async function FeaturedProjectsSection() {
  const supabase = createSupabasePublicClient();
  let featuredProjects: Array<{
    id: string;
    title: string;
    slug: string;
    summary: string;
    status: ProjectStatus;
  }> = [];

  if (supabase) {
    const { data } = await supabase
      .from("projects")
      .select("id, title, slug, summary, status")
      .eq("published", true)
      .order("is_featured", { ascending: false })
      .order("created_at", { ascending: false })
      .limit(3);
    if (Array.isArray(data)) {
      featuredProjects = data;
    }
  }

  return (
    <section className="bg-white py-20 lg:py-24">
      <Container>
        <SectionHeader
          number={8}
          title="Our Projects"
          subtitle="Verified engineering portfolio."
          description="Only verified, approved engagements and documented outcomes are published here."
          action={
            <ActionLink href="/projects" variant="outline-dark">
              Open Portfolio Catalogue
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ActionLink>
          }
        />

        {featuredProjects.length > 0 ? (
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {featuredProjects.map((project) => (
              <Link
                key={project.id}
                href={`/projects/${project.slug}`}
                className="group border border-of-navy/10 bg-of-light p-6 transition-colors hover:border-of-blue/40 hover:bg-white"
              >
                <span className="font-mono text-[11px] font-semibold uppercase text-of-blue">
                  {project.status.replace("_", " ")}
                </span>
                <h3 className="mt-2 font-display text-lg font-bold text-of-navy group-hover:text-of-blue">
                  {project.title}
                </h3>
                <p className="mt-2 text-sm text-of-navy/75">{project.summary}</p>
              </Link>
            ))}
          </div>
        ) : (
          <div className="mt-10 flex flex-col items-start justify-between gap-6 border border-of-navy/12 bg-of-light p-8 sm:flex-row sm:items-center sm:p-9">
            <div className="flex items-start gap-4">
              <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center bg-of-navy text-white">
                <FolderGit2 className="h-5 w-5 text-of-blue" aria-hidden="true" />
              </span>
              <div>
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-of-green">
                  Portfolio Governance Â· Zero Fabrication
                </p>
                <h3 className="mt-1 font-display text-xl font-bold text-of-navy">
                  Verified Portfolio Items Pending Publication
                </h3>
                <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-of-navy/75">
                  Open Field Technologies publishes only verified, client-approved
                  case studies. Approved engagements will appear here with
                  architecture summaries and division filters.
                </p>
              </div>
            </div>
            <Link
              href="/contact?category=project"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-of-blue px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-of-blue/90"
            >
              Discuss Your Project
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        )}
      </Container>
    </section>
  );
}
