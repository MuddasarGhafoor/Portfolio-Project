// src/components/admin/AdminLayout.tsx

'use client';

import { ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import Sidebar from './Sidebar';
import BottomBar from './BottomBar';

interface AdminLayoutProps {
  children: ReactNode;
}

export default function AdminLayout({ children }: AdminLayoutProps) {
  const pathname = usePathname();

  // The login page renders standalone (no sidebar / save bar).
  const isLoginPage = pathname === '/admin/login';

  return (
    <div className="min-h-screen bg-background-elevated flex">
      <Sidebar />
      <main className="flex-1 ml-64 min-h-screen p-8 pb-32">{children}</main>
      {!isLoginPage && <BottomBar />}
    </div>
  );
}
