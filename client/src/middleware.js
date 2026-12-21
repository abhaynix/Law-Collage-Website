import { NextResponse } from 'next/server';

export function middleware(request) {
  // Get the pathname from the URL
  const { pathname } = request.nextUrl;

  // Check if the path starts with /admin but is not /admin/login
  if (pathname.startsWith('/admin') && pathname !== '/admin/login') {
    // Cheap presence check for the HttpOnly session cookie. The server validates the session on every
    // API call, and admin pages confirm it with GET /api/admin/me before rendering.
    const session = request.cookies.get('adminSession')?.value;

    // If no session cookie is found, redirect to the login page
    if (!session) {
      return NextResponse.redirect(new URL('/admin/login', request.url));
    }
  }

  // Continue with the request if authorized or not an admin route
  return NextResponse.next();
}

// Configure the middleware to run only on admin routes
export const config = {
  matcher: '/admin/:path*',
}; 