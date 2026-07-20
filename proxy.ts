import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export const proxy = (request: NextRequest) => {
    const { pathname } = request.nextUrl;

    // Check if the route is under /admin
    if (pathname.startsWith('/admin')) {
        // Allow access to the login page
        if (pathname === '/admin/login') {
            return NextResponse.next();
        }

        // Check for the admin session cookie
        const sessionCookie = request.cookies.get('admin_session');

        // If no session exists, redirect to the login page
        if (!sessionCookie?.value) {
            const loginUrl = new URL('/admin/login', request.url);
            return NextResponse.redirect(loginUrl);
        }
    }

    return NextResponse.next();
};

export const config = {
    // Apply this proxy to all /admin routes
    matcher: ['/admin/:path*'],
};
