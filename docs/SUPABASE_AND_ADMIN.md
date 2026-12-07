# Supabase Setup, Migrations & Super Admin Initialization

## 1. Environment Variables

Copy `.env.example` to `.env.local` (never commit `.env.local`):

```bash
NEXT_PUBLIC_SITE_URL=https://www.openfield.rw
NEXT_PUBLIC_SUPABASE_URL=<your-supabase-project-url>
NEXT_PUBLIC_SUPABASE_ANON_KEY=<your-supabase-anon-or-publishable-key>
SUPABASE_SERVICE_ROLE_KEY=<your-supabase-service-role-key>
```

> **Security Rule:** `SUPABASE_SERVICE_ROLE_KEY` is strictly server-only. Never expose it in `NEXT_PUBLIC_*` variables or client components.

---

## 2. Applying Database Migrations

Run the versioned SQL migrations in order inside your Supabase project's **SQL Editor** (or via Supabase CLI `supabase db push` once linked):

1. `supabase/migrations/202612040001_initial_schema.sql`
   - Creates RBAC types (`app_role`), product/project/inquiry/application status enums
   - Creates all 16 core tables (`profiles`, `user_roles`, `contact_inquiries`, `project_inquiries`, `partnership_inquiries`, `product_categories`, `products`, `project_categories`, `projects`, `article_categories`, `articles`, `careers`, `uploaded_documents`, `job_applications`, `announcements`, `website_settings`)
   - Enables Row Level Security (RLS) on every table with role-based policies via `public.has_any_role(...)`
2. `supabase/migrations/202612040002_storage_buckets.sql`
   - Creates `public-media` (public read, admin write)
   - Creates `career-applications` (private bucket, HR/Super Admin read/delete only)

---

## 3. Super Admin Initialization (No Public Registration)

Public admin registration is intentionally disabled. To provision the first **Super Admin**:

1. In the Supabase Dashboard, open **Authentication → Users → Add user** and create the founder/admin account with a strong password (enable MFA).
2. Copy the created user's `id` (UUID) and run the following in the **SQL Editor**:

```sql
insert into public.profiles (id, email, full_name, title, is_active)
values (
  '<USER_UUID>',
  'admin@openfield.rw',
  'Open Field Super Admin',
  'Chief Administrator',
  true
)
on conflict (id) do update set is_active = true;

insert into public.user_roles (user_id, role)
values ('<USER_UUID>', 'super_admin')
on conflict (user_id, role) do nothing;
```

3. Sign in at `/admin/login`. Additional team members can be assigned `content_admin`, `project_manager`, `hr_admin`, or `bd_admin` roles in `public.user_roles`.
