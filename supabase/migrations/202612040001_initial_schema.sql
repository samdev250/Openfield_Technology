-- ============================================================================
-- Open Field Technologies — Initial PostgreSQL Schema & Row Level Security
-- Target: Supabase PostgreSQL
-- NOTE: Do NOT store secrets or private production dumps in migrations.
-- ============================================================================

create extension if not exists pgcrypto;

-- ----------------------------------------------------------------------------
-- 1. Enumerated Types
-- ----------------------------------------------------------------------------
do $$ begin
  create type public.app_role as enum (
    'super_admin',
    'content_admin',
    'project_manager',
    'hr_admin',
    'bd_admin'
  );
exception when duplicate_object then null; end $$;

do $$ begin
  create type public.product_status as enum (
    'concept',
    'in_development',
    'available',
    'discontinued'
  );
exception when duplicate_object then null; end $$;

do $$ begin
  create type public.project_status as enum (
    'planned',
    'in_progress',
    'completed',
    'archived'
  );
exception when duplicate_object then null; end $$;

do $$ begin
  create type public.inquiry_status as enum (
    'new',
    'in_review',
    'responded',
    'archived'
  );
exception when duplicate_object then null; end $$;

do $$ begin
  create type public.application_status as enum (
    'submitted',
    'shortlisted',
    'interviewing',
    'offered',
    'rejected',
    'withdrawn'
  );
exception when duplicate_object then null; end $$;

-- ----------------------------------------------------------------------------
-- 2. Shared Trigger Function for updated_at
-- ----------------------------------------------------------------------------
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = timezone('utc', now());
  return new;
end;
$$;

-- ----------------------------------------------------------------------------
-- 3. Identity & Role-Based Access Control (RBAC)
-- ----------------------------------------------------------------------------
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  email text not null unique,
  full_name text,
  avatar_url text,
  title text,
  is_active boolean not null default true,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.user_roles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles (id) on delete cascade,
  role public.app_role not null,
  granted_by uuid references public.profiles (id) on delete set null,
  created_at timestamptz not null default timezone('utc', now()),
  unique (user_id, role)
);

create index if not exists idx_user_roles_user_id on public.user_roles (user_id);

-- Security-definer helper for RLS policies (prevents recursive RLS checks)
create or replace function public.has_any_role(allowed_roles public.app_role[])
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.user_roles ur
    join public.profiles p on p.id = ur.user_id
    where ur.user_id = auth.uid()
      and p.is_active = true
      and ur.role = any(allowed_roles)
  );
$$;

