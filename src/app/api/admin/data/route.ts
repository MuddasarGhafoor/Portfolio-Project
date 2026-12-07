// src/app/api/admin/data/route.ts

import { NextResponse } from 'next/server';
import data from '@/lib/data.json';

// Serves the current data.json to the admin panel. Access is gated by proxy.ts
// (all /api/admin/* routes require a valid session). Writes go through
// /api/admin/github/sync, which commits the whole document to GitHub.
export async function GET() {
  try {
    return NextResponse.json(data, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      { message: 'Failed to fetch data' },
      { status: 500 }
    );
  }
}
