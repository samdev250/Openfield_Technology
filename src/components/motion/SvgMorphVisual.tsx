"use client";

import { motion } from "motion/react";
import { usePrefersReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

/**
 * Six compatible 12-point closed SVG paths (identical M + 11 L + Z structure)
 * for smooth, true SVG path morphing across Open Field's 6 business divisions.
 */
export const COMPATIBLE_MORPH_PATHS = [
  // 0: Architectural Hexagon (01 Software Engineering)
  "M 100 16 L 138 38 L 172 58 L 172 100 L 172 142 L 138 162 L 100 184 L 62 162 L 28 142 L 28 100 L 28 58 L 62 38 Z",
  // 1: Neural Diamond Core (02 Artificial Intelligence)
  "M 100 14 L 122 66 L 186 100 L 144 114 L 154 154 L 114 144 L 100 186 L 86 144 L 46 154 L 56 114 L 14 100 L 78 66 Z",
  // 2: Digital Precision Octagon (03 Digital Solutions)
  "M 100 20 L 142 26 L 174 58 L 180 100 L 174 142 L 142 174 L 100 180 L 58 174 L 26 142 L 20 100 L 26 58 L 58 26 Z",
  // 3: Security Shield Crest (04 IT Infrastructure & Cybersecurity)
  "M 100 16 L 144 30 L 170 46 L 166 94 L 154 138 L 128 168 L 100 186 L 72 168 L 46 138 L 34 94 L 30 46 L 56 30 Z",
  // 4: Kinetic Star Node (05 Research, Innovation & Emerging Tech)
  "M 100 12 L 120 62 L 176 52 L 144 100 L 176 148 L 120 138 L 100 188 L 80 138 L 24 148 L 56 100 L 24 52 L 80 62 Z",
  // 5: Balanced Compass Ring (06 Technology Education)
  "M 100 22 L 138 34 L 166 62 L 178 100 L 166 138 L 138 166 L 100 178 L 62 166 L 34 138 L 22 100 L 34 62 L 62 34 Z",
] as const;

// 1:1 synced with BUSINESS_DIVISIONS[0..5] brand accents (#1A73E8, #00A651, #F4B400, #FFFFFF on #0B1F44)
const MORPH_ACCENTS = [
  "#1A73E8", // 01 Software Engineering (Google Blue)
  "#00A651", // 02 Artificial Intelligence (Green)
  "#F4B400", // 03 Digital Solutions (Gold)
  "#FFFFFF", // 04 IT Infrastructure & Cybersecurity (Crisp White on Navy)
  "#1A73E8", // 05 Research & Innovation (Google Blue)
  "#00A651", // 06 Technology Education (Green)
] as const;

const DEGREE_TICKS = [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330];

interface SvgMorphVisualProps {
  activeIndex?: number;
  size?: number;
  className?: string;
}

/**
 * Precision dual-layer SVG path morph visual driven by compatible 12-vertex closed paths.
 */
export function SvgMorphVisual({
  activeIndex = 0,
  size = 200,
  className,
}: SvgMorphVisualProps) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const safeIndex =
    ((activeIndex % COMPATIBLE_MORPH_PATHS.length) +
      COMPATIBLE_MORPH_PATHS.length) %
    COMPATIBLE_MORPH_PATHS.length;

  const targetPath = COMPATIBLE_MORPH_PATHS[safeIndex];
  const strokeColor = MORPH_ACCENTS[safeIndex];

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      fill="none"
      className={cn("overflow-visible", className)}
      aria-hidden="true"
    >
      {/* Calibrated Perimeter Degree Ticks */}
      {DEGREE_TICKS.map((deg) => {
        const rad = (deg * Math.PI) / 180;
        const x1 = Number((100 + Math.cos(rad) * 90).toFixed(2));
        const y1 = Number((100 + Math.sin(rad) * 90).toFixed(2));
        const x2 = Number((100 + Math.cos(rad) * 95).toFixed(2));
        const y2 = Number((100 + Math.sin(rad) * 95).toFixed(2));
        return (
          <line
            key={deg}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke="currentColor"
            strokeOpacity="0.22"
            strokeWidth="1.25"
          />
        );
      })}

      {/* Axis Crosshairs */}
      <line
        x1="100"
        y1="14"
        x2="100"
        y2="186"
        stroke="currentColor"
        strokeOpacity="0.08"
        strokeWidth="1"
      />
      <line
        x1="14"
        y1="100"
        x2="186"
        y2="100"
        stroke="currentColor"
        strokeOpacity="0.08"
        strokeWidth="1"
      />

      {/* Concentric Reference Orbits */}
      <circle
        cx="100"
        cy="100"
        r="86"
        stroke="currentColor"
        strokeOpacity="0.14"
        strokeWidth="1"
        strokeDasharray="3 5"
      />
      <circle
        cx="100"
        cy="100"
        r="50"
        stroke="currentColor"
        strokeOpacity="0.14"
        strokeWidth="1"
      />

      {/* Inner Echo Morph Layer */}
      <g transform="translate(100 100) scale(0.74) translate(-100 -100)">
        <motion.path
          d={targetPath}
          animate={
            prefersReducedMotion
              ? undefined
              : {
                  d: targetPath,
                  stroke: strokeColor,
                }
          }
          initial={false}
          transition={{
            d: { duration: 0.78, ease: [0.22, 1, 0.36, 1] },
            stroke: { duration: 0.4 },
          }}
          stroke={strokeColor}
          strokeOpacity="0.35"
          strokeWidth="1.5"
          strokeLinejoin="round"
          fill="none"
        />
      </g>

      {/* Primary Morphing Geometry */}
      <motion.path
        d={targetPath}
        animate={
          prefersReducedMotion
            ? undefined
            : {
                d: targetPath,
                stroke: strokeColor,
              }
        }
        initial={false}
        transition={{
          d: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
          stroke: { duration: 0.4 },
        }}
        stroke={strokeColor}
        strokeWidth="2.5"
        strokeLinejoin="round"
        fill={strokeColor}
        fillOpacity="0.12"
      />

      {/* Center Telemetry Node */}
      <circle
        cx="100"
        cy="100"
        r="11"
        stroke={strokeColor}
        strokeOpacity="0.35"
        strokeWidth="1"
      />
      <circle cx="100" cy="100" r="4.5" fill={strokeColor} />
    </svg>
  );
}
