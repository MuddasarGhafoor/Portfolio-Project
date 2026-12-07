// src/app/(site)/contact/page.tsx

import type { Metadata } from 'next';
import type { IconType } from 'react-icons';
import { LuArrowRight, LuCheck, LuClock, LuMail, LuMapPin, LuPhone } from 'react-icons/lu';
import PageHeader from '@/components/site/PageHeader';
import SectionHeader from '@/components/site/SectionHeader';
import FAQ from '@/components/site/FAQ';
import SocialLinks from '@/components/site/SocialLinks';
import { content, pageMetadata } from '@/lib/site';

export const metadata: Metadata = pageMetadata({
  title: 'Contact',
  description: 'Get in touch about a project, a role or a collaboration.',
  path: '/contact',
});

export default function ContactPage() {
  const { contact, faqs, socialLinks } = content;

  const mailto = `mailto:${contact.email}?subject=${encodeURIComponent('Project inquiry')}`;
  const checklist = [
    'What you want to build and why',
    'Your timeline and any deadlines',
    'A rough budget range',
    'Links to designs, docs or examples',
  ];

  const methods: { icon: IconType; label: string; value: string; href?: string }[] = [
    { icon: LuMail, label: 'Email', value: contact.email, href: `mailto:${contact.email}` },
    { icon: LuPhone, label: 'Phone', value: contact.phone, href: `tel:${contact.phone.replace(/\s+/g, '')}` },
    { icon: LuMapPin, label: 'Location', value: contact.address },
    { icon: LuClock, label: 'Availability', value: contact.responseTime },
  ];

  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Let's build something great together"
        description="Have a project, a role or an idea? Send a short email and I'll get back to you with next steps."
      />

      <section className="pb-20 md:pb-28">
        <div className="container-page grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="flex flex-col gap-4">
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
              {methods.map(({ icon: Icon, label, value, href }) => {
                const inner = (
                  <>
                    <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-line bg-ink/[0.03] text-brand-ink">
                      <Icon size={18} aria-hidden />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-xs text-fg-subtle">{label}</span>
                      <span className="mt-0.5 block truncate font-medium text-fg">{value}</span>
                    </span>
                  </>
                );
                return (
                  <li key={label} className="reveal">
                    {href ? (
                      <a href={href} className="card card-interactive flex items-center gap-4 p-5">
                        {inner}
                      </a>
                    ) : (
                      <div className="card flex items-center gap-4 p-5">{inner}</div>
                    )}
                  </li>
                );
              })}
            </ul>
            <div className="reveal card p-5">
              <p className="text-xs text-fg-subtle">Elsewhere</p>
              <SocialLinks links={socialLinks} className="mt-3" />
            </div>
          </div>

          <div className="reveal card flex flex-col p-6 sm:p-8">
            <h2 className="text-xl font-semibold tracking-tight">Start a conversation</h2>
            <p className="mt-1.5 text-fg-muted">
              The quickest way to reach me is email. A few details up front help me reply with something useful.
            </p>
            <ul className="mt-8 grid gap-3">
              {checklist.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-brand/15 text-brand-ink">
                    <LuCheck size={12} aria-hidden />
                  </span>
                  <span className="text-fg">{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-10 flex flex-col gap-4 border-t border-line pt-8 sm:flex-row sm:items-center sm:justify-between lg:mt-auto">
              <a href={mailto} className="btn btn-primary">
                Email me
                <LuArrowRight size={16} className="arrow" aria-hidden />
              </a>
              <p className="text-sm text-fg-subtle">Opens your email app</p>
            </div>
          </div>
        </div>
      </section>

      {faqs.length > 0 && (
        <section className="section border-t border-line bg-surface/30">
          <div className="container-page grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
            <SectionHeader
              eyebrow="FAQ"
              title="Frequently asked questions"
              description="Quick answers to what people usually ask before we start working together."
            />
            <FAQ items={faqs} />
          </div>
        </section>
      )}
    </>
  );
}
