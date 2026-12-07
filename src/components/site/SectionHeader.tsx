// src/components/site/SectionHeader.tsx

import type { ReactNode } from 'react';

interface SectionHeaderProps {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  action?: ReactNode;
  align?: 'left' | 'center';
  as?: 'h1' | 'h2';
}

export default function SectionHeader({
  eyebrow,
  title,
  description,
  action,
  align = 'left',
  as: Heading = 'h2',
}: SectionHeaderProps) {
  const centered = align === 'center';
  const size =
    Heading === 'h1'
      ? 'text-4xl sm:text-5xl lg:text-6xl'
      : 'text-3xl sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1]';

  return (
    <div
      className={`reveal flex flex-col gap-6 ${
        centered ? 'items-center text-center' : 'md:flex-row md:items-end md:justify-between'
      }`}
    >
      <div className="max-w-2xl">
        <p className="eyebrow">{eyebrow}</p>
        <Heading className={`mt-4 font-semibold tracking-tight ${size}`}>{title}</Heading>
        {description && (
          <p className="mt-4 text-base leading-relaxed text-fg-muted sm:text-lg">{description}</p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
