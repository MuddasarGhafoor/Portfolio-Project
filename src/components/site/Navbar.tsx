// src/components/site/Navbar.tsx

'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LuArrowRight, LuMenu, LuX } from 'react-icons/lu';
import ThemeToggle from './ThemeToggle';

interface NavbarProps {
  name: string;
  monogram: string;
  links: { name: string; href: string }[];
}

function isActive(pathname: string, href: string) {
  return href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(`${href}/`);
}

export default function Navbar({ name, monogram, links }: NavbarProps) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close the mobile menu on navigation.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Lock page scroll and allow Escape while the mobile menu is open.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.documentElement.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.documentElement.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const solid = scrolled || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,backdrop-filter] duration-300 ${
        solid ? 'border-line bg-bg/75 backdrop-blur-xl backdrop-saturate-150' : 'border-transparent bg-transparent'
      }`}
    >
      <nav aria-label="Main" className="container-page flex h-16 items-center justify-between gap-6">
        <Link href="/" className="group flex items-center gap-2.5" aria-label={`${name} — home`}>
          <span className="grid size-8 place-items-center rounded-lg bg-gradient-to-br from-brand to-accent-2 text-[13px] font-semibold tracking-tight text-zinc-950 shadow-[0_0_24px_-6px] shadow-brand/60">
            {monogram}
          </span>
          <span className="text-[15px] font-medium tracking-tight text-fg">{name}</span>
        </Link>

        <ul className="hidden items-center gap-1 md:flex">
          {links.map((link) => {
            const active = isActive(pathname, link.href);
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={active ? 'page' : undefined}
                  className={`rounded-full px-3.5 py-2 text-sm transition-colors ${
                    active ? 'bg-ink/[0.07] text-fg' : 'text-fg-muted hover:text-fg'
                  }`}
                >
                  {link.name}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-1 sm:gap-2">
          <ThemeToggle />
          <Link href="/contact" className="btn btn-primary btn-sm hidden sm:inline-flex">
            Let&apos;s talk
            <LuArrowRight className="arrow" aria-hidden />
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="grid size-10 place-items-center rounded-full text-fg transition-colors hover:bg-ink/[0.07] md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            {open ? <LuX size={20} aria-hidden /> : <LuMenu size={20} aria-hidden />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        hidden={!open}
        className="h-[calc(100dvh-4rem)] overflow-y-auto border-t border-line bg-bg md:hidden"
      >
        <ul className="container-page flex flex-col py-4">
          {links.map((link, i) => {
            const active = isActive(pathname, link.href);
            return (
              <li key={link.href} className="animate-fade-up" style={{ animationDelay: `${i * 40}ms`, animationDuration: "0.45s" }}>
                <Link
                  href={link.href}
                  aria-current={active ? 'page' : undefined}
                  className={`flex items-center justify-between border-b border-line py-4 text-2xl font-medium tracking-tight ${
                    active ? 'text-fg' : 'text-fg-muted'
                  }`}
                >
                  {link.name}
                  {active && <span className="size-1.5 rounded-full bg-brand" aria-hidden />}
                </Link>
              </li>
            );
          })}
        </ul>
        <div className="container-page pb-8">
          <Link href="/contact" className="btn btn-primary w-full">
            Let&apos;s talk
            <LuArrowRight className="arrow" aria-hidden />
          </Link>
        </div>
      </div>
    </header>
  );
}
