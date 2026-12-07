// src/app/(site)/about/page.tsx

import type { Metadata } from 'next';
import Link from 'next/link';
import { LuArrowRight, LuAward, LuBriefcase, LuCheck, LuClock, LuGraduationCap, LuMail, LuMapPin } from 'react-icons/lu';
import PageHeader from '@/components/site/PageHeader';
import SectionHeader from '@/components/site/SectionHeader';
import Stats from '@/components/site/Stats';
import Timeline from '@/components/site/Timeline';
import Testimonials from '@/components/site/Testimonials';
import CallToAction from '@/components/site/CallToAction';
import { content, pageMetadata } from '@/lib/site';

export const metadata: Metadata = pageMetadata({
  title: 'About',
  description: content.about.subtitle,
  path: '/about',
});

export default function AboutPage() {
  const { about, contact, journey, testimonials, services } = content;
  const toolkit = [...new Set(services.flatMap((s) => s.techStack))];

  return (
    <>
      <PageHeader eyebrow={about.title} title={about.subtitle} />

      {/* Story */}
      <section className="pb-20 md:pb-28">
        <div className="container-page grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
          <div className="reveal prose-body">
            {about.paragraphs.map((p, i) => (
              <p key={i} className={i === 0 ? 'text-lg text-fg sm:text-xl sm:leading-relaxed' : ''}>
                {p}
              </p>
            ))}
            <div className="flex flex-wrap gap-3 pt-4">
              <Link href="/projects" className="btn btn-primary">
                See my work
                <LuArrowRight className="arrow" aria-hidden />
              </Link>
              <Link href="/contact" className="btn btn-secondary">
                Get in touch
              </Link>
            </div>
          </div>

          <aside className="space-y-4">
            <div className="reveal card p-6 sm:p-7">
              <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-fg-subtle">Focus areas</h2>
              <ul className="mt-5 space-y-3">
                {about.focusAreas.map((area) => (
                  <li key={area} className="flex items-start gap-3 text-[15px] text-fg">
                    <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-brand/15 text-brand-ink">
                      <LuCheck size={12} aria-hidden />
                    </span>
                    {area}
                  </li>
                ))}
              </ul>
            </div>
            <dl className="reveal card grid gap-4 p-6 text-sm sm:p-7">
              <div>
                <dt className="sr-only">Location</dt>
                <dd className="flex items-center gap-3 text-fg-muted">
                  <LuMapPin className="shrink-0 text-fg-subtle" aria-hidden />
                  {contact.address}
                </dd>
              </div>
              <div>
                <dt className="sr-only">Email</dt>
                <dd className="flex items-center gap-3">
                  <LuMail className="shrink-0 text-fg-subtle" aria-hidden />
                  <a href={`mailto:${contact.email}`} className="link-underline text-fg-muted hover:text-fg">
                    {contact.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="sr-only">Response time</dt>
                <dd className="flex items-center gap-3 text-fg-muted">
                  <LuClock className="shrink-0 text-fg-subtle" aria-hidden />
                  {contact.responseTime}
                </dd>
              </div>
            </dl>
          </aside>
        </div>
      </section>

      <Stats />

      {/* Achievements */}
      {about.achievements.length > 0 && (
        <section className="section">
          <div className="container-page">
            <SectionHeader eyebrow="Recognition" title="Achievements" />
            <ul className="mt-12 grid gap-4 sm:grid-cols-2">
              {about.achievements.map((a) => (
                <li key={a.id} className="reveal card card-interactive flex gap-5 p-6 sm:p-7">
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-line bg-white/[0.03] text-brand-ink">
                    <LuAward size={20} aria-hidden />
                  </span>
                  <div>
                    <h3 className="font-semibold tracking-tight">{a.name}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-fg-muted">{a.description}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* Journey */}
      <section className="section border-t border-line bg-surface/30">
        <div className="container-page">
          <SectionHeader eyebrow="Journey" title="Experience & education" />
          <div className="mt-12 grid gap-4 lg:grid-cols-2">
            <Timeline title="Experience" icon={LuBriefcase} items={journey.experience} />
            <Timeline title="Education" icon={LuGraduationCap} items={journey.education} />
          </div>
        </div>
      </section>

      {/* Toolkit */}
      {toolkit.length > 0 && (
        <section className="section">
          <div className="container-page">
            <SectionHeader eyebrow="Toolkit" title="Technologies I work with" />
            <ul className="reveal mt-10 flex flex-wrap gap-2">
              {toolkit.map((tech) => (
                <li key={tech} className="chip px-3.5 py-1.5 text-sm text-fg">
                  {tech}
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {testimonials.length > 0 && (
        <section id="testimonials" className="section border-t border-line">
          <div className="container-page">
            <SectionHeader eyebrow="Testimonials" title="Kind words from clients" />
            <div className="mt-12">
              <Testimonials items={testimonials} />
            </div>
          </div>
        </section>
      )}

      <CallToAction />
    </>
  );
}
