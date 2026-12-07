# Open Field Technologies — Corporate Website

**Public Brand:** Open Field
**Tagline:** Technology Without Boundaries.
**Official Domain (target):** `https://www.openfield.rw`
**Headquarters:** Rwanda

---

## Overview

This repository contains the official web platform for **Open Field Technologies**, engineered with Next.js (App Router), React, TypeScript, Tailwind CSS, Motion for React, GSAP, and Supabase.

### Six Business Divisions

1. Software Engineering & Development
2. Artificial Intelligence & Automation
3. Digital Solutions & Transformation
4. IT Infrastructure & Cybersecurity
5. Research, Innovation & Emerging Technologies
6. Technology Education & Professional Development

---

## Technology Stack

- **Framework:** Next.js (App Router), React 19, TypeScript
- **Styling:** Tailwind CSS v4
- **Animation:** Motion for React, GSAP + ScrollTrigger (with `prefers-reduced-motion` support)
- **Backend:** Supabase (PostgreSQL, Auth, Storage, Row Level Security)
- **Deployment:** Vercel
- **Version Control:** GitHub (Private repository: `open-field-technologies`)

---

## Local Setup

### Prerequisites

- Node.js (20 LTS+ recommended; verified locally on `v26.14.0`)
- npm (`11.x`)
- Git (`2.x`)

> **Windows PowerShell note:** If PowerShell execution policy blocks `npm` / `npx` scripts (`npm.ps1`), either run `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned` once, or invoke `npm.cmd` and `npx.cmd`.

### Installation & Development

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000` in your browser.

### Verification Commands

```bash
npm run lint
npx tsc --noEmit
npm run build
```

---

## Brand Asset Protection (`public/branding/`)

Official Open Field Technologies logos are **never** generated, approximated, or invented.
See [`public/branding/README.md`](public/branding/README.md) for the exact filenames (`open-field-horizontal.png`, `open-field-emblem.png`) expected once provided.

---

## Environment Variables & Security

- Copy `.env.example` to `.env.local` and populate values locally.
- `.env*` files (except `.env.example`) are excluded by `.gitignore`.
- **Never** expose `SUPABASE_SERVICE_ROLE_KEY` in client components or `NEXT_PUBLIC_*` variables.
- Configure production and preview environment variables securely in Vercel Project Settings.

---

## Supabase Migrations

Local database schema and Row Level Security (RLS) migrations are versioned in `supabase/migrations/`.
Do **not** store real production dumps or credentials in this repository.

---

## GitHub Workflow & Backup / Recovery

- **Default branch:** `main` (protected milestone commits pushed to private GitHub repo `open-field-technologies`).
- Always verify `git status` before committing to ensure no `.env`, secret keys, or build artifacts are staged.
- **Disaster recovery:** Clone the private repository from GitHub, copy `.env.example` to `.env.local`, populate Supabase secrets from your secure password manager / Vercel dashboard, run `npm install`, and restore official assets in `public/branding/` if untracked.
