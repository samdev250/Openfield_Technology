"use client";

import {
  ArrowRight,
  ArrowUpRight,
  Compass,
  Cpu,
  Layers,
  ShieldCheck,
} from "lucide-react";
import { motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { HeroBackgroundVideo } from "@/components/hero/HeroBackgroundVideo";
import { CinematicTextReveal } from "@/components/motion/CinematicTextReveal";
import { MagneticWrapper } from "@/components/motion/MagneticButton";
import { SvgMorphVisual } from "@/components/motion/SvgMorphVisual";
import { getButtonClasses } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { BUSINESS_DIVISIONS } from "@/data/divisions";
import { DIVISION_MEDIA } from "@/data/media";
import { usePrefersReducedMotion } from "@/hooks/useReducedMotion";
import { BRAND_CONFIG } from "@/lib/brand";

export function HeroSection() {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [activeState, setActiveState] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion || isPaused) return;
    const interval = window.setInterval(() => {
      setActiveState((prev) => (prev + 1) % BUSINESS_DIVISIONS.length);
    }, 3400);
    return () => window.clearInterval(interval);
  }, [prefersReducedMotion, isPaused]);

  const activeDivision = BUSINESS_DIVISIONS[activeState];
  const activeMedia = DIVISION_MEDIA[activeDivision.slug];
  const activeDotColor =
    activeDivision.accent === "navy" ? "#FFFFFF" : activeDivision.accentHex;

  return (
    <section className="relative overflow-hidden bg-of-navy text-white">
      <HeroBackgroundVideo />

      <Container size="wide" className="relative py-16 sm:py-22 lg:py-26">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Core Identity & Immediate Typography */}
          <div className="lg:col-span-7 space-y-6">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="inline-flex items-center gap-3 border-l-2 border-of-gold pl-4"
            >
              <span className="h-2 w-2 rotate-45 bg-of-green" aria-hidden="true" />
              <span className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-of-light/90">
                {BRAND_CONFIG.companyName} / {BRAND_CONFIG.headquarters}
              </span>
            </motion.div>

            <CinematicTextReveal
              as="h1"
              text="TECHNOLOGY WITHOUT BOUNDARIES."
              className="font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[3.75rem] lg:leading-[1.06]"
            />

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="font-display text-xl font-semibold tracking-tight text-of-gold sm:text-2xl"
            >
              {BRAND_CONFIG.philosophy}
            </motion.p>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="max-w-2xl text-base leading-relaxed text-of-light/90 sm:text-lg"
            >
              We engineer intelligent technologies, develop powerful digital
              solutions and transform ambitious ideas into meaningful
              innovations.
            </motion.p>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="grid grid-cols-2 items-center gap-2 pt-2 sm:flex sm:flex-nowrap sm:gap-4"
            >
              <MagneticWrapper className="block w-full sm:inline-block sm:w-auto">
                <Link
                  href="/services"
                  className={getButtonClasses({
                    variant: "primary",
                    size: "lg",
                    className:
                      "min-h-10 w-full justify-center whitespace-nowrap px-2 text-[11px] sm:min-h-12 sm:w-auto sm:px-6 sm:text-sm",
                  })}
                >
                  Our Capabilities
                  <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
                </Link>
              </MagneticWrapper>

              <Link
                href="/contact?category=project"
                className={getButtonClasses({
                  variant: "outline-light",
                  size: "lg",
                  className:
                    "min-h-10 w-full justify-center whitespace-nowrap px-2 text-[11px] sm:min-h-12 sm:w-auto sm:px-6 sm:text-sm",
                })}
              >
                Start a Project
              </Link>
            </motion.div>

            <div className="grid grid-cols-2 gap-x-6 gap-y-3 border-t border-white/15 pt-6 sm:grid-cols-4">
              {[
                { icon: Layers, label: "6 Engineering Divisions", color: "text-of-blue" },
                { icon: Cpu, label: "AI & Smart Systems", color: "text-of-green" },
                { icon: ShieldCheck, label: "Security by Design", color: "text-of-gold" },
                { icon: Compass, label: "Rwanda to Global", color: "text-of-blue" },
              ].map(({ icon: Icon, label, color }) => (
                <div key={label} className="flex items-start gap-2.5 text-xs leading-relaxed text-of-light/90">
                  <Icon className={`mt-0.5 h-4 w-4 shrink-0 ${color}`} aria-hidden="true" />
                  <span>{label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Division Index */}
          <div className="lg:col-span-5">
            <div
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
              className="relative overflow-hidden border border-white/15 bg-of-navy/92"
            >
              <div className="grid h-1 w-full grid-cols-4" aria-hidden="true">
                <span className="bg-of-navy" />
                <span className="bg-of-blue" />
                <span className="bg-of-green" />
                <span className="bg-of-gold" />
              </div>

              <div className="relative h-44 w-full overflow-hidden border-b border-white/15">
                <Image
                  src={activeMedia.url}
                  alt={activeMedia.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 480px"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-of-navy/45" />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(11,31,68,0.18)_0%,rgba(11,31,68,0.82)_100%)]" />

                <div className="absolute inset-x-5 top-4 flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 border border-white/20 bg-of-navy/90 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-of-light">
                    <span className="h-1.5 w-1.5 rotate-45 bg-of-gold" aria-hidden="true" />
                    Division Index
                  </span>
                  <span className="inline-flex items-center gap-2 border border-white/20 bg-of-navy/90 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-white">
                    <span className="h-1.5 w-1.5 rotate-45" style={{ backgroundColor: activeDotColor }} aria-hidden="true" />
                    {activeDivision.number} / 06
                  </span>
                </div>

                <div className="absolute inset-x-5 bottom-4 flex items-end justify-between gap-4">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-of-light/75">Division {activeDivision.number}</p>
                    <p className="mt-1 font-display text-xl font-bold tracking-tight text-white">{activeDivision.shortTitle}</p>
                  </div>
                  <Link
                    href={`/services/${activeDivision.slug}`}
                    className="inline-flex items-center gap-1 border border-white/25 bg-of-navy/70 px-3 py-2 text-[11px] font-semibold text-white transition-colors hover:border-of-blue hover:bg-of-blue"
                  >
                    Explore
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>

              <div className="space-y-4 p-5 sm:p-6">
                <div className="relative flex items-center justify-center border border-white/10 bg-white/[0.03] py-4 text-white">
                  <span className="absolute left-3.5 top-3 font-mono text-[10px] uppercase tracking-wider text-of-light/50">DIV-{activeDivision.number}</span>
                  <span className="absolute right-3.5 top-3 h-2 w-2 rotate-45" style={{ backgroundColor: activeDotColor }} aria-hidden="true" />
                  <SvgMorphVisual activeIndex={activeState} size={152} />
                </div>

                <div className="space-y-3">
                  <p className="text-sm font-semibold leading-snug text-white">{activeDivision.tagline}</p>
                  <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {activeDivision.capabilities.slice(0, 4).map((cap) => (
                      <li key={cap} className="flex items-start gap-2 border border-white/10 bg-white/[0.03] px-2.5 py-2 text-[11px] leading-relaxed text-of-light/90">
                        <span className="mt-1 h-1.5 w-1.5 shrink-0 rotate-45 bg-of-gold" aria-hidden="true" />
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="grid grid-cols-6 gap-1.5 border-t border-white/15 pt-3" role="tablist" aria-label="Inspect Open Field division">
                  {BUSINESS_DIVISIONS.map((division, idx) => {
                    const selected = idx === activeState;
                    const barColor = division.accent === "navy" ? "#FFFFFF" : division.accentHex;
                    return (
                      <button
                        key={division.slug}
                        type="button"
                        role="tab"
                        aria-selected={selected}
                        aria-label={division.title}
                        onClick={() => setActiveState(idx)}
                        className={`relative py-2 font-mono text-[11px] font-semibold transition-colors ${selected ? "bg-white/12 text-white" : "bg-white/[0.03] text-of-light/65 hover:bg-white/8 hover:text-white"}`}
                      >
                        {division.number}
                        {selected ? <motion.span layoutId="hero-morph-indicator" className="absolute inset-x-2 bottom-0.5 h-0.5" style={{ backgroundColor: barColor }} /> : null}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
