# GitHub Workflow, Security & Disaster Recovery

## 1. Repository Standards

- **Repository:** `open-field-technologies` (**Private**)
- **Default Branch:** `main`
- **Excluded Files:** `.env`, `.env.*` (except `.env.example`), `node_modules/`, `.next/`, `.vercel/`, private keys (`*.pem`, `*.key`), local database dumps (`dump*.sql`), and `supabase/.temp/`.

---

## 2. Standard Milestone Workflow

Before every commit:

```powershell
git status
npm.cmd run lint
npx.cmd tsc --noEmit
npm.cmd run build
```

Commit and push meaningful milestones:

```powershell
git add .
git commit -m "feat: describe completed milestone"
git push origin main
```

---

## 3. Disaster Recovery Procedure (Full Machine Rebuild)

If the local workstation is formatted or replaced:

1. **Install prerequisites:** Git, Node.js (20 LTS+), and Antigravity.
2. **Clone private repository:**
   ```powershell
   git clone https://github.com/<your-account-or-org>/open-field-technologies.git "D:\Dev\OpenField Technologies"
   cd "D:\Dev\OpenField Technologies"
   ```
3. **Install dependencies:**
   ```powershell
   npm install
   ```
4. **Restore environment variables:**
   - Copy `.env.example` to `.env.local`.
   - Retrieve `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, and `SUPABASE_SERVICE_ROLE_KEY` from Vercel Project Settings or your encrypted password vault.
5. **Restore official brand assets (if untracked):**
   - Place `open-field-horizontal.png` and `open-field-emblem.png` inside `public/branding/`.
6. **Verify local run:**
   ```powershell
   npm run build
   npm run dev
   ```
