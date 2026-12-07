"use client";

import Image from "next/image";
import { memo, useEffect, useRef, useState } from "react";
import { HERO_BACKGROUND_VIDEO } from "@/data/media";
import { usePrefersReducedMotion } from "@/hooks/useReducedMotion";

const SMOOTH_PLAYBACK_RATE = 0.8;

/**
 * Isolated memoized Hero background video layer so parent state updates
 * (e.g. division carousel cycling) never re-render or interrupt video decoding.
 */
export const HeroBackgroundVideo = memo(function HeroBackgroundVideo() {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [useFallback, setUseFallback] = useState(false);
  const [videoError, setVideoError] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const videoSrc = useFallback
    ? HERO_BACKGROUND_VIDEO.secondaryMp4Url
    : HERO_BACKGROUND_VIDEO.mp4Url;

  useEffect(() => {
    const el = videoRef.current;
    if (prefersReducedMotion || videoError || !el) return;

    el.muted = true;
    el.defaultPlaybackRate = SMOOTH_PLAYBACK_RATE;
    el.playbackRate = SMOOTH_PLAYBACK_RATE;
    const playPromise = el.play();
    if (playPromise && typeof playPromise.catch === "function") {
      playPromise.catch(() => {
        // Ignore autoplay restriction errors cleanly
      });
    }
  }, [prefersReducedMotion, videoError, videoSrc]);

  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden="true">
      <Image
        src={HERO_BACKGROUND_VIDEO.posterUrl}
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover opacity-80"
      />
      {!prefersReducedMotion && !videoError ? (
        <video
          ref={videoRef}
          key={videoSrc}
          src={videoSrc}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster={HERO_BACKGROUND_VIDEO.posterUrl}
          onLoadedMetadata={(e) => {
            e.currentTarget.defaultPlaybackRate = SMOOTH_PLAYBACK_RATE;
            e.currentTarget.playbackRate = SMOOTH_PLAYBACK_RATE;
          }}
          onError={() => {
            if (!useFallback) {
              setUseFallback(true);
            } else {
              setVideoError(true);
            }
          }}
          className="absolute inset-0 h-full w-full object-cover opacity-100 will-change-transform"
        />
      ) : null}
      {/* Corporate Navy readability scrim */}
      <div className="absolute inset-0 bg-of-navy/28" />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(11,31,68,0.72)_0%,rgba(11,31,68,0.42)_42%,rgba(11,31,68,0.12)_100%)]" />
    </div>
  );
});
