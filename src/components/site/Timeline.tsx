// src/components/site/Timeline.tsx

import type { IconType } from 'react-icons';
import type { JourneyItem } from '@/types';

interface TimelineProps {
  title: string;
  icon: IconType;
  items: JourneyItem[];
}

export default function Timeline({ title, icon: Icon, items }: TimelineProps) {
  return (
    <div className="reveal card p-6 sm:p-8">
      <h3 className="flex items-center gap-3 text-lg font-semibold tracking-tight">
        <span className="grid size-9 place-items-center rounded-lg border border-line bg-white/[0.03] text-brand-ink">
          <Icon size={18} aria-hidden />
        </span>
        {title}
      </h3>
      <ol className="mt-8 space-y-8 border-l border-line pl-6">
        {items.map((item, i) => (
          <li key={item.id} className="relative">
            <span
              aria-hidden
              className={`absolute -left-[29px] top-1.5 size-2.5 rounded-full ring-4 ring-surface ${
                i === 0 ? 'bg-brand' : 'bg-fg-subtle/60'
              }`}
            />
            <p className="font-mono text-xs text-fg-subtle">{item.date}</p>
            <p className="mt-1.5 font-medium text-fg">{item.title}</p>
            <p className="mt-0.5 text-sm text-fg-muted">{item.institute}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
