// src/app/not-found.tsx

import Link from 'next/link';
import { LuArrowLeft } from 'react-icons/lu';

export default function NotFound() {
  return (
    <main className="relative grid min-h-dvh place-items-center overflow-hidden px-6 text-center">
      <div aria-hidden className="bg-grid pointer-events-none absolute inset-0" />
      <div aria-hidden className="glow left-1/2 top-1/3 h-72 w-[32rem] -translate-x-1/2 bg-brand/40" />
      <div className="relative">
        <p className="eyebrow justify-center">Error 404</p>
        <h1 className="mt-5 text-5xl font-semibold tracking-tight sm:text-6xl">Page not found</h1>
        <p className="mx-auto mt-5 max-w-md text-fg-muted">
          The page you&apos;re looking for doesn&apos;t exist or has moved.
        </p>
        <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/" className="btn btn-primary">
            <LuArrowLeft aria-hidden />
            Back home
          </Link>
          <Link href="/projects" className="btn btn-secondary">
            View projects
          </Link>
        </div>
      </div>
    </main>
  );
}
