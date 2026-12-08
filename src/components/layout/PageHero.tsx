"use client";

import { ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { VERIFIED_MEDIA, type VerifiedImageAsset } from "@/data/media";
import { usePrefersReducedMotion } from "@/hooks/useReducedMotion";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface PageHeroProps {
  eyebrow: string;
  title: string;
  description: string;
  breadcrumbs?: BreadcrumbItem[];
  accentColor?: "blue" | "green" | "gold";
  backgroundImage?: VerifiedImageAsset;
  backgroundVideo?: string;
  actions?: ReactNode;
}

const PLAYBACK_RATE = 0.8;

export function PageHero({
  eyebrow,
  title,
  description,
  breadcrumbs,
  accentColor = "blue",
  backgroundImage = VERIFIED_MEDIA.heroGlobalNetwork,
  backgroundVideo,
  actions,
}: PageHeroProps) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [videoError, setVideoError] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = videoRef.current;
    if (prefersReducedMotion || videoError || !backgroundVideo || !el) return;
    el.muted = true;
    el.defaultPlaybackRate = PLAYBACK_RATE;
    el.playbackRate = PLAYBACK_RATE;
    const p = el.play();
    if (p && typeof p.catch === "function") p.catch(() => {});
  }, [prefersReducedMotion, videoError, backgroundVideo]);

  const dotClass =
    accentColor === "green"
      ? "bg-of-green"
      : accentColor === "gold"
        ? "bg-of-gold"
        : "bg-of-blue";

  const showVideo = Boolean(backgroundVideo) && !prefersReducedMotion && !videoError;

  return (
    <section className="relative overflow-hidden bg-of-navy py-16 text-white sm:py-22">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        {showVideo ? (
          <video
            ref={videoRef}
            key={backgroundVideo}
            src={backgroundVideo}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            poster={backgroundImage.url}
            onLoadedMetadata={(e) => {
              e.currentTarget.defaultPlaybackRate = PLAYBACK_RATE;
              e.currentTarget.playbackRate = PLAYBACK_RATE;
            }}
            onError={() => setVideoError(true)}
            className="absolute inset-0 h-full w-full object-cover will-change-transform"
          />
        ) : (
          <Image
            src={backgroundImage.url}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        )}
        <div className="absolute inset-0 bg-of-navy/35" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(11,31,68,0.78)_0%,rgba(11,31,68,0.52)_45%,rgba(11,31,68,0.22)_100%)]" />
      </div>

      <Container className="relative">
        {breadcrumbs && breadcrumbs.length > 0 ? (
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex flex-wrap items-center gap-1.5 text-xs text-of-light/70">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              {breadcrumbs.map((item) => (
                <li key={item.label} className="inline-flex items-center gap-1.5">
                  <ChevronRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
                  {item.href ? (
                    <Link href={item.href} className="hover:text-white transition-colors">
                      {item.label}
                    </Link>
                  ) : (
                    <span className="text-white">{item.label}</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        ) : null}

        <div className="max-w-3xl space-y-5">
          <div className="inline-flex items-center gap-3 border-l-2 border-of-gold pl-4 font-mono text-[11px] uppercase tracking-[0.16em] text-white">
            <span className={`h-2 w-2 rotate-45 ${dotClass}`} aria-hidden="true" />
            {eyebrow}
          </div>
          <h1 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl sm:leading-[1.08]">
            {title}
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-of-light/85 sm:text-lg">
            {description}
          </p>
          {actions ? <div className="flex flex-wrap gap-3 pt-2">{actions}</div> : null}
        </div>
      </Container>
    </section>
  );
}
