// src/app/api/admin/github/sync/route.ts

import { NextResponse } from 'next/server';
import { updateDataFile } from '@/lib/github';
import { verifyAuth } from '@/lib/auth';

export async function POST(request: Request) {
  try {
    if (!(await verifyAuth())) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
    }

    const data = await request.json();

    await updateDataFile(data);
    
    return NextResponse.json(
      { success: true, message: 'Data synced to GitHub successfully' },
      { status: 200 }
    );
  } catch (error) {
    console.error('GitHub sync error:', error);
    return NextResponse.json(
      { message: 'Failed to sync data to GitHub' },
      { status: 500 }
    );
  }
}