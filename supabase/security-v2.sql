-- SECURITY UPGRADE: backend role-based access + two-step login (MFA) required for every write.
-- No admin email, phone number, or WhatsApp number is required or stored here.

-- 1. Helper: true only for users whose server-set role is 'admin' AND who passed two-step login (aal2).
create or replace function public.is_admin()
returns boolean
language sql
stable
as $$
  select coalesce(auth.jwt() -> 'app_metadata' ->> 'role', '') = 'admin'
     and coalesce(auth.jwt() ->> 'aal', '') = 'aal2';
$$;

-- 2. Replace any older policies with role + MFA backend authorization.
drop policy if exists "admin full access projects" on projects;
create policy "admin full access projects" on projects
  for all to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "admin manage portfolio files" on storage.objects;
create policy "admin manage portfolio files" on storage.objects
  for all to authenticated
  using (bucket_id = 'portfolio' and public.is_admin())
  with check (bucket_id = 'portfolio' and public.is_admin());

-- 3. Limit what can be uploaded: images and PDF only, 5 MB max per file.
update storage.buckets
set file_size_limit = 5242880,
    allowed_mime_types = array['image/jpeg', 'image/png', 'image/webp', 'application/pdf']
where id = 'portfolio';

-- 4. Grant the backend admin role to the predefined administrator user ID (UUID from Supabase Auth):
-- update auth.users
-- set raw_app_meta_data = coalesce(raw_app_meta_data, '{}'::jsonb) || '{"role": "admin"}'::jsonb
-- where id = '<ADMIN_USER_UUID>';
