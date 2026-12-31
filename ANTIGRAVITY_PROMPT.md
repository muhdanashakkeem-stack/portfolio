# Prompt for Google Antigravity

You are working in a Next.js 14 + TypeScript + Tailwind + Supabase portfolio project.
Goal: make the admin area secure and confirm the public site cannot change content.

Do the following, in order, and show me each change as a diff:

1. Read `supabase/security-v2.sql`. Confirm every write policy uses `public.is_admin()`, and that `is_admin()` requires BOTH `app_metadata.role = 'admin'` AND `aal = 'aal2'` (MFA). Remove any remaining email-based rule.
2. Read `middleware.ts`. Confirm `/admin` returns 404 on the hosts in `PUBLIC_HOSTS` and that `admin.` hosts rewrite to `/admin`.
3. Read `components/MfaGate.tsx` and `app/admin/page.tsx`. Confirm the dashboard is not rendered without the admin role and without MFA. Confirm no secret keys (service_role) appear anywhere in the code. Only `NEXT_PUBLIC_SUPABASE_ANON_KEY` is allowed.
4. Search the whole project for `service_role`, `SUPABASE_SERVICE`, `console.log` of tokens, and hard-coded passwords. Report any findings.
5. Run `npm install`, `npx tsc --noEmit`, and `npm run build`. Fix any type or build errors without weakening security.
6. Add a short SECURITY.md listing: who can read, who can write, where secrets live, and how to rotate the anon key and reset the admin password.
7. Do not add public sign-up, do not make any table writable by anonymous users, and do not remove RLS.

Report at the end: what changed, what still needs me to do manually in the Supabase dashboard (disable sign-ups, enable TOTP, rotate password), and any risks left.
