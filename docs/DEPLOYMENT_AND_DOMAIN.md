# Vercel Deployment & Domain Configuration (`openfield.rw`)

## 1. Connecting GitHub to Vercel

1. Log in to Vercel and select **Add New… → Project**.
2. Import the private GitHub repository `open-field-technologies`.
3. Confirm Framework Preset is **Next.js** and Root Directory is `.` (repository root).

---

## 2. Environment Variables on Vercel

Configure these in **Project Settings → Environment Variables** for **Production** and **Preview**:

- `NEXT_PUBLIC_SITE_URL` = `https://www.openfield.rw`
- `NEXT_PUBLIC_SUPABASE_URL` = *(Supabase Project URL)*
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` = *(Supabase Anon/Publishable Key)*
- `SUPABASE_SERVICE_ROLE_KEY` = *(Supabase Service Role Key — Production/Preview Server-Only)*

---

## 3. Pre-Deployment Checklist

- [ ] `npx tsc --noEmit` passes with 0 errors
- [ ] `npm run lint` passes with 0 errors
- [ ] `npm run build` succeeds cleanly
- [ ] Official brand assets (`open-field-horizontal.png`, `open-field-emblem.png`) placed in `public/branding/` and enabled in `src/lib/brand.ts`
- [ ] Supabase SQL migrations applied and Super Admin initialized
- [ ] `/admin` access control verified (`401` when unauthenticated on `/api/admin/*`)

---

## 4. Custom Domain (`https://www.openfield.rw`)

> Do not assume the domain is configured until DNS registrar access is verified.

1. In Vercel **Project Settings → Domains**, add `www.openfield.rw` and `openfield.rw` (redirecting apex `openfield.rw` → `https://www.openfield.rw`).
2. Add the DNS `A` / `CNAME` records provided by Vercel in your `.rw` domain registrar panel.
3. Verify SSL certificate issuance and test `https://www.openfield.rw/sitemap.xml` and `https://www.openfield.rw/robots.txt`.
