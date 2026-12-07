import {
  ArrowRight,
  Building2,
  Cpu,
  Globe2,
  GraduationCap,
  Handshake,
  Landmark,
} from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { OpenFieldSectionHeading } from "@/components/ui/OpenFieldSectionHeading";

const COLLABORATION_TRACKS = [
  {
    icon: Landmark,
    title: "Public Institutions",
    detail: "Digital systems, service delivery, and infrastructure programs.",
    accent: "text-of-navy",
    ring: "bg-of-navy/8 border-of-navy/15",
  },
  {
    icon: Building2,
    title: "Enterprise & Fintech",
    detail: "Operational platforms, integrations, and secure product delivery.",
    accent: "text-of-blue",
    ring: "bg-of-blue/10 border-of-blue/20",
  },
  {
    icon: GraduationCap,
    title: "Higher Education & TVET",
    detail: "Learning systems, labs, and practical technology upskilling.",
    accent: "text-of-green",
    ring: "bg-of-green/10 border-of-green/20",
  },
  {
    icon: Cpu,
    title: "Research & Innovation Labs",
    detail: "Applied R&D, prototyping, and emerging-technology validation.",
    accent: "text-of-gold",
    ring: "bg-of-gold/15 border-of-gold/30",
  },
  {
    icon: Globe2,
    title: "NGOs & Global Programs",
    detail: "Field-ready digital tools and accountable implementation support.",
    accent: "text-of-blue",
    ring: "bg-of-blue/10 border-of-blue/20",
  },
  {
    icon: Handshake,
    title: "Technology Alliances",
    detail: "Complementary partnerships for delivery at larger scope.",
    accent: "text-of-green",
    ring: "bg-of-green/10 border-of-green/20",
  },
] as const;

export function PartnersCollaboratorsSection() {
  const trackItems = [...COLLABORATION_TRACKS, ...COLLABORATION_TRACKS];

  return (
    <section aria-labelledby="partners-collaborators-heading" className="bg-of-light py-14 lg:py-18">
      <Container>
        <div className="overflow-hidden border border-of-navy/10 bg-white">
          <div className="px-6 pb-8 pt-10 sm:px-10">
            <OpenFieldSectionHeading
              id="partners-collaborators-heading"
              number={9}
              title="Partners & Collaborators"
              subtitle="Collaboration built around real delivery needs."
              description="We work with institutions advancing software engineering, applied AI, digital transformation, and technology skills in Rwanda and beyond."
              align="center"
            />
          </div>

          <div className="group relative overflow-hidden border-y border-of-navy/10 bg-white">
            <div className="flex w-max animate-of-marquee motion-reduce:animate-none">
              {trackItems.map((item, idx) => {
                const Icon = item.icon;
                const isDuplicate = idx >= COLLABORATION_TRACKS.length;
                return (
                  <div
                    key={`${item.title}-${idx}`}
                    aria-hidden={isDuplicate}
                    className="flex w-[240px] shrink-0 flex-col items-center justify-center border-r border-of-navy/10 px-6 py-8 text-center sm:w-[280px]"
                  >
                    <span className={`inline-flex h-12 w-12 items-center justify-center border ${item.ring}`}>
                      <Icon className={`h-6 w-6 ${item.accent}`} aria-hidden="true" />
                    </span>
                    <p className="mt-4 font-display text-sm font-bold text-of-navy">{item.title}</p>
                    <p className="mt-2 text-xs leading-relaxed text-of-navy/65">{item.detail}</p>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="flex flex-col items-start justify-between gap-3 bg-of-light/65 px-6 py-4 sm:flex-row sm:items-center sm:px-8">
            <p className="text-xs text-of-navy/75 sm:text-sm">Interested in training, technology delivery, or a strategic collaboration?</p>
            <Link href="/contact?category=partnership" className="inline-flex items-center gap-1.5 whitespace-nowrap text-xs font-semibold text-of-blue transition-colors hover:text-of-navy sm:text-sm">
              Start a partnership conversation
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
