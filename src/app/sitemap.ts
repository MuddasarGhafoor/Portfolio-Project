// src/app/sitemap.ts

import type { MetadataRoute } from 'next';
import { getProjects, siteUrl } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const pages = ['', '/about', '/projects', '/contact'].map((path) => ({
    url: `${siteUrl}${path}`,
    lastModified,
    changeFrequency: 'monthly' as const,
    priority: path === '' ? 1 : 0.8,
  }));

  const projects = getProjects().map((project) => ({
    url: `${siteUrl}/projects/${project.slug}`,
    lastModified,
    changeFrequency: 'yearly' as const,
    priority: 0.6,
  }));

  return [...pages, ...projects];
}
