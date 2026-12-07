import { ArrowRight, Bot, Cpu, FlaskConical, Radio, ShieldCheck, Sparkles } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { InnovationVisualPanel } from "@/components/three/InnovationVisualPanel";
import { ActionLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { VERIFIED_MEDIA } from "@/data/media";
import { PAGE_HERO_VIDEOS } from "@/data/media";
import { buildPageMetadata } from "@/lib/seo/metadata";

export const metadata = buildPageMetadata({
  title: "Innovation & Research",
  description:
    "Explore Open Field Technologies' R&D capabilities across applied AI, robotics, IoT, smart systems, industrial automation, and product commercialization.",
  path: "/innovation",
});

export default function InnovationPage() {
  const activeTracks = [
    {
      icon: Bot,
      title: "Applied AI & Intelligent Agents",
      status: "Active Engineering Capability",
      description:
        "Design and integration of domain-grounded AI assistants, automated triage workflows, predictive analytics, and human-in-the-loop evaluation systems.",
    },
    {
      icon: Radio,
      title: "Internet of Things & Connected Telemetry",
      status: "Active Engineering Capability",
      description:
        "Embedded sensor instrumentation, low-bandwidth edge-to-cloud ingestion, and live telemetry dashboards for operational visibility.",
    },
    {
      icon: ShieldCheck,
      title: "Resilient Cloud & Edge Architectures",
      status: "Active Engineering Capability",
      description:
        "Fault-tolerant distributed patterns combining local edge processing with secure cloud synchronization.",
    },
  ];

  const horizonTracks = [
    {
      icon: Cpu,
      title: "Robotics & Autonomous Prototyping",
      status: "R&D & Commercialization Horizon",
      description:
        "Exploratory mechatronics, control software, and simulation work aimed at practical agricultural, educational, and industrial robotics.",
    },
    {
      icon: FlaskConical,
      title: "Smart Environments & Industrial Automation",
      status: "R&D & Commercialization Horizon",
      description:
        "Prototyping closed-loop automation, smart energy/resource monitoring, and hardware-software commercialization pathways.",
    },
  ];

  return (
    <>
      <PageHero
        backgroundVideo={PAGE_HERO_VIDEOS.innovation.mp4Url}
        eyebrow="Innovation & Research"
        title="Applied R&D that bridges laboratory prototypes and production impact."
        description="Led by our Research, Innovation & Emerging Technologies division alongside our AI & Automation engineers, we distinguish proven delivery capabilities from long-horizon R&D ambitions."
        backgroundImage={VERIFIED_MEDIA.innovationWave}
        breadcrumbs={[{ label: "Innovation" }]}
        accentColor="green"
        actions={
          <ActionLink href="/contact?category=partnership" variant="primary">
            Collaborate on R&amp;D
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </ActionLink>
        }
      />

      {/* Interactive Geometry + Philosophy */}
      <section className="bg-white py-20">
        <Container>
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-5">
              <SectionHeader
                number={1}
                title="R&D Methodology"
                subtitle="Disciplined experimentation without hype."
              />
              <p className="text-base leading-relaxed text-of-navy/75">
                Emerging technologies succeed when hardware, embedded firmware,
                AI models, and cloud infrastructure are engineered together. We
                validate hypotheses early through rapid prototypes before
                committing to full commercialization.
              </p>
              <div className="grid grid-cols-1 gap-4 pt-2 sm:grid-cols-2">
                <div className="border border-of-navy/10 bg-of-light p-4">
                  <p className="font-mono text-xs font-semibold text-of-green">
                    PROVEN PRACTICE
                  </p>
                  <p className="mt-1.5 text-sm text-of-navy/85">
                    Production web/mobile platforms, AI integrations, secure
                    APIs, and telemetry pipelines ready for deployment today.
                  </p>
                </div>
                <div className="border border-of-navy/10 bg-of-light p-4">
                  <p className="font-mono text-xs font-semibold text-of-gold">
                    FUTURE HORIZONS
                  </p>
                  <p className="mt-1.5 text-sm text-of-navy/85">
                    Ongoing R&amp;D investments in robotics, smart hardware
                    systems, and proprietary product commercialization.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 flex justify-center">
              <InnovationVisualPanel />
            </div>
          </div>
        </Container>
      </section>

      {/* Active Capabilities vs Horizon */}
      <section className="bg-of-light py-20">
        <Container className="space-y-14">
          <div>
            <SectionHeader
              number={2}
              title="Active R&D Capabilities"
              subtitle="Ready for institutional & enterprise collaboration"
            />
            <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
              {activeTracks.map(({ icon: Icon, title, status, description }) => (
                <div
                  key={title}
                  className="border border-of-navy/10 bg-white p-7"
                >
                  <div className="flex items-center justify-between">
                    <Icon className="h-6 w-6 text-of-blue" aria-hidden="true" />
                    <span className="border border-of-green/30 bg-of-green/10 px-2.5 py-1 font-mono text-[10px] font-semibold text-of-green">
                      {status}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-xl font-bold text-of-navy">
                    {title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-of-navy/75">
                    {description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <SectionHeader
              number={3}
              title="Exploratory Horizons"
              subtitle="Long-term prototyping & commercialization"
            />
            <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
              {horizonTracks.map(({ icon: Icon, title, status, description }) => (
                <div
                  key={title}
                  className="border border-of-navy/10 bg-white p-7"
                >
                  <div className="flex items-center justify-between">
                    <Icon className="h-6 w-6 text-of-gold" aria-hidden="true" />
                    <span className="inline-flex items-center gap-1 border border-of-gold/40 bg-of-gold/15 px-2.5 py-1 font-mono text-[10px] font-semibold text-of-navy">
                      <Sparkles className="h-3 w-3" aria-hidden="true" />
                      {status}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-xl font-bold text-of-navy">
                    {title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-of-navy/75">
                    {description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
