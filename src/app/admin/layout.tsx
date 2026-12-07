// src/app/admin/layout.tsx

import type { Metadata } from 'next';
import { DataProvider } from '@/context/DataContext';

export const metadata: Metadata = {
  title: 'Admin',
  robots: { index: false, follow: false },
};

// The CMS state lives here so it persists across admin pages but never loads
// on the public site. The admin panel stays dark regardless of the site theme.
export default function AdminRootLayout({ children }: { children: React.ReactNode }) {
  return (
    <div data-theme="dark" className="min-h-dvh bg-background-elevated">
      <DataProvider>{children}</DataProvider>
    </div>
  );
}