-- ----------------------------------------------------------------------------
-- 4. Inquiries (Contact, Project, Partnership)
-- ----------------------------------------------------------------------------
create table if not exists public.contact_inquiries (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  email text not null,
  organization text,
  inquiry_category text not null check (
    inquiry_category in (
      'general',
      'project',
      'consultation',
      'partnership',
      'enterprise_solution',
      'training'
    )
  ),
  interested_service text,
  description text not null,
  budget_range text,
  timeline text,
  status public.inquiry_status not null default 'new',
  internal_notes text,
  assigned_to uuid references public.profiles (id) on delete set null,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.project_inquiries (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  email text not null,
  organization text,
  division_slug text not null,
  project_summary text not null,
  budget_range text,
  timeline text,
  status public.inquiry_status not null default 'new',
  internal_notes text,
  assigned_to uuid references public.profiles (id) on delete set null,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.partnership_inquiries (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  email text not null,
  organization text not null,
  partnership_type text not null,
  proposal_summary text not null,
  status public.inquiry_status not null default 'new',
  internal_notes text,
  assigned_to uuid references public.profiles (id) on delete set null,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create index if not exists idx_contact_inquiries_status_created on public.contact_inquiries (status, created_at desc);
create index if not exists idx_project_inquiries_status_created on public.project_inquiries (status, created_at desc);
create index if not exists idx_partnership_inquiries_status_created on public.partnership_inquiries (status, created_at desc);

-- ----------------------------------------------------------------------------
-- 5. Solutions & Products Catalogue
-- ----------------------------------------------------------------------------
create table if not exists public.product_categories (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  description text,
  sort_order integer not null default 0,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  category_id uuid references public.product_categories (id) on delete set null,
  name text not null,
  slug text not null unique,
  short_description text not null,
  full_description text,
  status public.product_status not null default 'concept',
  features jsonb not null default '[]'::jsonb,
  images jsonb not null default '[]'::jsonb,
  is_featured boolean not null default false,
  published boolean not null default false,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create index if not exists idx_products_published_status on public.products (published, status);

-- ----------------------------------------------------------------------------
-- 6. Portfolio & Projects
-- ----------------------------------------------------------------------------
create table if not exists public.project_categories (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  description text,
  sort_order integer not null default 0,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  category_id uuid references public.project_categories (id) on delete set null,
  division_slug text not null,
  title text not null,
  slug text not null unique,
  summary text not null,
  case_study_body text,
  technologies jsonb not null default '[]'::jsonb,
  screenshots jsonb not null default '[]'::jsonb,
  verified_outcomes jsonb not null default '[]'::jsonb,
  status public.project_status not null default 'planned',
  is_featured boolean not null default false,
  published boolean not null default false,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create index if not exists idx_projects_published_featured on public.projects (published, is_featured);

-- ----------------------------------------------------------------------------
-- 7. Insights / Articles
-- ----------------------------------------------------------------------------
create table if not exists public.article_categories (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  description text,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.articles (
  id uuid primary key default gen_random_uuid(),
  category_id uuid references public.article_categories (id) on delete set null,
  author_id uuid references public.profiles (id) on delete set null,
  author_display_name text,
  title text not null,
  slug text not null unique,
  excerpt text not null,
  content text not null,
  cover_image_url text,
  reading_time_minutes integer not null default 3,
  is_featured boolean not null default false,
  published boolean not null default false,
  published_at timestamptz,
  seo_title text,
  seo_description text,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create index if not exists idx_articles_published_date on public.articles (published, published_at desc);

-- ----------------------------------------------------------------------------
-- 8. Careers, Job Applications & Uploaded Documents
-- ----------------------------------------------------------------------------
create table if not exists public.careers (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  opportunity_type text not null check (
    opportunity_type in ('full_time', 'part_time', 'internship', 'graduate', 'contract')
  ),
  division_slug text,
  location text not null default 'Rwanda / Hybrid',
  summary text not null,
  responsibilities jsonb not null default '[]'::jsonb,
  requirements jsonb not null default '[]'::jsonb,
  is_open boolean not null default false,
  published boolean not null default false,
  closes_at timestamptz,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.uploaded_documents (
  id uuid primary key default gen_random_uuid(),
  bucket_id text not null,
  storage_path text not null unique,
  original_filename text not null,
  mime_type text not null,
  file_size_bytes bigint not null check (file_size_bytes > 0),
  uploaded_by uuid references auth.users (id) on delete set null,
  created_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.job_applications (
  id uuid primary key default gen_random_uuid(),
  career_id uuid not null references public.careers (id) on delete cascade,
  full_name text not null,
  email text not null,
  phone text,
  portfolio_url text,
  cover_note text,
  cv_document_id uuid references public.uploaded_documents (id) on delete set null,
  status public.application_status not null default 'submitted',
  internal_notes text,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create index if not exists idx_job_applications_career_status on public.job_applications (career_id, status);

-- ----------------------------------------------------------------------------
-- 9. Announcements & Website Settings
-- ----------------------------------------------------------------------------
create table if not exists public.announcements (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  message text not null,
  cta_label text,
  cta_href text,
  is_active boolean not null default false,
  starts_at timestamptz,
  ends_at timestamptz,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.website_settings (
  key text primary key,
  value jsonb not null default '{}'::jsonb,
  is_public boolean not null default false,
  updated_by uuid references public.profiles (id) on delete set null,
  updated_at timestamptz not null default timezone('utc', now())
);

-- ----------------------------------------------------------------------------
-- 10. updated_at Triggers
-- ----------------------------------------------------------------------------
do $$
declare
  tbl text;
begin
  foreach tbl in array array[
    'profiles',
    'contact_inquiries',
    'project_inquiries',
    'partnership_inquiries',
    'product_categories',
    'products',
    'project_categories',
    'projects',
    'article_categories',
    'articles',
    'careers',
    'job_applications',
    'announcements',
    'website_settings'
  ]
  loop
    execute format('drop trigger if exists trg_%I_updated_at on public.%I;', tbl, tbl);
    execute format(
      'create trigger trg_%I_updated_at before update on public.%I for each row execute function public.set_updated_at();',
      tbl,
      tbl
    );
  end loop;
end $$;

-- ----------------------------------------------------------------------------
-- 11. Enable Row Level Security (RLS) on All Tables
-- ----------------------------------------------------------------------------
alter table public.profiles enable row level security;
alter table public.user_roles enable row level security;
alter table public.contact_inquiries enable row level security;
alter table public.project_inquiries enable row level security;
alter table public.partnership_inquiries enable row level security;
alter table public.product_categories enable row level security;
alter table public.products enable row level security;
alter table public.project_categories enable row level security;
alter table public.projects enable row level security;
alter table public.article_categories enable row level security;
alter table public.articles enable row level security;
alter table public.careers enable row level security;
alter table public.uploaded_documents enable row level security;
alter table public.job_applications enable row level security;
alter table public.announcements enable row level security;
alter table public.website_settings enable row level security;

-- ----------------------------------------------------------------------------
-- 12. RLS Policies
-- ----------------------------------------------------------------------------

-- Profiles: users read own profile; super_admin manages all
drop policy if exists "profiles_self_select" on public.profiles;
create policy "profiles_self_select" on public.profiles
  for select using (
    auth.uid() = id
    or public.has_any_role(array['super_admin']::public.app_role[])
  );

drop policy if exists "profiles_super_admin_all" on public.profiles;
create policy "profiles_super_admin_all" on public.profiles
  for all using (public.has_any_role(array['super_admin']::public.app_role[]))
  with check (public.has_any_role(array['super_admin']::public.app_role[]));

-- User Roles: read own roles; super_admin manages all
drop policy if exists "user_roles_self_select" on public.user_roles;
create policy "user_roles_self_select" on public.user_roles
  for select using (
    auth.uid() = user_id
    or public.has_any_role(array['super_admin']::public.app_role[])
  );

drop policy if exists "user_roles_super_admin_all" on public.user_roles;
create policy "user_roles_super_admin_all" on public.user_roles
  for all using (public.has_any_role(array['super_admin']::public.app_role[]))
  with check (public.has_any_role(array['super_admin']::public.app_role[]));

-- Inquiries: NO public SELECT/UPDATE/DELETE; public inserts go through validated server API or strict anon insert;
-- BD/Super Admin can view & manage
drop policy if exists "contact_inquiries_admin_manage" on public.contact_inquiries;
create policy "contact_inquiries_admin_manage" on public.contact_inquiries
  for all using (public.has_any_role(array['super_admin', 'bd_admin']::public.app_role[]))
  with check (public.has_any_role(array['super_admin', 'bd_admin']::public.app_role[]));

drop policy if exists "project_inquiries_admin_manage" on public.project_inquiries;
create policy "project_inquiries_admin_manage" on public.project_inquiries
  for all using (public.has_any_role(array['super_admin', 'bd_admin', 'project_manager']::public.app_role[]))
  with check (public.has_any_role(array['super_admin', 'bd_admin', 'project_manager']::public.app_role[]));

drop policy if exists "partnership_inquiries_admin_manage" on public.partnership_inquiries;
create policy "partnership_inquiries_admin_manage" on public.partnership_inquiries
  for all using (public.has_any_role(array['super_admin', 'bd_admin']::public.app_role[]))
  with check (public.has_any_role(array['super_admin', 'bd_admin']::public.app_role[]));

-- Public Catalogues (Products, Projects, Articles, Categories): public read when published
drop policy if exists "product_categories_public_read" on public.product_categories;
create policy "product_categories_public_read" on public.product_categories
  for select using (true);

drop policy if exists "product_categories_admin_manage" on public.product_categories;
create policy "product_categories_admin_manage" on public.product_categories
  for all using (public.has_any_role(array['super_admin', 'content_admin', 'project_manager']::public.app_role[]))
  with check (public.has_any_role(array['super_admin', 'content_admin', 'project_manager']::public.app_role[]));

drop policy if exists "products_public_read" on public.products;
create policy "products_public_read" on public.products
  for select using (
    published = true
    or public.has_any_role(array['super_admin', 'content_admin', 'project_manager']::public.app_role[])
  );

drop policy if exists "products_admin_manage" on public.products;
create policy "products_admin_manage" on public.products
  for all using (public.has_any_role(array['super_admin', 'content_admin', 'project_manager']::public.app_role[]))
  with check (public.has_any_role(array['super_admin', 'content_admin', 'project_manager']::public.app_role[]));

drop policy if exists "project_categories_public_read" on public.project_categories;
create policy "project_categories_public_read" on public.project_categories
  for select using (true);

drop policy if exists "project_categories_admin_manage" on public.project_categories;
create policy "project_categories_admin_manage" on public.project_categories
  for all using (public.has_any_role(array['super_admin', 'content_admin', 'project_manager']::public.app_role[]))
  with check (public.has_any_role(array['super_admin', 'content_admin', 'project_manager']::public.app_role[]));

drop policy if exists "projects_public_read" on public.projects;
create policy "projects_public_read" on public.projects
  for select using (
    published = true
    or public.has_any_role(array['super_admin', 'content_admin', 'project_manager']::public.app_role[])
  );

drop policy if exists "projects_admin_manage" on public.projects;
create policy "projects_admin_manage" on public.projects
  for all using (public.has_any_role(array['super_admin', 'content_admin', 'project_manager']::public.app_role[]))
  with check (public.has_any_role(array['super_admin', 'content_admin', 'project_manager']::public.app_role[]));

drop policy if exists "article_categories_public_read" on public.article_categories;
create policy "article_categories_public_read" on public.article_categories
  for select using (true);

drop policy if exists "article_categories_admin_manage" on public.article_categories;
create policy "article_categories_admin_manage" on public.article_categories
  for all using (public.has_any_role(array['super_admin', 'content_admin']::public.app_role[]))
  with check (public.has_any_role(array['super_admin', 'content_admin']::public.app_role[]));

drop policy if exists "articles_public_read" on public.articles;
create policy "articles_public_read" on public.articles
  for select using (
    published = true
    or public.has_any_role(array['super_admin', 'content_admin']::public.app_role[])
  );

drop policy if exists "articles_admin_manage" on public.articles;
create policy "articles_admin_manage" on public.articles
  for all using (public.has_any_role(array['super_admin', 'content_admin']::public.app_role[]))
  with check (public.has_any_role(array['super_admin', 'content_admin']::public.app_role[]));

-- Careers & Applications
drop policy if exists "careers_public_read" on public.careers;
create policy "careers_public_read" on public.careers
  for select using (
    published = true
    or public.has_any_role(array['super_admin', 'hr_admin']::public.app_role[])
  );

drop policy if exists "careers_admin_manage" on public.careers;
create policy "careers_admin_manage" on public.careers
  for all using (public.has_any_role(array['super_admin', 'hr_admin']::public.app_role[]))
  with check (public.has_any_role(array['super_admin', 'hr_admin']::public.app_role[]));

drop policy if exists "uploaded_documents_hr_admin_manage" on public.uploaded_documents;
create policy "uploaded_documents_hr_admin_manage" on public.uploaded_documents
  for all using (public.has_any_role(array['super_admin', 'hr_admin']::public.app_role[]))
  with check (public.has_any_role(array['super_admin', 'hr_admin']::public.app_role[]));

drop policy if exists "job_applications_hr_admin_manage" on public.job_applications;
create policy "job_applications_hr_admin_manage" on public.job_applications
  for all using (public.has_any_role(array['super_admin', 'hr_admin']::public.app_role[]))
  with check (public.has_any_role(array['super_admin', 'hr_admin']::public.app_role[]));

-- Announcements & Settings
drop policy if exists "announcements_public_read" on public.announcements;
create policy "announcements_public_read" on public.announcements
  for select using (
    (is_active = true and (starts_at is null or starts_at <= timezone('utc', now())) and (ends_at is null or ends_at >= timezone('utc', now())))
    or public.has_any_role(array['super_admin', 'content_admin']::public.app_role[])
  );

drop policy if exists "announcements_admin_manage" on public.announcements;
create policy "announcements_admin_manage" on public.announcements
  for all using (public.has_any_role(array['super_admin', 'content_admin']::public.app_role[]))
  with check (public.has_any_role(array['super_admin', 'content_admin']::public.app_role[]));

drop policy if exists "website_settings_public_read" on public.website_settings;
create policy "website_settings_public_read" on public.website_settings
  for select using (
    is_public = true
    or public.has_any_role(array['super_admin']::public.app_role[])
  );

drop policy if exists "website_settings_super_admin_manage" on public.website_settings;
create policy "website_settings_super_admin_manage" on public.website_settings
  for all using (public.has_any_role(array['super_admin']::public.app_role[]))
  with check (public.has_any_role(array['super_admin']::public.app_role[]));
