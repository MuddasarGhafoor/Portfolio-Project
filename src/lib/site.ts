// src/lib/site.ts
// Server-side access to the CMS content (data.json) plus site-wide helpers.
// Import this only from Server Components: client components should receive
// the slices they need as props so the full JSON never ships to the browser.

import type { Metadata } from 'next';
import rawData from '@/lib/data.json';
import type { FullData, Project } from '@/types';

export const content = rawData as unknown as FullData;

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/$/, '');

export const siteName = content.footer.brand.name || content.hero.name;
export const siteTagline = content.footer.brand.tagline;
export const siteDescription = content.footer.brand.description || content.hero.intro;

export { navLinks } from '@/lib/data';

/** "FURQAN ARSHAD" → "Furqan Arshad"; mixed-case names are left alone. */
export function displayName(name: string): string {
  if (name !== name.toUpperCase()) return name;
  return name
    .toLowerCase()
    .split(/\s+/)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');
}

export function initials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w.charAt(0).toUpperCase())
    .join('');
}

/**
 * Complete per-page metadata. Next.js replaces (not merges) nested objects such
 * as `openGraph`, so each page builds the full set here.
 */
export function pageMetadata({
  title,
  description,
  path,
  image,
  type = 'website',
}: {
  title?: string;
  description: string;
  path: string;
  image?: { url: string; alt: string; width?: number; height?: number };
  type?: 'website' | 'article';
}): Metadata {
  const name = displayName(siteName);
  const fullTitle = title ? `${title} · ${name}` : `${name} — ${siteTagline}`;
  // Fall back to the generated card (src/app/opengraph-image.tsx).
  const og = image ?? { url: '/opengraph-image', alt: `${name} — ${siteTagline}`, width: 1200, height: 630 };
  return {
    ...(title && { title }),
    description,
    alternates: { canonical: path },
    openGraph: {
      type,
      siteName: name,
      locale: 'en_US',
      url: path,
      title: fullTitle,
      description,
      images: [og],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: [og.url],
    },
  };
}

export function getProjects(): Project[] {
  return [...content.projects].sort((a, b) => a.order - b.order);
}

export function getProject(slug: string): Project | undefined {
  return content.projects.find((p) => p.slug === slug);
}

/**
 * Unsplash URLs in the CMS are cropped to 800×600, which looks soft on large or
 * high-density screens. Ask Unsplash for a bigger source at the same aspect
 * ratio; next/image still serves a size that fits the device.
 */
export function hiRes(src: string, width = 1600): string {
  try {
    const url = new URL(src);
    if (url.hostname !== 'images.unsplash.com') return src;
    const w = Number(url.searchParams.get('w'));
    const h = Number(url.searchParams.get('h'));
    if (w && w >= width) return src;
    url.searchParams.set('w', String(width));
    if (w && h) url.searchParams.set('h', String(Math.round((width * h) / w)));
    return url.toString();
  } catch {
    return src;
  }
}

/** Extracts a YouTube video id from embed/watch/short URLs. */
export function youTubeId(url: string): string | null {
  const match = url.match(/(?:youtube(?:-nocookie)?\.com\/(?:embed\/|watch\?v=|shorts\/)|youtu\.be\/)([\w-]{11})/);
  return match ? match[1] : null;
}
