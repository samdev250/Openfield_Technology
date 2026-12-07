"use client";

import { CheckCircle2 } from "lucide-react";
import { motion } from "motion/react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { WORKFLOW_STAGES } from "@/data/company";
import { DIVISION_MEDIA, VERIFIED_MEDIA } from "@/data/media";
import { usePrefersReducedMotion } from "@/hooks/useReducedMotion";
import { getGsapWithScrollTrigger } from "@/lib/motion/gsap";

const STAGE_MEDIA = [
  VERIFIED_MEDIA.corporateArchitecture,
  VERIFIED_MEDIA.productWorkstation,
  DIVISION_MEDIA["software-engineering"],
  VERIFIED_MEDIA.dataCenter,
  VERIFIED_MEDIA.engineeringCollaboration,
];

export function WorkflowInteractive() {
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReducedMotion = usePrefersReducedMotion();
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion || !progressRef.current) return;
    const { gsap } = getGsapWithScrollTrigger();
    const ctx = gsap.context(() => {
      gsap.fromTo(
        progressRef.current,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: progressRef.current,
            start: "top 85%",
            end: "bottom 55%",
            scrub: 0.6,
          },
        }
      );
    });
    return () => ctx.revert();
  }, [prefersReducedMotion]);

  const currentStage = WORKFLOW_STAGES[activeIndex];
  const currentMedia = STAGE_MEDIA[activeIndex] ?? VERIFIED_MEDIA.dataCenter;

  return (
    <section className="relative overflow-hidden bg-of-navy py-20 text-white lg:py-28">
      {/* Atmospheric data center & infrastructure backdrop */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <Image
          src={VERIFIED_MEDIA.dataCenter.url}
          alt=""
          fill
          sizes="100vw"
          className="object-cover opacity-15"
        />
        <div className="absolute inset-0 bg-of-navy/88" />
      </div>

      <Container className="relative">
        <SectionHeader
          number={7}
          title="How We Work"
          subtitle="Disciplined engineering from discovery through continuous evolution."
          description="Every engagement follows a clear, accountable lifecycle designed to protect quality, security, and long-term business value."
          tone="dark"
        />

        {/* Scroll-driven horizontal progress line */}
        <div className="mt-10 h-1 w-full overflow-hidden bg-white/15">
          <div
            ref={progressRef}
            className="h-full w-full origin-left bg-of-blue"
          />
        </div>

        {/* 5-Stage Selector */}
        <div
          className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5"
          role="tablist"
          aria-label="Open Field Engineering Workflow"
        >
          {WORKFLOW_STAGES.map((stage, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={stage.number}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveIndex(idx)}
                className={`relative border p-4 text-left transition-colors ${
                  active
                    ? "border-of-blue bg-white/15 text-white"
                    : "border-white/15 bg-white/[0.06] text-of-light/85 hover:border-white/35 hover:bg-white/10"
                }`}
              >
                <span className="font-mono text-[11px] font-semibold text-of-gold">
                  STAGE {stage.number}
                </span>
                <p className="mt-1.5 font-display text-base font-bold tracking-tight">
                  {stage.title}
                </p>
                <p className="mt-1 text-xs text-of-light/70">{stage.subtitle}</p>
                {active ? (
                  <motion.span
                    layoutId="workflow-active-bar"
                    className="absolute inset-x-4 bottom-0 h-0.5 bg-of-gold"
                  />
                ) : null}
              </button>
            );
          })}
        </div>

        {/* Active Stage Detail Card with Visual */}
        <motion.div
          key={currentStage.number}
          initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="mt-6 grid grid-cols-1 items-stretch gap-8 overflow-hidden border border-white/20 bg-white/[0.05] p-7 lg:grid-cols-12 lg:p-9"
        >
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.14em] text-of-gold">
                Phase {currentStage.number} Â· {currentStage.subtitle}
              </span>
              <h3 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
                {currentStage.title}
              </h3>
              <p className="mt-3 text-base leading-relaxed text-of-light/85">
                {currentStage.description}
              </p>
            </div>

            <div className="mt-6 pt-5 border-t border-white/15">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-of-light/70">
                Key Outputs
              </p>
              <ul className="mt-3 space-y-2.5">
                {currentStage.deliverables.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-white"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-of-green"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="relative h-64 w-full overflow-hidden border border-white/20 sm:h-80 lg:h-full lg:min-h-[280px]">
              <Image
                src={currentMedia.url}
                alt={currentMedia.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 640px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_35%,rgba(11,31,68,0.85)_100%)]" />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs text-white">
                <span className="border border-white/15 bg-of-navy/90 px-3 py-1.5 font-mono uppercase tracking-wider">
                  {currentStage.number} Â· {currentStage.title}
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
