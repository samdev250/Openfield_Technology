"use client";

import {
  ArrowUpRight,
  Bot,
  Code2,
  Cpu,
  Globe2,
  GraduationCap,
  Shield,
} from "lucide-react";
import { motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { SvgMorphVisual } from "@/components/motion/SvgMorphVisual";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { BUSINESS_DIVISIONS } from "@/data/divisions";
import { DIVISION_MEDIA } from "@/data/media";
import { usePrefersReducedMotion } from "@/hooks/useReducedMotion";
import type { DivisionSlug } from "@/types/domain";

const DIVISION_ICONS: Record<DivisionSlug, typeof Code2> = {
  "software-engineering": Code2,
  "artificial-intelligence": Bot,
  "digital-solutions": Globe2,
  "it-infrastructure": Shield,
  "research-innovation": Cpu,
  "technology-education": GraduationCap,
};

export function DivisionsShowcase() {
  const [hoveredIdx, setHoveredIdx] = useState(0);
  const prefersReducedMotion = usePrefersReducedMotion();

  return (
    <section className="bg-of-light py-20 lg:py-28">
      <Container>
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader
            number={2}
            title="Six Business Divisions"
            subtitle="Integrated engineering & digital capabilities."
            description="Open Field Technologies is organized around six specialized divisions that operate independently or together to deliver complete systems."
          />

          <div className="hidden lg:flex items-center gap-4 rounded-2xl border border-of-navy/10 bg-white px-5 py-3 shadow-sm">
            <SvgMorphVisual
              activeIndex={hoveredIdx}
              size={64}
              className="text-of-navy shrink-0"
            />
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-of-navy/60">
                Inspecting Division {BUSINESS_DIVISIONS[hoveredIdx].number}
              </p>
              <p className="text-sm font-semibold text-of-navy">
                {BUSINESS_DIVISIONS[hoveredIdx].shortTitle}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {BUSINESS_DIVISIONS.map((division, idx) => {
            const Icon = DIVISION_ICONS[division.slug];
            const media = DIVISION_MEDIA[division.slug];
            return (
              <ScrollReveal key={division.slug} delay={idx * 0.05}>
                <motion.article
                  onMouseEnter={() => setHoveredIdx(idx)}
                  onFocus={() => setHoveredIdx(idx)}
                  whileHover={prefersReducedMotion ? undefined : { y: -5 }}
                  transition={{ duration: 0.24 }}
                  className="group relative flex h-full flex-col justify-between overflow-hidden border border-of-navy/10 bg-white transition-colors hover:border-of-blue/40"
                >
                  <div>
                    {/* Visual Image Header with Smooth Hover Transformation */}
                    <div className="relative h-48 w-full overflow-hidden bg-of-navy">
                      <Image
                        src={media.url}
                        alt={media.alt}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 400px"
                        className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(11,31,68,0.08)_0%,rgba(11,31,68,0.8)_100%)]" />

                      <div className="absolute inset-x-5 top-4 flex items-center justify-between">
                        <span className="inline-flex h-10 w-10 items-center justify-center border border-white/25 bg-of-navy/90 text-white transition-colors group-hover:bg-of-blue">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <span className="inline-flex items-center gap-2 border border-white/25 bg-of-navy/90 px-3 py-1 font-mono text-[11px] font-semibold text-white">
                          <span className="h-1.5 w-1.5 rotate-45 bg-of-gold" aria-hidden="true" />
                          DIV {division.number}
                        </span>
                      </div>

                      <div
                        className="absolute inset-x-0 bottom-0 h-1"
                        style={{ backgroundColor: division.accentHex }}
                        aria-hidden="true"
                      />
                    </div>

                    <div className="p-6 sm:p-7">
                      <h3 className="font-display text-xl font-bold tracking-tight text-of-navy">
                        {division.title}
                      </h3>

                      <p className="mt-2.5 text-sm leading-relaxed text-of-navy/75">
                        {division.summary}
                      </p>

                      <ul className="mt-5 flex flex-wrap gap-1.5">
                        {division.capabilities.slice(0, 5).map((cap) => (
                          <li
                            key={cap}
                            className="rounded-md border border-of-navy/10 bg-of-light px-2.5 py-1 text-[11px] font-medium text-of-navy/85"
                          >
                            {cap}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mx-6 mb-6 pt-4 border-t border-of-navy/10 sm:mx-7 sm:mb-7">
                    <Link
                      href={`/services/${division.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-of-blue transition-colors group-hover:text-of-navy"
                    >
                      Explore division
                      <ArrowUpRight
                        className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </motion.article>
              </ScrollReveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
