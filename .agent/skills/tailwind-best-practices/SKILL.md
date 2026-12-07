---
name: tailwind-best-practices
description: >-
  Guides Tailwind CSS v4 styling for this project using CSS-first @theme tokens,
  responsive layout, safe class composition, and brand-consistent utilities. Use
  when styling components, editing globals.css, or refactoring Tailwind classes.
---

# Tailwind CSS v4 Best Practices (Open Field)

Tailwind v4 is configured CSS-first (`@import "tailwindcss"` + `@theme inline` in `src/app/globals.css`). There is no `tailwind.config.js`.

## Tokens & Consistency

- Use registered brand tokens: `of-navy`, `of-blue`, `of-green`, `of-gold`, `of-light`, `of-white` (and their CSS vars in `globals.css`). Fonts: `font-display` (Sora), `font-sans` (DM Sans), `font-mono` (IBM Plex Mono). Do not introduce off-brand colors/gradients.
- Prefer token utilities over ad-hoc hex values. Exception: `OpenFieldSectionHeading` uses literal hex for the diamond mark to guarantee exact brand contrast—match that pattern only when necessary.
- Reuse existing primitives/utilities (`cn()` in `src/lib/utils.ts`, `getAccentClasses`, `getButtonClasses`) before adding new styling patterns.

## Composition & Layout

- Merge classes with `cn()`; never concatenate partial Tailwind class names (no ``bg-${color}``). Use lookup maps with complete static class strings.
- Mobile-first responsive layout; verify at 375/768/1280+. Avoid fixed widths that overflow; prefer `max-w-*`, `flex-wrap`, and grid/flex breakpoints.
- Spacing/typography: use a consistent scale; keep line lengths readable (`max-w-*` for prose) and preserve heading hierarchy.

## Geometry, Motion, and Globals

- Rotated 45deg diamonds: size the square container >= `side * sqrt(2)` (e.g. `h-14 w-14` around `h-10 w-10`) so corners are not clipped; counter-rotate inner content (`-rotate-45 tabular-nums`).
- Put reusable keyframes/utilities (e.g. `of-marquee`) and global focus/reduced-motion rules in `globals.css`, not inline `<style>` blocks.
- Keep `:focus-visible` visible; never remove outlines without an accessible replacement.

## Workflow

1. Check `globals.css` and nearby components for existing tokens/patterns before adding styles.
2. Implement with token utilities + `cn()`; keep variants static and enumerable.
3. Verify: `npm.cmd run lint` and a quick visual pass for overflow/contrast at 375/768/1440px.
