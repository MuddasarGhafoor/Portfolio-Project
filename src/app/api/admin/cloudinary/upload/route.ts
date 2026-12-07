// src/app/api/admin/cloudinary/upload/route.ts

import { NextResponse } from 'next/server';
import { uploadImage } from '@/lib/cloudinary';
import { verifyAuth } from '@/lib/auth';

// 10 MB upload ceiling and an image-only allow list. Videos are never uploaded
// here — project videos are stored as YouTube URLs in data.json.
const MAX_BYTES = 10 * 1024 * 1024;
const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/svg+xml'];

export async function POST(request: Request) {
  try {
    if (!(await verifyAuth())) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
    }

    const formData = await request.formData();
    const file = formData.get('file') as File | null;
    const folder = (formData.get('folder') as string) || 'portfolio';

    if (!file) {
      return NextResponse.json({ message: 'No file provided' }, { status: 400 });
    }

    if (!ALLOWED_TYPES.includes(file.type)) {
      return NextResponse.json(
        { message: 'Unsupported file type. Upload a JPG, PNG, WEBP, GIF or SVG image.' },
        { status: 415 }
      );
    }

    if (file.size > MAX_BYTES) {
      return NextResponse.json(
        { message: 'File too large. Maximum size is 10 MB.' },
        { status: 413 }
      );
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    const result = (await uploadImage(buffer, folder)) as {
      secure_url: string;
      public_id: string;
    };

    return NextResponse.json(
      {
        success: true,
        url: result.secure_url,
        publicId: result.public_id,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Upload error:', error);
    return NextResponse.json({ message: 'Failed to upload file' }, { status: 500 });
  }
}
