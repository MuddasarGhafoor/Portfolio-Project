// src/components/site/RoleRotator.tsx

'use client';

import { useEffect, useState } from 'react';

/** Cycles through roles with a short CSS transition. Server-renders the first role. */
export default function RoleRotator({ roles, interval = 2800 }: { roles: string[]; interval?: number }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (roles.length < 2) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % roles.length), interval);
    return () => window.clearInterval(id);
  }, [roles.length, interval]);

  if (roles.length === 0) return null;

  return (
    <>
      <span className="sr-only">{roles.join(', ')}</span>
      <span aria-hidden key={index} className="inline-block animate-word-in text-fg">
        {roles[index]}
      </span>
    </>
  );
}
