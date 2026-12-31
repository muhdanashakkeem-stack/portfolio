import { NextResponse, type NextRequest } from 'next/server';

// PUBLIC_HOSTS: comma-separated public domains, e.g. "www.yourdomain.com,yourdomain.com".
// The admin page is never served on those hosts.
const PUBLIC_HOSTS = (process.env.PUBLIC_HOSTS ?? '')
  .split(',')
  .map((h) => h.trim().toLowerCase())
  .filter(Boolean);

export function middleware(req: NextRequest) {
  const rawHost = req.headers.get('host') ?? '';
  const host = rawHost.split(':')[0].toLowerCase();
  const url = req.nextUrl.clone();
  const isAdminHost = host.startsWith('admin.');
  const isAdminPath = url.pathname.startsWith('/admin');

  let res: NextResponse;
  if (PUBLIC_HOSTS.includes(host) && isAdminPath) {
    res = new NextResponse('Not found', { status: 404 });
  } else if (isAdminHost && !isAdminPath) {
    url.pathname = url.pathname === '/' ? '/admin' : `/admin${url.pathname}`;
    res = NextResponse.rewrite(url);
  } else {
    res = NextResponse.next();
  }

  res.headers.set('X-Frame-Options', 'DENY');
  res.headers.set('X-Content-Type-Options', 'nosniff');
  res.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.headers.set('Strict-Transport-Security', 'max-age=63072000; includeSubDomains');
  return res;
}

export const config = {
  matcher: ['/((?!_next|favicon.ico|.*\\..*).*)'],
};
