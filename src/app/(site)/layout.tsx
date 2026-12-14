// src/app/(site)/layout.tsx

import Navbar from '@/components/site/Navbar';
import Footer from '@/components/site/Footer';
import DemoNotice from '@/components/site/DemoNotice';
import { content, displayName, initials, navLinks } from '@/lib/site';

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  const name = displayName(content.footer.brand.name);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-fg focus:px-4 focus:py-2 focus:text-sm focus:text-bg"
      >
        Skip to content
      </a>
      <Navbar name={name} monogram={initials(name)} links={navLinks} />
      <main id="main" className="flex-1">
        {children}
      </main>
      <Footer />
      <DemoNotice />
    </>
  );
}
