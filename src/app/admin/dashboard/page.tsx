// src/app/admin/dashboard/page.tsx

'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { FaGithub, FaRocket, FaCog } from 'react-icons/fa';
import AdminLayout from '@/components/admin/AdminLayout';
import JsonViewer from '@/components/admin/JsonViewer';

export default function AdminDashboardPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(true);
  const [isDataLoading, setIsDataLoading] = useState(true);
  const [data, setData] = useState<any>(null);
  const [dataError, setDataError] = useState<string | null>(null);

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

  // Fetch data from GitHub
  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsDataLoading(true);
        setDataError(null);
        const res = await fetch('/api/admin/data');
        if (!res.ok) {
          throw new Error('Failed to fetch data');
        }
        const jsonData = await res.json();
        setData(jsonData);
      } catch (error) {
        console.error('Error fetching data:', error);
        setDataError(error instanceof Error ? error.message : 'Failed to fetch data');
      } finally {
        setIsDataLoading(false);
      }
    };

    if (!isLoading) {
      fetchData();
    }
  }, [isLoading]);

  if (isLoading) {
    return (
      <AdminLayout>
        <div className="min-h-[80vh] flex items-center justify-center">
          <div className="text-center">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
              className="w-12 h-12 border-4 border-cyan/30 border-t-cyan rounded-full mx-auto"
            />
            <p className="mt-4 text-text-soft">Loading dashboard...</p>
          </div>
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className="max-w-7xl mx-auto">

        {/* ─── TOP LINE ─── */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="mb-4 pb-4 border-b border-border"
        >
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="text-xs text-muted flex items-center gap-2">
              <FaCog className="w-3.5 h-3.5" />
              Manage Content using the <span className="text-cyan font-medium">Sidebar</span> Navigation
            </p>
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-green-400/70 animate-pulse" />
              <span className="text-xs text-muted">Connected to GitHub</span>
            </div>
          </div>
        </motion.div>

        {/* ─── HERO HEADER ─── */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-10"
        >
          <div className="flex items-center gap-3 mb-1">
            <FaRocket className="w-6 h-6 text-cyan" />
            <h1 className="text-3xl font-bold text-heading">Dashboard</h1>
          </div>
          <p className="text-text-soft text-base">
            Welcome back! Manage your portfolio content using the sidebar navigation.
          </p>
        </motion.div>

        {/* ─── JSON DATA VIEWER ─── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.5 }}
          className="rounded-2xl border border-border bg-white/5 overflow-hidden"
        >
          <div className="p-5 border-b border-border bg-white/5">
            <div className="flex items-center gap-3">
              <FaGithub className="w-5 h-5 text-muted" />
              <div>
                <h3 className="text-base font-semibold text-heading">GitHub Data</h3>
                <p className="text-xs text-muted">src/lib/data.json • Live from repository</p>
              </div>
            </div>
          </div>
          
          <div className="p-6">
            <JsonViewer 
              data={data} 
              isLoading={isDataLoading} 
              error={dataError} 
            />
          </div>
        </motion.div>
      </div>
    </AdminLayout>
  );
}