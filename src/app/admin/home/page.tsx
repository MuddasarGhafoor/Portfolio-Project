// src/app/admin/home/page.tsx

'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import AdminLayout from '@/components/admin/AdminLayout';
import { HeroManager, SocialLinksManager, StatsManager, FooterManager } from '@/components/crud';

export default function AdminHomePage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const res = await fetch('/api/admin/auth/check');
        if (!res.ok) {
          router.push('/admin/login');
          return;
        }
        setIsLoading(false);
      } catch (error) {
        router.push('/admin/login');
      }
    };
    checkAuth();
  }, [router]);

  if (isLoading) {
    return (
      <AdminLayout>
        <div className="min-h-[80vh] flex items-center justify-center">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
            className="w-12 h-12 border-4 border-cyan/30 border-t-cyan rounded-full mx-auto"
          />
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className="max-w-7xl mx-auto space-y-12">
        <div>
          <h1 className="text-3xl font-bold text-heading mb-2">Home Section</h1>
          <p className="text-text-soft text-base mb-8">Manage hero content, social links, statistics, and footer</p>
        </div>

        <div className="space-y-12">
          <section className="bg-white/5 rounded-2xl border border-border p-6">
            <HeroManager />
          </section>

          <section className="bg-white/5 rounded-2xl border border-border p-6">
            <SocialLinksManager />
          </section>

          <section className="bg-white/5 rounded-2xl border border-border p-6">
            <StatsManager />
          </section>

          <section className="bg-white/5 rounded-2xl border border-border p-6">
            <FooterManager />
          </section>
        </div>
      </div>
    </AdminLayout>
  );
}