// src/components/site/CallToAction.tsx

import Link from 'next/link';
import { LuArrowRight, LuMail } from 'react-icons/lu';
import { content } from '@/lib/site';

export default function CallToAction() {
  const { contact } = content;

  return (
    <section className="section pt-0 md:pt-0">
      <div className="container-page">
        <div className="reveal card relative overflow-hidden px-6 py-14 text-center sm:px-12 md:py-20">
          <div aria-hidden className="bg-grid pointer-events-none absolute inset-0 opacity-60" />
          <div aria-hidden className="glow -bottom-24 left-1/2 h-64 w-[32rem] -translate-x-1/2 bg-brand/50" />
          <div className="relative mx-auto max-w-2xl">
            <p className="eyebrow justify-center">Let&apos;s work together</p>
            <h2 className="mt-5 text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
              Have a project in mind?
            </h2>
            <p className="mt-5 text-base leading-relaxed text-fg-muted sm:text-lg">
              Tell me what you&apos;re building and where you&apos;re stuck. {contact.responseTime}.
            </p>
            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link href="/contact" className="btn btn-primary">
                Start a conversation
                <LuArrowRight className="arrow" aria-hidden />
              </Link>
              <a href={`mailto:${contact.email}`} className="btn btn-secondary">
                <LuMail aria-hidden />
                {contact.email}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
