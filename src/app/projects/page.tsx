// src/app/projects/page.tsx

import ProjectsPage from '@/components/main/ProjectsSection';
import data from '@/lib/data.json';

export default function Projects() {
  return (
    <main className="min-h-screen">
      <ProjectsPage projects={data.projects} />
    </main>
  );
}