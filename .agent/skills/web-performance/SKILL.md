---
name: web-performance
description: >-
  Guides Core Web Vitals and runtime performance for this Next.js 16 site: LCP,
  CLS, INP, font loading, image/video handling, client-bundle discipline, and
  efficient server data loading. Use when adding media, animations, client
  interactivity, or data-fetching routes/components.
---

# Web Performance (Open Field Technologies)

Optimize for real-user speed without stripping the brand's visual clarity.

## Assets & LCP/CLS

- Fonts load via `next/font/google` with `display: "swap"` in `src/app/layout.tsx` (Sora, DM Sans, IBM Plex Mono).
- Use `next/image` with accurate `sizes`; set `priority` only for true above-the-fold media (header logo, page hero media). Keep intrinsic dimensions to prevent CLS.
- Prefer verified remote media from `src/data/media.ts`/existing public assets; avoid unbounded image sizes and unnecessary third-party scripts.

## Client JS & Media

- Keep heavy/continuous media isolated and memoized (`HeroBackgroundVideo` is memoized; parent hero state must not restart playback). Videos: muted, `playsInline`, preload sensibly, with poster/fallback.
- Restrict animation/3D libs (`motion`, `gsap`, `three`) to the smallest client islands that need them; never import them into server layouts/pages.
- Minimize re-renders: localize state, memoize only where it prevents real work, avoid creating new heavy objects/handlers in hot paths.

## Data & Rendering

- `next.config.ts` enables `cacheComponents` and image remote patterns; follow Cache Components/Suspense rules (see react-best-practices skill).
- Fetch on the server with `createSupabasePublicClient()`; select required columns only, handle empty/error states explicitly, and avoid client-effect fetching when server render works.
- Keep bundles lean: no unused deps/imports; prefer direct imports over barrel re-exports for large packages.

## Workflow

1. Identify the hot path (LCP element, interactive island, or data query) before changing code.
2. Make the smallest change that removes wasted work/rendering.
3. Verify: `npx.cmd tsc --noEmit`, `npm.cmd run lint`; for production confidence run `npm.cmd run build` when safe (no conflicting dev lock) and sanity-check key routes.
