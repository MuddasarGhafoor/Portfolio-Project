// src/components/site/Services.tsx

import type { IconType } from 'react-icons';
import {
  LuBox,
  LuBrainCircuit,
  LuCloud,
  LuCode,
  LuDatabase,
  LuPenTool,
  LuSmartphone,
} from 'react-icons/lu';
import type { Service } from '@/types';

const MATCHERS: [RegExp, IconType][] = [
  [/\b(ai|ml|machine|intelligen|learning)\b/i, LuBrainCircuit],
  [/cloud|devops|infra/i, LuCloud],
  [/data/i, LuDatabase],
  [/ui|ux|design/i, LuPenTool],
  [/mobile|app\b|ios|android/i, LuSmartphone],
  [/stack|web|frontend|backend|develop/i, LuCode],
];

function serviceIcon(title: string): IconType {
  return MATCHERS.find(([re]) => re.test(title))?.[1] ?? LuBox;
}

export default function Services({ services }: { services: Service[] }) {
  // Featured services first, original order otherwise.
  const ordered = [...services].sort((a, b) => Number(b.featured) - Number(a.featured));

  return (
    <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {ordered.map((service, i) => {
        const Icon = serviceIcon(service.title);
        return (
          <li
            key={service.id}
            className={`reveal card card-interactive flex flex-col p-6 sm:p-7 ${
              service.featured ? 'border-brand/30 bg-gradient-to-b from-brand/[0.08] to-surface' : ''
            }`}
          >
            <div className="flex items-center justify-between">
              <span
                className={`grid size-11 place-items-center rounded-xl border ${
                  service.featured
                    ? 'border-brand/30 bg-brand/15 text-brand-ink'
                    : 'border-line bg-white/[0.03] text-fg'
                }`}
              >
                <Icon size={20} aria-hidden />
              </span>
              <span className="font-mono text-xs text-fg-subtle">
                {service.featured ? 'Core focus' : String(i + 1).padStart(2, '0')}
              </span>
            </div>
            <h3 className="mt-6 text-lg font-semibold tracking-tight">{service.title}</h3>
            <p className="mt-2.5 text-sm leading-relaxed text-fg-muted">{service.description}</p>
            <ul className="mt-auto flex flex-wrap gap-1.5 pt-6" aria-label="Tools">
              {service.techStack.map((tech) => (
                <li key={tech} className="chip">
                  {tech}
                </li>
              ))}
            </ul>
          </li>
        );
      })}
    </ul>
  );
}
