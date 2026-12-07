// src/components/site/Stats.tsx

import { content } from '@/lib/site';

export default function Stats() {
  const { stats } = content;
  if (stats.length === 0) return null;

  return (
    <section aria-label="Highlights" className="border-y border-line bg-surface/50">
      <dl className="container-page grid grid-cols-2 md:grid-cols-4">
        {stats.map((stat, i) => (
          <div
            key={stat.id}
            className={[
              'reveal flex flex-col gap-1 border-line py-8 md:py-10',
              i % 2 === 1 && 'border-l pl-6',
              i > 0 && 'md:border-l md:pl-8',
              i >= 2 && 'border-t md:border-t-0',
            ]
              .filter(Boolean)
              .join(' ')}
          >
            <dt className="order-2 text-sm text-fg-muted">{stat.label}</dt>
            <dd className="order-1 text-4xl font-semibold tracking-tight text-fg md:text-5xl">
              {stat.value}
              <span className="text-brand-ink">+</span>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
