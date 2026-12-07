// src/proxy.ts

import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { cookies } from 'next/headers';
import jwt from 'jsonwebtoken';

export async function proxy(request: NextRequest) {
  const path = request.nextUrl.pathname;
  const JWT_SECRET = process.env.JWT_SECRET;

  if (!JWT_SECRET) {
    console.error('JWT_SECRET is not configured in environment variables');
    return NextResponse.next();
  }

  if (path === '/login' || path === '/admin') {
    return NextResponse.redirect(new URL('/admin/login', request.url));
  }

  if (path === '/admin/login' || path.startsWith('/api/admin/auth')) {
    return NextResponse.next();
  }

  if (path.startsWith('/admin') || path.startsWith('/api/admin')) {
    const cookieStore = await cookies();
    const token = cookieStore.get('admin_token');

    if (!token) {
      return NextResponse.redirect(new URL('/admin/login', request.url));
    }

    try {
      jwt.verify(token.value, JWT_SECRET);
      return NextResponse.next();
    } catch (error) {
      return NextResponse.redirect(new URL('/admin/login', request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/admin/:path*', '/api/admin/:path*', '/login', '/admin'],
};