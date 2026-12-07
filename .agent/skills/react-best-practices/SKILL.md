---
name: react-best-practices
description: >-
  Enforces React 19 and Next.js 16 App Router patterns for this codebase,
  including Server/Client boundaries, Cache Components/Suspense rules, state
  isolation, and data-fetching composition. Use when writing or refactoring React
  components, hooks, routes, or data-loading logic.
---

# React & Next.js Best Practices (React 19 / Next.js 16)

This repo runs Next.js 16 with `cacheComponents: true` and React 19. Before using Next.js APIs that changed in v16, read the relevant doc in `node_modules/next/dist/docs/` (per AGENTS.md).

## Boundaries & Data

- Server Components by default. Keep pages, layouts, and data loading on the server.
- Add `"use client"` only to interactive leaves (forms, menus, hover/stateful showcases, animation islands). Pass server-fetched data down as props.
- Data: query Supabase with `createSupabasePublicClient()` in server pages/components; select only required columns (no `select("*")` unless truly needed). Keep domain arrays/copy in `src/data/`.
- `cacheComponents` is on: do not read request-bound/time APIs (`cookies()`, `headers()`, `searchParams` in server components, `new Date()`) in uncached server renders outside a `<Suspense>` boundary. Wrap client components that use `useSearchParams()`/`usePathname()` in `<Suspense>` where required (see `src/app/layout.tsx`, `src/app/contact/page.tsx`).

## State & Composition

- Isolate continuous/heavy media from interactive state. Example: `HeroBackgroundVideo` (`src/components/hero/HeroBackgroundVideo.tsx`) is `memo`ized so state in `HeroSection` does not restart playback.
- Keep state local; lift only when siblings truly share it. Avoid duplicating UI—parameterize shared primitives (`OpenFieldSectionHeading`, `SectionHeader`, `Container`, `Card`).
- Use typed props/interfaces; no `any`, no unused imports. Prefer `import type` for type-only imports.
- Effects: only for real external sync; clean up subscriptions/timers; respect reduced motion (`usePrefersReducedMotion` / MotionConfig).

## Workflow

1. Confirm the render boundary (server vs client) and data source before editing.
2. Reuse existing data/helpers (`src/data/*`, `src/lib/*`); do not fetch in client effects when server render works.
3. After edits run (from repo root):
   - `npx.cmd tsc --noEmit`
   - `npm.cmd run lint`
   Both must exit 0.
