// src/components/site/Testimonials.tsx

import { LuQuote } from 'react-icons/lu';
import type { Testimonial } from '@/types';
import { initials } from '@/lib/site';

export default function Testimonials({ items }: { items: Testimonial[] }) {
  return (
    <ul className="gap-4 sm:columns-2 lg:columns-3 [&>li]:mb-4">
      {items.map((t) => (
        <li key={t.id} className="reveal card break-inside-avoid p-6 sm:p-7">
          <figure>
            <LuQuote className="text-brand-ink" size={20} aria-hidden />
            <blockquote className="mt-4 text-[15px] leading-relaxed text-fg">
              <p>{t.line}</p>
            </blockquote>
            <figcaption className="mt-6 flex items-center gap-3">
              <span
                aria-hidden
                className="grid size-10 shrink-0 place-items-center rounded-full bg-gradient-to-br from-brand/40 to-accent-2/30 text-sm font-medium text-fg ring-1 ring-ink/10"
              >
                {initials(t.name)}
              </span>
              <span className="min-w-0">
                <span className="block text-sm font-medium text-fg">{t.name}</span>
                <span className="block truncate text-xs text-fg-muted">{t.role}</span>
              </span>
            </figcaption>
          </figure>
        </li>
      ))}
    </ul>
  );
}
