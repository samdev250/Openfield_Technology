-- ============================================================================
-- Open Field Technologies — Supabase Storage Buckets & Policies
-- ============================================================================

-- Public media bucket for published product, project, and article visuals
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'public-media',
  'public-media',
  true,
  10485760, -- 10 MB
  array['image/png', 'image/jpeg', 'image/webp', 'image/svg+xml']
)
on conflict (id) do nothing;

-- Private bucket for candidate CVs and confidential career documents
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'career-applications',
  'career-applications',
  false,
  10485760, -- 10 MB
  array[
    'application/pdf',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
  ]
)
on conflict (id) do nothing;

-- Public read on public-media; authorized content/project admins manage uploads
drop policy if exists "public_media_read" on storage.objects;
create policy "public_media_read" on storage.objects
  for select using (bucket_id = 'public-media');

drop policy if exists "public_media_admin_write" on storage.objects;
create policy "public_media_admin_write" on storage.objects
  for all using (
    bucket_id = 'public-media'
    and public.has_any_role(array['super_admin', 'content_admin', 'project_manager']::public.app_role[])
  )
  with check (
    bucket_id = 'public-media'
    and public.has_any_role(array['super_admin', 'content_admin', 'project_manager']::public.app_role[])
  );

-- Career applications bucket: ONLY HR Admin / Super Admin can read or delete;
-- uploads are performed server-side via validated API routes.
drop policy if exists "career_applications_hr_read" on storage.objects;
create policy "career_applications_hr_read" on storage.objects
  for select using (
    bucket_id = 'career-applications'
    and public.has_any_role(array['super_admin', 'hr_admin']::public.app_role[])
  );

drop policy if exists "career_applications_hr_delete" on storage.objects;
create policy "career_applications_hr_delete" on storage.objects
  for delete using (
    bucket_id = 'career-applications'
    and public.has_any_role(array['super_admin', 'hr_admin']::public.app_role[])
  );
