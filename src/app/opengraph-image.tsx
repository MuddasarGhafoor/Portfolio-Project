// src/app/opengraph-image.tsx
// Generated at build time: the social preview card for every page without its own image.

import { ImageResponse } from 'next/og';
import { content, displayName, siteTagline } from '@/lib/site';

export const alt = `${displayName(content.hero.name)} — ${siteTagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpengraphImage() {
  const name = displayName(content.hero.name);
  const roles = content.hero.roles.slice(0, 3);

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '72px 80px',
          background: '#09090b',
          backgroundImage:
            'radial-gradient(circle at 15% 0%, rgba(139,124,255,0.45), transparent 45%), radial-gradient(circle at 100% 100%, rgba(76,201,240,0.25), transparent 40%)',
          color: '#ededf0',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 14,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: 'linear-gradient(135deg, #8b7cff, #4cc9f0)',
              color: '#09090b',
              fontSize: 24,
              fontWeight: 700,
            }}
          >
            {name
              .split(' ')
              .slice(0, 2)
              .map((w) => w[0])
              .join('')}
          </div>
          <div style={{ fontSize: 26, color: '#a1a1aa' }}>{content.contact.address}</div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: 92, fontWeight: 700, letterSpacing: -3, lineHeight: 1 }}>{name}</div>
          <div style={{ marginTop: 24, fontSize: 38, color: '#b8aeff' }}>{siteTagline}</div>
        </div>

        <div style={{ display: 'flex', gap: 14 }}>
          {roles.map((role) => (
            <div
              key={role}
              style={{
                display: 'flex',
                padding: '10px 22px',
                borderRadius: 999,
                border: '1px solid rgba(255,255,255,0.15)',
                fontSize: 24,
                color: '#d4d4d8',
              }}
            >
              {role}
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  );
}
