---
name: web-accessibility
description: >-
  Enforces WCAG 2.1 AA accessibility for this codebase: landmarks, heading order,
  keyboard/focus behavior, labels, alt text, decorative-asset hiding, and
  reduced-motion support. Use when creating or reviewing UI, navigation, forms,
  media, or interactive components.
---

# Web Accessibility (Open Field Technologies)

Ship interfaces that are keyboard-complete, screen-reader coherent, and motion-safe.

## Structure & Semantics

- Preserve the skip link and landmarks in `src/app/layout.tsx` (`#main-content`, one `<header>`, one `<main>`, one `<footer>`).
- One `<h1>` per page (`HeroSection` or `PageHero`). Major sections use `<h2>` via `OpenFieldSectionHeading`/`SectionHeader`; cards/subsections step down to `<h3>` without skipping levels.
- Use native elements first (`button`, `a`, `input`, `label`). Icons-only controls need an accessible name (`aria-label` / visually hidden text).

## Keyboard, Focus, and State

- Never remove the global `:focus-visible` outline in `src/app/globals.css`. Ensure focus order matches visual order and focus is never trapped/hidden.
- Interactive custom widgets (menus, accordions, dialogs, tabs) must expose correct roles/states (`aria-expanded`, `aria-controls`, `aria-current` where applicable) and support keyboard operation.
- Status/feedback is not color-only; pair color with text. Form errors/success must be announced near the field (`aria-describedby`/live region as appropriate).

## Visuals, Media, Motion

- Decorative geometry/icons (rotated diamonds, connectors, accent icons) get `aria-hidden="true"` and no redundant labels.
- Meaningful images use descriptive `alt` (verified assets in `src/data/media.ts`). Purely atmospheric media use `alt=""` and `aria-hidden` when appropriate.
- Maintain contrast: navy/`of-navy` text on white/light surfaces, white/light text on `of-navy` bands; do not rely on low-opacity text for essential content.
- Respect reduced motion: `MotionProvider` (`src/components/motion/MotionProvider.tsx`) sets MotionConfig `reducedMotion="user"`; `usePrefersReducedMotion` gates JS animation; `globals.css` disables smooth scroll/animation when `prefers-reduced-motion: reduce`. Pause marquee/continuous motion on hover/focus.

## Workflow

1. Review semantics and keyboard path for changed components.
2. Confirm labels/names, heading levels, alt text, and `aria-hidden` on decorative marks.
3. Verify: tab through controls (visible focus), check reduced-motion behavior, run `npm.cmd run lint`.
