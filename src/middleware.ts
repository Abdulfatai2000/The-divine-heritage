import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Forward pathname in request headers for layout inspection
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set('x-pathname', pathname);

  // Admin route classification
  const isAdminRoute = pathname.startsWith('/admin');
  const isAuthEntryRoute =
    pathname.startsWith('/admin/login') ||
    pathname.startsWith('/admin/forgot-password') ||
    pathname.startsWith('/admin/reset-password');

  const sessionToken = request.cookies.get('tdh_admin_session')?.value;

  // 1. If accessing protected admin routes without session cookie, redirect to login
  if (isAdminRoute && !isAuthEntryRoute) {
    if (!sessionToken) {
      const loginUrl = new URL('/admin/login', request.url);
      loginUrl.searchParams.set('redirect', pathname);
      return NextResponse.redirect(loginUrl);
    }
  }

  // 2. If authenticated administrator visits login or reset routes, redirect to dashboard
  if (isAuthEntryRoute && sessionToken) {
    return NextResponse.redirect(new URL('/admin/dashboard', request.url));
  }

  const response = NextResponse.next({
    request: {
      headers: requestHeaders,
    },
  });

  // Apply enterprise security headers
  response.headers.set('X-Frame-Options', 'DENY');
  response.headers.set('X-Content-Type-Options', 'nosniff');
  response.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
  response.headers.set(
    'Permissions-Policy',
    'camera=(), microphone=(), geolocation=(), browsing-topics=()'
  );

  return response;
}

export const config = {
  matcher: [
    /*
     * Match all request paths except:
     * - _next/static, _next/image, favicon.ico
     * - public asset directories: images, icons, fonts
     */
    '/((?!_next/static|_next/image|favicon.ico|images/|icons/|fonts/).*)',
  ],
};
