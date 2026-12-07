// src/app/admin/about/page.tsx

'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import AdminLayout from '@/components/admin/AdminLayout';
import { AboutManager, TestimonialsManager } from '@/components/crud';

export default function AdminAboutPage() {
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
          <h1 className="text-3xl font-bold text-heading mb-2">About Section</h1>
          <p className="text-text-soft text-base mb-8">Manage about content and testimonials</p>
        </div>

        <div className="space-y-12">
          <section className="bg-white/5 rounded-2xl border border-border p-6">
            <AboutManager />
          </section>

          <section className="bg-white/5 rounded-2xl border border-border p-6">
            <TestimonialsManager />
          </section>
        </div>
      </div>
    </AdminLayout>
  );
}