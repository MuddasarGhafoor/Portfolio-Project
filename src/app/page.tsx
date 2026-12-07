// src/app/page.tsx

import Hero from '@/components/main/Hero';
import FeaturedProject from '@/components/main/FeaturedProject';
import FeaturedService from '@/components/main/FeaturedService';
import data from '@/lib/data.json';

export default function Home() {
  const featuredProject = data.projects.find((p) => p.order === 1) || data.projects[0];
  const featured = data.services.find((s) => s.featured) || data.services[0];

  return (
    <main className="min-h-screen">
      <Hero />
      <FeaturedProject project={featuredProject} />
      <FeaturedService service={featured} />
    </main>
  );
}