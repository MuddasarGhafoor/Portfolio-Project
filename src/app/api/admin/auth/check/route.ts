// src/app/api/admin/auth/check/route.ts

import { NextResponse } from 'next/server';
import jwt from 'jsonwebtoken';
import { cookies } from 'next/headers';

export async function GET() {
  try {
    const JWT_SECRET = process.env.JWT_SECRET;
    if (!JWT_SECRET) {
      console.error('JWT_SECRET is not configured');
      return NextResponse.json(
        { authenticated: false },
        { status: 401 }
      );
    }

    const cookieStore = await cookies();
    const token = cookieStore.get('admin_token');

    if (!token) {
      return NextResponse.json(
        { authenticated: false },
        { status: 401 }
      );
    }

    // Verify token
    const decoded = jwt.verify(token.value, JWT_SECRET) as jwt.JwtPayload;

    // Remaining lifetime (seconds) so the client timer can sync to the JWT.
    const expiresIn =
      typeof decoded.exp === 'number'
        ? Math.max(0, decoded.exp - Math.floor(Date.now() / 1000))
        : undefined;

    return NextResponse.json(
      { authenticated: true, user: decoded, expiresIn },
      { status: 200 }
    );

  } catch (error) {
    return NextResponse.json(
      { authenticated: false },
      { status: 401 }
    );
  }
}