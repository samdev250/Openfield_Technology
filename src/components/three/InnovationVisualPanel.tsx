"use client";

import dynamic from "next/dynamic";
import { SvgMorphVisual } from "@/components/motion/SvgMorphVisual";

const InnovationNetworkCanvas = dynamic(
  () =>
    import("@/components/three/InnovationNetworkCanvas").then(
      (mod) => mod.InnovationNetworkCanvas
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[280px] items-center justify-center text-white">
        <SvgMorphVisual activeIndex={4} size={220} />
      </div>
    ),
  }
);

export function InnovationVisualPanel() {
  return (
    <div className="w-full max-w-[360px] rounded-2xl border border-of-navy/15 bg-of-navy p-6 text-white shadow-xl shadow-of-navy/15">
      <div className="flex items-center justify-center">
        <InnovationNetworkCanvas />
      </div>
      <p className="mt-3 text-center font-mono text-[11px] text-of-light/80">
        Division 05 · Interactive R&amp;D Lattice (Static fallback on reduced motion)
      </p>
    </div>
  );
}
