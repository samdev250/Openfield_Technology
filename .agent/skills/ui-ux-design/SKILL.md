---
name: ui-ux-design
description: >-
  Guides UX, information architecture, conversion paths, responsive layout, form
  ergonomics, and honest empty states for the Open Field Technologies website.
  Use when designing user flows, navigation, page layouts, interactive controls,
  or forms in this repository.
---

# UI/UX Design (Open Field Technologies)

Design for institutional clients, partners, and candidates: make capabilities legible, actions obvious, and states honest.

## Hierarchy & Flow

- Subpages open with `PageHero` (`src/components/layout/PageHero.tsx`): breadcrumb context, one primary `<h1>`, concise value proposition, at most one primary + one secondary CTA.
- Body sections use `OpenFieldSectionHeading`/`SectionHeader` with sequential numbers (`1, 2, 3...`), separating the section title from supporting `subtitle`/`description`.
- One primary action per surface. In cards prefer a single clear action (`Explore division`, `View briefing`, `Start a project`); avoid competing CTAs.

## Honest States & Content

- Dynamic catalogues (`/solutions`, `/projects`, `/careers`, `/insights`) read from Supabase. When a registry has zero published items, show a calm empty state explaining what will appear and link to `/contact` or a relevant division. Never render mock/fabricated entries.
- Keep claims grounded in `openfield.md` and `src/data/*`; surface verified contact facts only.

## Interaction & Forms

- Reserve motion for meaningful state changes (e.g. `DivisionsShowcase` hover preview + `SvgMorphVisual`, `WorkflowInteractive` stage switching, subtle card elevation). No decorative motion.
- Forms (`src/components/forms/ContactForm.tsx`, `src/components/forms/CareerApplicationForm.tsx`): group related inputs, keep labels explicit above fields, show inline validation and clear submit/loading/success/error states, preserve entered values on error.
- Navigation: keep `SiteHeader` scannable; `SiteFooter` focused on primary nav, six divisions, verified contact, and legal links separated by a bottom rule.

## Workflow

1. Map the user goal, entry point, and success action before editing.
2. Reuse existing primitives/patterns; keep copy specific and short.
3. Validate responsive behavior at 375px / 768px / 1280px+ (no horizontal overflow, no clipped focus rings).
4. Verify keyboard flow, link targets, and empty/loading/error states.
