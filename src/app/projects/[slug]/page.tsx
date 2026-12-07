// src/app/projects/[slug]/page.tsx

import ProjectDetail from '@/components/main/ProjectDetail';
import data from '@/lib/data.json';
import { notFound } from 'next/navigation';

interface ProjectPageProps {
  params: {
    slug: string;
  };
}

// Generate static params for all projects
export async function generateStaticParams() {
  return data.projects.map((project) => ({
    slug: project.slug,
  }));
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  // Await params in case it's a promise (Next.js 15+)
  const { slug } = await params;
  
  const project = data.projects.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <main className="min-h-screen">
      <ProjectDetail project={project} />
    </main>
  );
}