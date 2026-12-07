// src/components/site/ProjectCard.tsx
// Shared by server pages and the client-side project filter.

import Image from 'next/image';
import Link from 'next/link';
import { LuArrowUpRight } from 'react-icons/lu';

export interface ProjectCardData {
  slug: string;
  title: string;
  category: string;
  year: string;
  image: string;
  description: string;
  techStack: string[];
}

export default function ProjectCard({ project }: { project: ProjectCardData }) {
  const extra = project.techStack.length - 3;

  return (
    <Link
      href={`/projects/${project.slug}`}
      className="card card-interactive group flex h-full flex-col overflow-hidden"
    >
      <div className="relative aspect-[16/10] overflow-hidden border-b border-line bg-surface-2">
        <Image
          src={project.image}
          alt=""
          fill
          sizes="(min-width: 1024px) 368px, (min-width: 768px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 ease-out-expo group-hover:scale-[1.04]"
        />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="flex items-center gap-2 font-mono text-xs text-fg-subtle">
          <span className="text-brand-ink">{project.category}</span>
          <span aria-hidden>·</span>
          <span>{project.year}</span>
        </p>
        <h3 className="mt-3 flex items-start justify-between gap-4 text-lg font-semibold leading-snug tracking-tight">
          {project.title}
          <LuArrowUpRight
            aria-hidden
            className="mt-1 shrink-0 text-fg-subtle transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-fg"
          />
        </h3>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-fg-muted">{project.description}</p>
        <ul className="mt-auto flex flex-wrap gap-1.5 pt-5" aria-label="Tech stack">
          {project.techStack.slice(0, 3).map((tech) => (
            <li key={tech} className="chip">
              {tech}
            </li>
          ))}
          {extra > 0 && <li className="chip">+{extra}</li>}
        </ul>
      </div>
    </Link>
  );
}

export function toCardData(p: ProjectCardData): ProjectCardData {
  return {
    slug: p.slug,
    title: p.title,
    category: p.category,
    year: p.year,
    image: p.image,
    description: p.description,
    techStack: p.techStack,
  };
}
