# Muhammed Anas Hakkeem: Portfolio and Admin

Next.js (App Router) + TypeScript + Tailwind CSS + Supabase.

- Public site: `www.yourdomain.com` (read-only, shows published projects)
- Admin panel: `admin.yourdomain.com` (login required, all edits)

## 1. Set up Supabase
1. Create a project at supabase.com.
2. Disable public sign-ups under Authentication > Providers > Email and enable TOTP MFA under Authentication > MFA.
3. Run `supabase/schema.sql` and `supabase/security-v2.sql` in SQL Editor. Admin write access is enforced strictly by the backend role (`app_metadata.role = 'admin'`) and MFA (`aal2`) — no admin email, phone, or WhatsApp number is stored in the codebase.
4. Assign `{"role": "admin"}` in `raw_app_meta_data` for your predefined administrator user UUID in the Supabase SQL Editor (see commented example in `supabase/security-v2.sql`).
5. Settings > API: copy the Project URL and the **anon public** key.

## 2. Run locally
```bash
npm install
cp .env.example .env.local   # fill in your values, anon key only
npm run dev
```
Public site: http://localhost:3000. Admin: http://localhost:3000/admin.

## 3. Deploy (free tier: Vercel Hobby)
1. Push this folder to GitHub.
2. Import the repo at vercel.com and add the same environment variables from `.env.example`.
3. Project > Settings > Domains: add `www.yourdomain.com` and `admin.yourdomain.com`.
4. At your domain registrar, add the DNS records Vercel shows (CNAME for `www` and `admin`).
5. Redirect the bare `yourdomain.com` to `www` if you want.

`middleware.ts` sends `admin.` requests to the `/admin` page automatically.

## Limits to know
- Vercel Hobby and Supabase free tier are fine for a personal portfolio. Supabase free projects pause after a long period of inactivity; open the dashboard to wake them.
- Security is enforced by Row Level Security in `schema.sql`, not by the admin page alone.

## Not yet included
Profile, qualifications, photos, social links, skills and experience editors are planned next. Projects, project images and the resume are fully managed.
