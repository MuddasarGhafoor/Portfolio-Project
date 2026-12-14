// src/lib/site.ts
// Site content (edit src/lib/data.json) plus site-wide helpers.
// Import this only from Server Components: client components should receive
// the slices they need as props so the full JSON never ships to the browser.

import type { Metadata } from 'next';
import rawData from '@/lib/data.json';
import type { FullData, Project } from '@/types';

// Typed so a missing or misspelled field in data.json fails the build.
export const content: FullData = rawData;

// The public address, used for canonical URLs, the sitemap and social cards. On Vercel it picks up
// the production domain by itself; set NEXT_PUBLIC_SITE_URL to use another one.
const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL;
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || (vercelUrl ? `https://${vercelUrl}` : 'http://localhost:3000')
).replace(/\/$/, '');

export const siteName = content.footer.brand.name || content.hero.name;
export const siteTagline = content.footer.brand.tagline;
export const siteDescription = content.footer.brand.description || content.hero.intro;

export const navLinks = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '/about' },
  { name: 'Projects', href: '/projects' },
  { name: 'Contact', href: '/contact' },
];

/** "ALEX MORGAN" → "Alex Morgan"; mixed-case names are left alone. */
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

/** Extracts a YouTube video id from embed/watch/short URLs. */
export function youTubeId(url: string): string | null {
  const match = url.match(/(?:youtube(?:-nocookie)?\.com\/(?:embed\/|watch\?v=|shorts\/)|youtu\.be\/)([\w-]{11})/);
  return match ? match[1] : null;
}
