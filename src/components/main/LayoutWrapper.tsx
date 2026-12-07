// src/components/main/LayoutWrapper.tsx

'use client';

import { usePathname } from 'next/navigation';
import Navbar from './Navbar';
import ScrollToTop from './ScrollToTop';
import Footer from './Footer';

export default function LayoutWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  
  // Check if we're on an admin route
  const isAdminRoute = pathname?.startsWith('/admin') || pathname === '/login';

  return (
    <>
      {!isAdminRoute && <Navbar />}
      {children}
      {!isAdminRoute && <ScrollToTop />}
      {!isAdminRoute && <Footer />}
    </>
  );
}