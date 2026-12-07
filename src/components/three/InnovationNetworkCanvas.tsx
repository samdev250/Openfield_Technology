"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { SvgMorphVisual } from "@/components/motion/SvgMorphVisual";
import { usePrefersReducedMotion } from "@/hooks/useReducedMotion";

/**
 * Lightweight, selective 3D network geometry rendered via Three.js.
 * Automatically falls back to static/SVG geometry on reduced motion or WebGL failure.
 */
export function InnovationNetworkCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion || !containerRef.current) return;

    const container = containerRef.current;
    let frameId = 0;
    let renderer: THREE.WebGLRenderer | null = null;
    let scene: THREE.Scene | null = null;
    let icoGeo: THREE.IcosahedronGeometry | null = null;
    let wireMat: THREE.MeshBasicMaterial | null = null;
    let pointsGeo: THREE.BufferGeometry | null = null;
    let pointsMat: THREE.PointsMaterial | null = null;
    let ringGeo: THREE.TorusGeometry | null = null;
    let ringMat: THREE.MeshBasicMaterial | null = null;

    try {
      const width = container.clientWidth || 320;
      const height = container.clientHeight || 280;

      scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
      camera.position.z = 4.4;

      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "low-power",
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
      renderer.setSize(width, height);
      container.innerHTML = "";
      container.appendChild(renderer.domElement);

      const group = new THREE.Group();
      scene.add(group);

      icoGeo = new THREE.IcosahedronGeometry(1.25, 1);
      wireMat = new THREE.MeshBasicMaterial({
        color: 0x1a73e8,
        wireframe: true,
        transparent: true,
        opacity: 0.48,
      });
      const wireMesh = new THREE.Mesh(icoGeo, wireMat);
      group.add(wireMesh);

      pointsGeo = new THREE.BufferGeometry();
      const posAttr = icoGeo.getAttribute("position");
      pointsGeo.setAttribute("position", posAttr.clone());
      pointsMat = new THREE.PointsMaterial({
        color: 0x00a651,
        size: 0.08,
      });
      const points = new THREE.Points(pointsGeo, pointsMat);
      group.add(points);

      ringGeo = new THREE.TorusGeometry(1.72, 0.015, 8, 64);
      ringMat = new THREE.MeshBasicMaterial({
        color: 0xf4b400,
        transparent: true,
        opacity: 0.65,
      });
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.rotation.x = Math.PI / 3;
      group.add(ring);

      let targetX = 0;
      let targetY = 0;
      const onPointerMove = (e: PointerEvent) => {
        const rect = container.getBoundingClientRect();
        const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
        const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
        targetX = ny * 0.25;
        targetY = nx * 0.35;
      };
      container.addEventListener("pointermove", onPointerMove);

      const onResize = () => {
        if (!container || !renderer) return;
        const w = container.clientWidth || 320;
        const h = container.clientHeight || 280;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      };
      window.addEventListener("resize", onResize);

      const animate = () => {
        frameId = window.requestAnimationFrame(animate);
        group.rotation.y += 0.0035 + (targetY - group.rotation.y) * 0.02;
        group.rotation.x += (targetX - group.rotation.x) * 0.03;
        ring.rotation.z += 0.004;
        renderer?.render(scene!, camera);
      };
      animate();

      return () => {
        window.cancelAnimationFrame(frameId);
        container.removeEventListener("pointermove", onPointerMove);
        window.removeEventListener("resize", onResize);
        icoGeo?.dispose();
        wireMat?.dispose();
        pointsGeo?.dispose();
        pointsMat?.dispose();
        ringGeo?.dispose();
        ringMat?.dispose();
        renderer?.dispose();
      };
    } catch {
      queueMicrotask(() => setWebglFailed(true));
      return;
    }
  }, [prefersReducedMotion]);

  if (prefersReducedMotion || webglFailed) {
    return (
      <div className="flex h-[280px] items-center justify-center text-white">
        <SvgMorphVisual activeIndex={4} size={220} />
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="h-[280px] w-full max-w-[340px]"
      aria-label="Interactive 3D research and emerging technology topology"
    />
  );
}
