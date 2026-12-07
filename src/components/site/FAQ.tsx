// src/components/site/FAQ.tsx
// Native <details> accordion: accessible and fully functional without JavaScript.

import { LuPlus } from 'react-icons/lu';
import type { FAQ as FAQItem } from '@/types';

export default function FAQ({ items }: { items: FAQItem[] }) {
  return (
    <div className="reveal divide-y divide-line overflow-hidden rounded-2xl border border-line bg-surface">
      {items.map((faq, i) => (
        <details key={faq.id} name="faq" className="group" open={i === 0}>
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 px-6 py-5 text-left font-medium text-fg transition-colors hover:bg-white/[0.02] sm:px-7 [&::-webkit-details-marker]:hidden">
            {faq.question}
            <span className="grid size-7 shrink-0 place-items-center rounded-full border border-line text-fg-muted transition-transform duration-300 group-open:rotate-45 group-open:text-fg">
              <LuPlus size={14} aria-hidden />
            </span>
          </summary>
          <p className="px-6 pb-6 text-[15px] leading-relaxed text-fg-muted sm:px-7">{faq.answer}</p>
        </details>
      ))}
    </div>
  );
}
