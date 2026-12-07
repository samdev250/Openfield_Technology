---
name: frontend-design
description: >-
  Guides premium visual design, brand-token fidelity, layout composition, and
  section-heading architecture for the Open Field Technologies website. Use when
  designing, creating, or refactoring pages, sections, cards, hero areas, or any
  visual component in this repository.
---

# Frontend Design (Open Field Technologies)

Design for a technology-engineering company: confident, precise, and international. Avoid generic SaaS templates, decorative clutter, and invented marketing claims.

## Brand System (non-negotiable)

- Palette only (see `src/app/globals.css`, `src/lib/brand.ts`): Navy `#0B1F44` (`of-navy`), Blue `#1A73E8` (`of-blue`), Green `#00A651` (`of-green`), Gold `#F4B400` (`of-gold`), Light `#F5F7FA` (`of-light`), White `#FFFFFF`.
- Typography: `font-display` (Plus Jakarta Sans) headings; `font-sans` (Inter) body; `font-mono` (JetBrains Mono) technical labels/tabular numbers.
- Logo: use `BrandLogo` with `BRAND_CONFIG.assets.horizontalLogoPath` (`/branding/openfieldlogo-transparent.png`). Never add opaque boxes/borders/fills behind the logo.
- Surfaces: alternate clean `bg-white` / `bg-of-light` / `bg-of-navy` bands; use verified photography from `src/data/media.ts`. No decorative grid backgrounds.
- Truthfulness: never invent clients, awards, metrics, case studies, or launches outside verified data and `openfield.md`.

## Section Heading System

Use `OpenFieldSectionHeading` (`src/components/ui/OpenFieldSectionHeading.tsx`) or `SectionHeader` (`src/components/ui/SectionHeader.tsx`) for major sections.
- Visual mark: three nested 45deg rotated diamonds (`#1A73E8` outer, `#00A651` middle, `#F4B400` inner) with crisp white center and upright navy section number; blue connector line + small blue end diamond.
- Content: bold `<h2>` title to the right; optional `subtitle`/`description` below; sequential numbering per page.
- Do not use plain circle bullets or pill eyebrows for section headers. When a small accent marker is needed, use a rotated 45deg diamond.

## Workflow

1. Read the target page/component and related data in `src/data/` before designing; reuse existing primitives (`Container`, `Card`, `Button`, `PageHero`, section headings).
2. Define hierarchy: one clear hero/value proposition, then numbered sections with one job each (proof, capability, process, CTA).
3. Compose with real content from `src/data/*` and verified media; design empty states honestly when registries are empty.
4. Check contrast on light and dark bands; keep motion purposeful and sparse.
5. Verify: `npx.cmd tsc --noEmit` and `npm.cmd run lint` (run from repo root).
