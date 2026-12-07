// src/components/site/PageHeader.tsx

import type { ReactNode } from 'react';

interface PageHeaderProps {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  children?: ReactNode;
}

/** Top-of-page intro used by inner pages (About, Projects, Contact). */
export default function PageHeader({ eyebrow, title, description, children }: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden pt-32 pb-12 md:pt-40 md:pb-16">
      <div aria-hidden className="bg-grid pointer-events-none absolute inset-0" />
      <div aria-hidden className="glow -top-40 left-1/2 h-80 w-[36rem] -translate-x-1/2 bg-brand/40" />
      <div className="container-page relative">
        <p className="eyebrow animate-fade-up">{eyebrow}</p>
        <h1 className="mt-5 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
          {title}
        </h1>
        {description && (
          <p
            className="mt-6 max-w-2xl animate-fade-up text-lg leading-relaxed text-fg-muted"
            style={{ animationDelay: '80ms' }}
          >
            {description}
          </p>
        )}
        {children}
      </div>
    </section>
  );
}
