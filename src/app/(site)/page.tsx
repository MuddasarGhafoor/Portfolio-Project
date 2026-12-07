// src/app/(site)/page.tsx

import Link from 'next/link';
import { LuArrowRight } from 'react-icons/lu';
import Hero from '@/components/site/Hero';
import Stats from '@/components/site/Stats';
import SectionHeader from '@/components/site/SectionHeader';
import FeaturedProject from '@/components/site/FeaturedProject';
import ProjectCard from '@/components/site/ProjectCard';
import Services from '@/components/site/Services';
import Testimonials from '@/components/site/Testimonials';
import CallToAction from '@/components/site/CallToAction';
import { content, displayName, getProjects, siteDescription, siteTagline, siteUrl } from '@/lib/site';

export default function HomePage() {
  const [featured, ...others] = getProjects();
  const { hero, socialLinks, contact, services, testimonials } = content;

  const personJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: displayName(hero.name),
    jobTitle: siteTagline,
    description: siteDescription,
    url: siteUrl,
    image: new URL(hero.profileImage, siteUrl).toString(),
    email: `mailto:${contact.email}`,
    address: { '@type': 'PostalAddress', addressLocality: contact.address },
    knowsAbout: content.about.focusAreas,
    sameAs: socialLinks.map((s) => s.url),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd).replace(/</g, '\\u003c') }}
      />

      <Hero />
      <Stats />

      {featured && (
        <section className="section" aria-labelledby="work-heading">
          <div className="container-page">
            <SectionHeader
              eyebrow="Selected work"
              title={<span id="work-heading">Featured projects</span>}
              description="A few recent builds across AI, data and full-stack engineering, each with measurable results."
              action={
                <Link href="/projects" className="btn btn-secondary btn-sm">
                  All projects
                  <LuArrowRight className="arrow" aria-hidden />
                </Link>
              }
            />
            <div className="mt-12 space-y-4">
              <FeaturedProject project={featured} />
              {others.length > 0 && (
                <ul className="grid gap-4 md:grid-cols-2">
                  {others.slice(0, 2).map((project) => (
                    <li key={project.slug} className="reveal">
                      <ProjectCard project={project} />
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </section>
      )}

      <section className="section border-t border-line bg-surface/30" aria-labelledby="services-heading">
        <div className="container-page">
          <SectionHeader
            eyebrow="Services"
            title={<span id="services-heading">How I can help</span>}
            description="From the first model prototype to production infrastructure, end-to-end engineering for products that need to be smart and reliable."
          />
          <div className="mt-12">
            <Services services={services} />
          </div>
        </div>
      </section>

      {testimonials.length > 0 && (
        <section className="section" aria-labelledby="testimonials-heading">
          <div className="container-page">
            <SectionHeader
              eyebrow="Testimonials"
              title={<span id="testimonials-heading">What clients say</span>}
              action={
                <Link href="/about#testimonials" className="btn btn-secondary btn-sm">
                  Read more
                  <LuArrowRight className="arrow" aria-hidden />
                </Link>
              }
            />
            <div className="mt-12">
              <Testimonials items={testimonials.slice(0, 3)} />
            </div>
          </div>
        </section>
      )}

      <CallToAction />
    </>
  );
}
