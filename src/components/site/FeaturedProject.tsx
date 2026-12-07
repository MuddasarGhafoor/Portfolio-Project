// src/components/site/FeaturedProject.tsx

import Image from 'next/image';
import Link from 'next/link';
import { LuArrowRight } from 'react-icons/lu';
import type { Project } from '@/types';
import { hiRes } from '@/lib/site';

export default function FeaturedProject({ project }: { project: Project }) {
  return (
    <article className="reveal card group grid overflow-hidden lg:grid-cols-[1.1fr_1fr]">
      <Link
        href={`/projects/${project.slug}`}
        className="relative block aspect-[16/10] overflow-hidden border-b border-line bg-surface-2 lg:aspect-auto lg:min-h-[26rem] lg:border-b-0 lg:border-r"
        tabIndex={-1}
        aria-hidden
      >
        <Image
          src={hiRes(project.image, 1200)}
          alt=""
          fill
          sizes="(min-width: 1024px) 600px, 100vw"
          className="object-cover transition-transform duration-700 ease-out-expo group-hover:scale-[1.03]"
        />
        <span className="chip absolute left-4 top-4 border-ink/15 bg-bg/70 text-fg backdrop-blur">
          Featured
        </span>
      </Link>

      <div className="flex flex-col p-6 sm:p-8 lg:p-10">
        <p className="flex items-center gap-2 font-mono text-xs text-fg-subtle">
          <span className="text-brand-ink">{project.category}</span>
          <span aria-hidden>·</span>
          <span>{project.year}</span>
        </p>
        <h3 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
          <Link href={`/projects/${project.slug}`} className="transition-colors hover:text-brand-ink">
            {project.title}
          </Link>
        </h3>
        <p className="mt-4 leading-relaxed text-fg-muted">{project.description}</p>

        {project.metrics.length > 0 && (
          <dl className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line">
            {project.metrics.slice(0, 4).map((m) => (
              <div key={m.label} className="flex flex-col gap-0.5 bg-surface p-4">
                <dt className="order-2 text-xs text-fg-muted">{m.label}</dt>
                <dd className="order-1 text-xl font-semibold tracking-tight text-fg">{m.value}</dd>
              </div>
            ))}
          </dl>
        )}

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 lg:mt-auto lg:pt-8">
          <ul className="flex flex-wrap gap-1.5" aria-label="Tech stack">
            {project.techStack.slice(0, 4).map((tech) => (
              <li key={tech} className="chip">
                {tech}
              </li>
            ))}
          </ul>
          <Link href={`/projects/${project.slug}`} className="btn btn-secondary btn-sm">
            Read case study
            <LuArrowRight className="arrow" aria-hidden />
          </Link>
        </div>
      </div>
    </article>
  );
}
