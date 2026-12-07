// src/app/(site)/projects/page.tsx

import type { Metadata } from 'next';
import PageHeader from '@/components/site/PageHeader';
import ProjectsExplorer from '@/components/site/ProjectsExplorer';
import CallToAction from '@/components/site/CallToAction';
import { toCardData } from '@/components/site/ProjectCard';
import { getProjects, pageMetadata } from '@/lib/site';

const description =
  'Case studies across AI/ML, cloud and mobile: the problem, the approach and the measurable outcome.';

export const metadata: Metadata = pageMetadata({ title: 'Projects', description, path: '/projects' });

export default function ProjectsPage() {
  const projects = getProjects().map(toCardData);

  return (
    <>
      <PageHeader eyebrow="Projects" title="Selected work" description={description} />
      <section className="pb-20 md:pb-28">
        <div className="container-page">
          <ProjectsExplorer projects={projects} />
        </div>
      </section>
      <CallToAction />
    </>
  );
}
