// src/lib/auth.ts

import { cookies } from 'next/headers';
import jwt from 'jsonwebtoken';

/**
 * Verify the admin session cookie inside a route handler.
 *
 * The `proxy.ts` edge check already blocks unauthenticated requests to
 * `/api/admin/*`, but re-verifying in the handler is cheap defense-in-depth so
 * that a proxy misconfiguration can never expose a mutating endpoint.
 *
 * @returns the decoded JWT payload, or `null` when the request is not authenticated.
 */
export async function verifyAuth(): Promise<jwt.JwtPayload | null> {
  const JWT_SECRET = process.env.JWT_SECRET;
  if (!JWT_SECRET) return null;

  const cookieStore = await cookies();
  const token = cookieStore.get('admin_token');
  if (!token) return null;

  try {
    return jwt.verify(token.value, JWT_SECRET) as jwt.JwtPayload;
  } catch {
    return null;
  }
}
