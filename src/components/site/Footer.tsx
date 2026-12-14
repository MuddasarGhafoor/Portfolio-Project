// src/components/site/Footer.tsx

import Link from 'next/link';
import { content, displayName, initials, navLinks } from '@/lib/site';
import SocialLinks from './SocialLinks';

export default function Footer() {
  const { footer, contact, socialLinks } = content;
  const name = displayName(footer.brand.name);

  return (
    <footer className="border-t border-line">
      <div className="container-page grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr]">
        <div className="max-w-sm">
          <Link href="/" className="inline-flex items-center gap-2.5">
            <span className="grid size-8 place-items-center rounded-lg bg-gradient-to-br from-brand to-accent-2 text-[13px] font-semibold text-zinc-950">
              {initials(name)}
            </span>
            <span className="text-[15px] font-medium text-fg">{name}</span>
          </Link>
          <p className="mt-2 text-sm text-brand-ink">{footer.brand.tagline}</p>
          <p className="mt-4 text-sm leading-relaxed text-fg-muted">{footer.brand.description}</p>
          <SocialLinks links={socialLinks} size="sm" className="mt-6" />
        </div>

        <nav aria-label="Footer">
          <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-fg-subtle">Navigation</h2>
          <ul className="mt-4 space-y-3 text-sm">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="link-underline text-fg-muted hover:text-fg">
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-fg-subtle">Contact</h2>
          <ul className="mt-4 space-y-3 text-sm text-fg-muted">
            <li>
              <a href={`mailto:${contact.email}`} className="link-underline hover:text-fg">
                {contact.email}
              </a>
            </li>
            <li>
              <a href={`tel:${contact.phone.replace(/\s+/g, '')}`} className="link-underline hover:text-fg">
                {contact.phone}
              </a>
            </li>
            <li>{contact.address}</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="container-page flex flex-col gap-2 py-6 text-xs text-fg-subtle sm:flex-row sm:items-center sm:justify-between sm:pr-18 xl:pr-8">
          {/* The padding on the right keeps "Back to top" clear of the demo notice button. */}
          <p>
            © {footer.copyright.year} {footer.copyright.name}. {footer.copyright.text}.
          </p>
          <a href="#top" className="link-underline hover:text-fg">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
