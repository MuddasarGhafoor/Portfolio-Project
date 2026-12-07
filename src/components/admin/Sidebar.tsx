// src/components/admin/Sidebar.tsx

'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import {
  FaChartPie,
  FaHome,
  FaUser,
  FaProjectDiagram,
  FaCog,
  FaRoad,
  FaEnvelope,
  FaSignOutAlt,
  FaClock,
  FaShieldAlt
} from 'react-icons/fa';
import { adminNavLinks } from '@/lib/data';
import ConfirmationModal from './ConfirmationModal';

// Session duration in seconds (1 hour) — must match the JWT/cookie lifetime
// set in /api/admin/auth/login.
const SESSION_DURATION = 60 * 60;

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const [remainingTime, setRemainingTime] = useState(SESSION_DURATION);
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [isSessionExpired, setIsSessionExpired] = useState(false);
  const [isValidating, setIsValidating] = useState(true);

  const iconMap: Record<string, React.ReactNode> = {
    'Dashboard': <FaChartPie className="w-5 h-5" />,
    'Home': <FaHome className="w-5 h-5" />,
    'About': <FaUser className="w-5 h-5" />,
    'Projects': <FaProjectDiagram className="w-5 h-5" />,
    'Services': <FaCog className="w-5 h-5" />,
    'Journey': <FaRoad className="w-5 h-5" />,
    'Contact': <FaEnvelope className="w-5 h-5" />,
  };

  // ─── FORMAT TIME ───
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  const getProgressPercentage = () => {
    return (remainingTime / SESSION_DURATION) * 100;
  };

  // ─── HANDLE LOGOUT ───
  const handleLogout = async () => {
    try {
      // Clear all session data
      localStorage.removeItem('admin_login_timestamp');
      sessionStorage.removeItem('login_attempts');
      sessionStorage.removeItem('login_lockout_until');
      
      // Call logout API
      await fetch('/api/admin/auth/logout', { method: 'POST' });
      
      // Redirect to login
      router.push('/admin/login');
    } catch (error) {
      console.error('Logout error:', error);
      // Even if API fails, ensure we clear local data and redirect
      localStorage.removeItem('admin_login_timestamp');
      router.push('/admin/login');
    }
  };

  // ─── VALIDATE SESSION ON MOUNT ───
  useEffect(() => {
    const validateSession = async () => {
      try {
        setIsValidating(true);
        
        // Check if cookie is valid
        const response = await fetch('/api/admin/auth/check');
        const data = await response.json();

        if (!response.ok || !data.authenticated) {
          // Cookie is invalid - logout
          localStorage.removeItem('admin_login_timestamp');
          await handleLogout();
          return;
        }

        // Cookie is valid - sync timer with server
        if (data.expiresIn) {
          // Set remaining time from server (this is the JWT remaining time)
          const serverRemaining = Math.max(0, data.expiresIn);
          setRemainingTime(serverRemaining);
          
          // Store the server timestamp in localStorage
          // This ensures consistency across refreshes
          const currentTime = Date.now();
          const serverExpirationTime = currentTime + (serverRemaining * 1000);
          localStorage.setItem('admin_login_timestamp', serverExpirationTime.toString());
        } else {
          // Fallback: Use localStorage if server doesn't return expiresIn
          const loginTime = localStorage.getItem('admin_login_timestamp');
          if (loginTime) {
            const elapsed = Math.floor((Date.now() - parseInt(loginTime, 10)) / 1000);
            const remaining = Math.max(0, SESSION_DURATION - elapsed);
            setRemainingTime(remaining);
          } else {
            // No timestamp found, but cookie exists - set one
            localStorage.setItem('admin_login_timestamp', Date.now().toString());
            setRemainingTime(SESSION_DURATION);
          }
        }
        
        setIsValidating(false);
      } catch (error) {
        console.error('Session validation failed:', error);
        // On error, try to recover with localStorage
        const loginTime = localStorage.getItem('admin_login_timestamp');
        if (loginTime) {
          const elapsed = Math.floor((Date.now() - parseInt(loginTime, 10)) / 1000);
          const remaining = Math.max(0, SESSION_DURATION - elapsed);
          if (remaining > 0) {
            setRemainingTime(remaining);
            setIsValidating(false);
            return;
          }
        }
        // If recovery fails, logout
        await handleLogout();
      }
    };

    validateSession();
  }, []);

  // ─── SESSION TIMER ───
  useEffect(() => {
    // Don't start timer if session is expired or still validating
    if (isSessionExpired || isValidating) return;

    // Check session on visibility change (tab switching)
    const handleVisibilityChange = async () => {
      if (document.hidden) return; // Tab is hidden, ignore
      
      // Tab is visible again, revalidate session
      try {
        const response = await fetch('/api/admin/auth/check');
        const data = await response.json();
        
        if (!response.ok || !data.authenticated) {
          setIsSessionExpired(true);
          localStorage.removeItem('admin_login_timestamp');
          await handleLogout();
          return;
        }

        // Update remaining time from server
        if (data.expiresIn) {
          setRemainingTime(Math.max(0, data.expiresIn));
        }
      } catch (error) {
        console.error('Visibility check failed:', error);
      }
    };

    // Check session on storage changes (other tabs)
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === 'admin_login_timestamp' && !e.newValue) {
        // Login timestamp was removed (logout from another tab)
        handleLogout();
      }
    };

    // Timer to update remaining time
    const timer = setInterval(() => {
      setRemainingTime((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          setIsSessionExpired(true);
          localStorage.removeItem('admin_login_timestamp');
          handleLogout();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    // Re-sync with server every 5 minutes to keep accurate
    const syncInterval = setInterval(async () => {
      try {
        const response = await fetch('/api/admin/auth/check');
        const data = await response.json();
        
        if (!response.ok || !data.authenticated) {
          clearInterval(timer);
          clearInterval(syncInterval);
          await handleLogout();
          return;
        }

        if (data.expiresIn) {
          setRemainingTime(Math.max(0, data.expiresIn));
        }
      } catch (error) {
        console.error('Sync failed:', error);
      }
    }, 5 * 60 * 1000); // Every 5 minutes

    // Add event listeners
    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('storage', handleStorageChange);

    return () => {
      clearInterval(timer);
      clearInterval(syncInterval);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('storage', handleStorageChange);
    };
  }, [isSessionExpired, isValidating]);

  // If session expired, show a message and redirect
  if (isSessionExpired || isValidating) {
    return (
      <div className="fixed inset-0 bg-background-elevated flex items-center justify-center z-50">
        <div className="text-center p-8">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-red-500/10 border border-red-500/30 flex items-center justify-center">
            <FaClock className="w-8 h-8 text-red-400" />
          </div>
          <h2 className="text-xl font-bold text-heading mb-2">
            {isValidating ? 'Validating Session...' : 'Session Expired'}
          </h2>
          <p className="text-text-soft text-sm mb-4">
            {isValidating ? 'Please wait...' : 'Your session has expired. Redirecting to login...'}
          </p>
          <div className="flex justify-center">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
              className="w-6 h-6 border-2 border-cyan/30 border-t-cyan rounded-full"
            />
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      <aside className="fixed left-0 top-0 bottom-0 w-64 bg-background-soft border-r border-border p-4 flex flex-col overflow-y-auto z-50">
        {/* Logo / Title */}
        <div className="mb-8 flex-shrink-0">
          <Link href="/admin/dashboard" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-cyan to-primary flex items-center justify-center shadow-lg shadow-cyan/20 group-hover:scale-105 transition-transform duration-300">
              <FaShieldAlt className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gradient-cyber">Admin Panel</h1>
              <p className="text-[10px] text-muted">Portfolio Management</p>
            </div>
          </Link>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 space-y-1">
          {adminNavLinks.map((item) => {
            const isActive = pathname === item.href;
            const icon = iconMap[item.name];

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 group ${
                  isActive
                    ? 'bg-gradient-to-r from-cyan/20 to-primary/20 border border-cyan/30 text-cyan shadow-lg shadow-cyan/5'
                    : 'text-muted hover:bg-white/5 hover:text-text'
                }`}
              >
                <span className={isActive ? 'text-cyan' : 'text-muted group-hover:text-text'}>
                  {icon}
                </span>
                <span className="text-sm font-medium">{item.name}</span>
                {isActive && (
                  <motion.div
                    layoutId="activeAdminNav"
                    className="ml-auto w-1.5 h-1.5 rounded-full bg-cyan shadow-lg shadow-cyan/50"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Bottom Section */}
        <div className="flex-shrink-0 space-y-3 mt-4 pt-4 border-t border-border">
          {/* Session Timer Card */}
          <div className="p-4 rounded-xl bg-white/5 border border-border">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <FaClock className="w-4 h-4 text-cyan" />
                <span className="text-xs font-medium text-muted">Session</span>
              </div>
              <span className={`text-sm font-bold font-mono ${
                remainingTime < 60 ? 'text-red-400' :
                remainingTime < 300 ? 'text-yellow-400' :
                'text-cyan'
              }`}>
                {formatTime(remainingTime)}
              </span>
            </div>

            <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-cyan to-primary"
                initial={{ width: '100%' }}
                animate={{ width: `${getProgressPercentage()}%` }}
                transition={{ duration: 0.5 }}
              />
            </div>

            <p className="text-[10px] text-muted mt-2 text-center">
              {remainingTime < 60 ? '⚠️ Session expiring soon!' : 'Session expires in'}
            </p>
          </div>

          {/* Logout Button */}
          <button
            onClick={() => setShowLogoutModal(true)}
            className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 hover:bg-red-500/20 hover:border-red-500/30 transition-all duration-300 text-sm font-medium group"
          >
            <FaSignOutAlt className="w-4 h-4 group-hover:rotate-180 transition-transform duration-500" />
            Logout
          </button>
        </div>
      </aside>

      {/* ─── LOGOUT CONFIRMATION MODAL ─── */}
      <ConfirmationModal
        isOpen={showLogoutModal}
        onClose={() => setShowLogoutModal(false)}
        onConfirm={() => {
          setShowLogoutModal(false);
          handleLogout();
        }}
        title="Confirm Logout"
        description="Are you sure you want to logout? You will need to sign in again to access the admin panel."
        confirmText="Logout"
        cancelText="Cancel"
        type="danger"
      />
    </>
  );
}