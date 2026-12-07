// src/app/(site)/projects/[slug]/page.tsx

import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { FaGithub } from 'react-icons/fa6';
import { LuArrowLeft, LuArrowRight, LuArrowUpRight } from 'react-icons/lu';
import VideoEmbed from '@/components/site/VideoEmbed';
import CallToAction from '@/components/site/CallToAction';
import { getProject, getProjects, hiRes, pageMetadata, youTubeId } from '@/lib/site';

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return getProjects().map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};

  return pageMetadata({
    title: project.title,
    description: project.description,
    path: `/projects/${project.slug}`,
    type: 'article',
    image: { url: hiRes(project.image, 1200), alt: project.title },
  });
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="reveal">
      <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">{title}</h2>
      <p className="mt-4 text-[1.0625rem] leading-[1.8] text-fg-muted">{children}</p>
    </section>
  );
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const all = getProjects();
  const index = all.findIndex((p) => p.slug === project.slug);
  const prev = all[(index - 1 + all.length) % all.length];
  const next = all[(index + 1) % all.length];

  const gallery = (project.images ?? []).filter((img) => img && img !== project.image);

  return (
    <>
      <article>
        {/* Header */}
        <header className="relative overflow-hidden pt-28 md:pt-36">
          <div aria-hidden className="bg-grid pointer-events-none absolute inset-0" />
          <div aria-hidden className="glow -top-40 left-1/2 h-80 w-[36rem] -translate-x-1/2 bg-brand/40" />
          <div className="container-page relative">
            <Link
              href="/projects"
              className="group inline-flex items-center gap-2 text-sm text-fg-muted transition-colors hover:text-fg"
            >
              <LuArrowLeft className="transition-transform group-hover:-translate-x-0.5" aria-hidden />
              All projects
            </Link>

            <div className="mt-8 flex flex-wrap items-center gap-2">
              <span className="chip border-brand/30 bg-brand/10 text-brand-ink">{project.category}</span>
              <span className="chip">{project.year}</span>
            </div>
            <h1 className="mt-5 max-w-4xl text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
              {project.title}
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-fg-muted">{project.description}</p>

            {(project.demoUrl || project.githubUrl) && (
              <div className="mt-8 flex flex-wrap gap-3">
                {project.demoUrl && (
                  <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                    Live demo
                    <LuArrowUpRight aria-hidden />
                  </a>
                )}
                {project.githubUrl && (
                  <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
                    <FaGithub aria-hidden />
                    Source code
                  </a>
                )}
              </div>
            )}

            <div className="relative mt-12 aspect-[16/9] overflow-hidden rounded-2xl border border-line bg-surface md:mt-16">
              <Image
                src={hiRes(project.image)}
                alt={project.title}
                fill
                preload
                sizes="(min-width: 1152px) 1088px, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </header>

        {/* Metrics */}
        {project.metrics.length > 0 && (
          <div className="container-page mt-4">
            <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line lg:grid-cols-4">
              {project.metrics.map((m) => (
                <div key={m.label} className="flex flex-col gap-1 bg-surface p-6">
                  <dt className="order-2 text-sm text-fg-muted">{m.label}</dt>
                  <dd className="order-1 text-3xl font-semibold tracking-tight text-gradient">{m.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        )}

        {/* Body */}
        <div className="container-page grid gap-12 py-16 md:py-24 lg:grid-cols-[1fr_18rem] lg:gap-16">
          <div className="space-y-12">
            <Block title="Overview">{project.fullDescription}</Block>
            <Block title="The challenge">{project.problem}</Block>
            <Block title="The solution">{project.solution}</Block>
          </div>

          <aside className="lg:sticky lg:top-24 lg:self-start">
            <div className="card p-6">
              <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-fg-subtle">Tech stack</h2>
              <ul className="mt-4 flex flex-wrap gap-1.5">
                {project.techStack.map((tech) => (
                  <li key={tech} className="chip text-fg">
                    {tech}
                  </li>
                ))}
              </ul>
              <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-line pt-6 text-sm">
                <div>
                  <dt className="text-fg-subtle">Category</dt>
                  <dd className="mt-1 text-fg">{project.category}</dd>
                </div>
                <div>
                  <dt className="text-fg-subtle">Year</dt>
                  <dd className="mt-1 text-fg">{project.year}</dd>
                </div>
              </dl>
            </div>
          </aside>
        </div>

        {/* Gallery */}
        {gallery.length > 0 && (
          <section className="container-page pb-16 md:pb-24" aria-labelledby="gallery-heading">
            <h2 id="gallery-heading" className="text-xl font-semibold tracking-tight sm:text-2xl">
              Gallery
            </h2>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2">
              {gallery.map((img, i) => (
                <li
                  key={img}
                  className="reveal relative aspect-[4/3] overflow-hidden rounded-2xl border border-line bg-surface"
                >
                  <Image
                    src={hiRes(img, 1200)}
                    alt={`${project.title}: screenshot ${i + 1}`}
                    fill
                    sizes="(min-width: 640px) 50vw, 100vw"
                    className="object-cover"
                  />
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Video */}
        {project.video && (
          <section className="container-page pb-16 md:pb-24" aria-labelledby="video-heading">
            <h2 id="video-heading" className="text-xl font-semibold tracking-tight sm:text-2xl">
              Demo
            </h2>
            <div className="mt-6">
              <VideoEmbed src={project.video} title={`${project.title}: demo video`} youTubeId={youTubeId(project.video)} />
            </div>
          </section>
        )}
      </article>

      {/* Prev / next */}
      {all.length > 1 && (
        <nav aria-label="More projects" className="container-page pb-20 md:pb-28">
          <div className="grid gap-4 border-t border-line pt-10 sm:grid-cols-2">
            <Link href={`/projects/${prev.slug}`} className="card card-interactive group p-6">
              <span className="flex items-center gap-2 font-mono text-xs text-fg-subtle">
                <LuArrowLeft className="transition-transform group-hover:-translate-x-0.5" aria-hidden />
                Previous
              </span>
              <span className="mt-2 block font-medium text-fg">{prev.title}</span>
            </Link>
            <Link href={`/projects/${next.slug}`} className="card card-interactive group p-6 sm:text-right">
              <span className="flex items-center gap-2 font-mono text-xs text-fg-subtle sm:justify-end">
                Next
                <LuArrowRight className="transition-transform group-hover:translate-x-0.5" aria-hidden />
              </span>
              <span className="mt-2 block font-medium text-fg">{next.title}</span>
            </Link>
          </div>
        </nav>
      )}

      <CallToAction />
    </>
  );
}
