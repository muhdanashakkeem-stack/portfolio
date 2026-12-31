# Security Policy & Architecture

This document summarizes the access control, secret management, and key rotation procedures for this Next.js + Supabase portfolio.

## Access Control

- **Who can read**:
  - **Public / Anonymous visitors**: Can read only published rows in `projects` (`published = true`) via Supabase Row Level Security (RLS) and view public files in the `portfolio` storage bucket (project thumbnails and `resume.pdf`).
  - **Admin (`role = 'admin'` + `aal = 'aal2'`)**: Can read all rows in `projects` (including unpublished drafts).
- **Who can write**:
  - **Only an authenticated admin with MFA (`aal2`)** can insert, update, or delete rows in `projects`, or upload/replace/delete files in the `portfolio` storage bucket.
  - Enforced server-side in PostgreSQL via `public.is_admin()` (`supabase/security-v2.sql` and `supabase/schema.sql`), which requires BOTH `auth.jwt() -> 'app_metadata' ->> 'role' = 'admin'` (server-managed, not editable from the browser) AND `auth.jwt() ->> 'aal' = 'aal2'` (TOTP two-step verification).
  - Storage uploads are restricted to `image/jpeg`, `image/png`, `image/webp`, and `application/pdf` with a 5 MB per-file limit.
- **Admin Route Isolation (`middleware.ts`)**:
  - Requests to `/admin` on domains listed in `PUBLIC_HOSTS` return `404 Not found`.
  - Requests on `admin.*` subdomains rewrite to `/admin`.
  - `app/admin/layout.tsx` sets `robots: { index: false, follow: false, nocache: true }`.

## Where Secrets & Keys Live

- **No secret keys are stored in this repository.** Only `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` (the public anon key) are used in client/server code (`lib/supabase.ts`).
- `SUPABASE_SERVICE_ROLE_KEY` / `service_role` must **never** be added to `.env.local`, `NEXT_PUBLIC_*`, or any client/Next.js code in this repo.
- Environment variables are stored locally in `.env.local` (git-ignored) and in Vercel **Project Settings → Environment Variables** for production.
- Public contact variables (`NEXT_PUBLIC_WHATSAPP`, `NEXT_PUBLIC_EMAIL`, `NEXT_PUBLIC_PHONE`) and `PUBLIC_HOSTS` are configured in `.env.local` / Vercel.

## Rotating the Anon Key & Resetting the Admin Password

### Rotate the Supabase Anon Key
1. Open **Supabase Dashboard → Project Settings → API**.
2. Click **Roll** / **Regenerate** on the `anon` (`public`) key (or migrate to the new publishable key).
3. Update `NEXT_PUBLIC_SUPABASE_ANON_KEY` in `.env.local` and **Vercel → Project Settings → Environment Variables**.
4. Redeploy the Vercel project so the new key takes effect.

### Reset the Admin Password
1. Open **Supabase Dashboard → Authentication → Users**.
2. Select your admin user and choose **Send password recovery** (or set a new strong password directly in the dashboard).
3. Ensure **Sign-ups** remain disabled (**Authentication → Providers → Email → Confirm/Disable sign-ups**) and **TOTP MFA** remains enabled (**Authentication → MFA**).
