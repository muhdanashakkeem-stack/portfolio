-- Run this in Supabase: SQL Editor > New query.
-- Admin access is enforced strictly by backend app_metadata.role = 'admin' AND MFA (aal2).
-- No admin email, phone number, or WhatsApp number is used or required.

create table if not exists projects (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text not null default '',
  category text not null default '',
  technologies text[] not null default '{}',
  contribution text not null default '',
  image_url text,
  link text,
  published boolean not null default true,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

alter table projects enable row level security;

-- Visitors can read only published projects.
create policy "public read published projects" on projects
  for select using (published = true);

-- Helper: true only for users whose server-set role is 'admin' AND who passed two-step login (aal2).
create or replace function public.is_admin()
returns boolean
language sql
stable
as $$
  select coalesce(auth.jwt() -> 'app_metadata' ->> 'role', '') = 'admin'
     and coalesce(auth.jwt() ->> 'aal', '') = 'aal2';
$$;

-- Only verified admin role accounts with MFA (aal2) can read all, add, edit, or delete.
create policy "admin full access projects" on projects
  for all to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- Public storage bucket for photos and the resume. Anyone can view files.
insert into storage.buckets (id, name, public)
values ('portfolio', 'portfolio', true)
on conflict (id) do nothing;

-- Only verified admin role accounts with MFA (aal2) can upload, replace, or delete files.
create policy "admin manage portfolio files" on storage.objects
  for all to authenticated
  using (bucket_id = 'portfolio' and public.is_admin())
  with check (bucket_id = 'portfolio' and public.is_admin());

-- Starter project. Edit the category if needed.
insert into projects (title, description, category, technologies, contribution, published, sort_order)
values (
  'Automatic Medicine Serve',
  'A self-movable pill dispenser designed to help isolated and bedridden patients, including transplant patients.',
  'IoT',
  array['IoT', 'ESP32 microcontroller'],
  'Worked as a team member in developing the project.',
  true,
  1
);
