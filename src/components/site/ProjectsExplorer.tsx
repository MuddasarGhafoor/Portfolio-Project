// src/components/site/ProjectsExplorer.tsx

'use client';

import { useMemo, useState } from 'react';
import ProjectCard, { type ProjectCardData } from './ProjectCard';

export default function ProjectsExplorer({ projects }: { projects: ProjectCardData[] }) {
  const [category, setCategory] = useState('All');

  const categories = useMemo(() => {
    const counts = new Map<string, number>();
    for (const p of projects) counts.set(p.category, (counts.get(p.category) ?? 0) + 1);
    return [['All', projects.length] as const, ...counts.entries()];
  }, [projects]);

  const visible = category === 'All' ? projects : projects.filter((p) => p.category === category);

  return (
    <div>
      <div role="group" aria-label="Filter projects by category" className="flex flex-wrap gap-2">
        {categories.map(([name, count]) => {
          const active = name === category;
          return (
            <button
              key={name}
              type="button"
              onClick={() => setCategory(name)}
              aria-pressed={active}
              className={`inline-flex h-9 items-center gap-2 rounded-full border px-4 text-sm transition-colors ${
                active
                  ? 'border-fg bg-fg text-bg'
                  : 'border-line bg-white/[0.02] text-fg-muted hover:border-line-strong hover:text-fg'
              }`}
            >
              {name}
              <span className={`font-mono text-xs ${active ? 'text-bg/60' : 'text-fg-subtle'}`}>{count}</span>
            </button>
          );
        })}
      </div>

      <p className="sr-only" aria-live="polite">
        Showing {visible.length} {visible.length === 1 ? 'project' : 'projects'}
      </p>

      <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((project) => (
          <li key={project.slug} className="animate-fade-up">
            <ProjectCard project={project} />
          </li>
        ))}
      </ul>
    </div>
  );
}
