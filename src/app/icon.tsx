// src/app/icon.tsx
// Favicon generated at build time from the name in data.json, so it always matches the site.

import { ImageResponse } from 'next/og';
import { content, initials } from '@/lib/site';

export const size = { width: 64, height: 64 };
export const contentType = 'image/png';

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          borderRadius: 16,
          background: 'linear-gradient(135deg, #8b7cff, #4cc9f0)',
          color: '#09090b',
          fontSize: 30,
          fontWeight: 700,
          letterSpacing: -1,
          fontFamily: 'sans-serif',
        }}
      >
        {initials(content.hero.name)}
      </div>
    ),
    size,
  );
}
