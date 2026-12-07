// src/app/admin/login/page.tsx

'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { FaLock, FaUser, FaSignInAlt, FaShieldAlt, FaArrowLeft } from 'react-icons/fa';

export default function LoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [attempts, setAttempts] = useState(0);
  const [lockoutTime, setLockoutTime] = useState<number | null>(null);
  const [remainingSeconds, setRemainingSeconds] = useState(0);

  useEffect(() => {
    const storedLockout = sessionStorage.getItem('login_lockout_until');
    if (storedLockout) {
      const lockoutUntil = parseInt(storedLockout, 10);
      const now = Date.now();
      if (lockoutUntil > now) {
        setLockoutTime(lockoutUntil);
        setRemainingSeconds(Math.ceil((lockoutUntil - now) / 1000));
      } else {
        sessionStorage.removeItem('login_lockout_until');
        sessionStorage.removeItem('login_attempts');
        setLockoutTime(null);
        setAttempts(0);
      }
    }

    const storedAttempts = sessionStorage.getItem('login_attempts');
    if (storedAttempts) {
      setAttempts(parseInt(storedAttempts, 10));
    }
  }, []);

  useEffect(() => {
    if (!lockoutTime) return;

    const timer = setInterval(() => {
      const now = Date.now();
      const remaining = Math.ceil((lockoutTime - now) / 1000);

      if (remaining <= 0) {
        setLockoutTime(null);
        setRemainingSeconds(0);
        sessionStorage.removeItem('login_lockout_until');
        sessionStorage.removeItem('login_attempts');
        setAttempts(0);
        clearInterval(timer);
      } else {
        setRemainingSeconds(remaining);
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [lockoutTime]);

  const isLockedOut = () => {
    if (!lockoutTime) return false;
    const now = Date.now();
    if (now - lockoutTime > 60000) {
      setLockoutTime(null);
      setAttempts(0);
      sessionStorage.removeItem('login_lockout_until');
      sessionStorage.removeItem('login_attempts');
      return false;
    }
    return true;
  };

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const res = await fetch('/api/admin/auth/check');
        if (res.ok) {
          // Check if we have a stored session timestamp
          const loginTime = localStorage.getItem('admin_login_timestamp');
          if (loginTime) {
            const elapsed = (Date.now() - parseInt(loginTime, 10)) / 1000;
            const sessionDuration = 60 * 60; // 1 hour

            if (elapsed < sessionDuration) {
              // Session is still valid, redirect with remaining time
              router.push('/admin/dashboard');
              return;
            } else {
              // Session expired, clear local storage
              localStorage.removeItem('admin_login_timestamp');
            }
          } else {
            // No timestamp found but cookie exists - this shouldn't happen
            // but redirect anyway
            router.push('/admin/dashboard');
            return;
          }
        }
      } catch (error) {
        // Ignore error
      }
    };
    checkAuth();
  }, [router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (isLockedOut()) {
      setError(`Too many failed attempts. Please wait ${remainingSeconds} seconds before trying again.`);
      return;
    }

    setError('');
    setIsLoading(true);

    try {
      const res = await fetch('/api/admin/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });

      const data = await res.json();

      if (res.ok) {
        // Store login timestamp in localStorage (persists across tabs and browser sessions)
        localStorage.setItem('admin_login_timestamp', Date.now().toString());

        setAttempts(0);
        sessionStorage.removeItem('login_attempts');
        sessionStorage.removeItem('login_lockout_until');
        router.push('/admin/dashboard');
      } else {
        // Check if rate limited (429 status)
        if (res.status === 429) {
          const lockoutUntil = Date.now() + 60000;
          setLockoutTime(lockoutUntil);
          setRemainingSeconds(60);
          sessionStorage.setItem('login_lockout_until', lockoutUntil.toString());
          setError(''); // Clear any existing error
          return;
        }

        const newAttempts = attempts + 1;
        setAttempts(newAttempts);
        sessionStorage.setItem('login_attempts', newAttempts.toString());

        if (newAttempts >= 5) {
          const lockoutUntil = Date.now() + 60000;
          setLockoutTime(lockoutUntil);
          setRemainingSeconds(60);
          sessionStorage.setItem('login_lockout_until', lockoutUntil.toString());
          setError(''); // Clear any existing error
        } else {
          setError(data.message || 'Invalid credentials');
        }
      }
    } catch (error) {
      setError('An error occurred. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden" style={{ backgroundColor: 'var(--color-background-elevated)' }}>
      {/* Background Effects */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(76,201,240,0.12) 0%, rgba(67,97,238,0.06) 40%, transparent 70%)'
          }}
          animate={{
            scale: [1, 1.1, 1],
            x: [0, 30, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute -bottom-40 -left-40 w-[500px] h-[500px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(114,9,183,0.08) 0%, rgba(247,37,133,0.04) 40%, transparent 70%)'
          }}
          animate={{
            scale: [1, 1.15, 1],
            x: [0, -30, 0],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1
          }}
        />
        <div className="absolute inset-0" style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.01) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.01) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px'
        }} />
      </div>

      {/* Login Card */}
      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="relative w-full max-w-md z-10"
      >
        <div className="absolute -inset-4 bg-gradient-to-r from-cyan/20 via-primary/20 to-accent/20 rounded-3xl blur-2xl" />

        <div
          className="relative rounded-2xl p-6 md:p-8 transition-all duration-500"
          style={{
            background: 'linear-gradient(135deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0.02) 100%)',
            backdropFilter: 'blur(20px)',
            border: '1px solid rgba(255,255,255,0.08)',
            boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
          }}
        >
          {/* Header */}
          <div className="text-center mb-8">
            <div className="w-16 h-16 md:w-20 md:h-20 mx-auto rounded-full bg-gradient-to-r from-cyan to-primary flex items-center justify-center mb-4 shadow-lg shadow-cyan/20">
              <FaShieldAlt className="w-8 h-8 md:w-10 md:h-10 text-white" />
            </div>
            <h1 className="text-2xl md:text-3xl font-bold text-heading">Admin Panel</h1>
            <p className="text-text-soft text-xs md:text-sm mt-2">Sign in to manage your portfolio</p>
          </div>

          {/* Error Message - Show either error OR lockout timer, not both */}
          {error && !lockoutTime && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-4 p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-sm text-center"
            >
              {error}
            </motion.div>
          )}

          {/* Lockout Timer Display - Replaces error when locked out */}
          {lockoutTime && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-4 p-3 rounded-xl bg-yellow-500/10 border border-yellow-500/30 text-yellow-400 text-sm text-center"
            >
              Too many failed attempts. Please wait <strong>{remainingSeconds}</strong> second{remainingSeconds !== 1 ? 's' : ''} before trying again.
            </motion.div>
          )}

          {/* Warning at 4 attempts - Only show when NOT locked out */}
          {!lockoutTime && attempts >= 4 && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-xs text-yellow-400/70 text-center -mt-2 mb-2"
            >
              ⚠️ Warning: One more failed attempt will lock you out for 60 seconds
            </motion.p>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4 md:space-y-5">
            <div>
              <label className="block text-sm font-medium text-muted mb-1.5">
                Username
              </label>
              <div className="relative">
                <div className="absolute left-3 top-1/2 -translate-y-1/2 text-muted">
                  <FaUser className="w-4 h-4" />
                </div>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                  className="w-full pl-10 pr-4 py-2.5 md:py-3 rounded-xl bg-white/5 border border-border focus:border-cyan/60 focus:outline-none transition-all duration-300 text-text placeholder-muted text-sm md:text-base"
                  placeholder="Enter your username"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-muted mb-1.5">
                Password
              </label>
              <div className="relative">
                <div className="absolute left-3 top-1/2 -translate-y-1/2 text-muted">
                  <FaLock className="w-4 h-4" />
                </div>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full pl-10 pr-4 py-2.5 md:py-3 rounded-xl bg-white/5 border border-border focus:border-cyan/60 focus:outline-none transition-all duration-300 text-text placeholder-muted text-sm md:text-base"
                  placeholder="Enter your password"
                />
              </div>
            </div>

            {/* Attempts remaining - Only show when NOT locked out */}
            {!lockoutTime && attempts > 0 && attempts < 5 && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-xs text-muted text-center -mt-2 mb-2"
              >
                {5 - attempts} attempt{5 - attempts !== 1 ? 's' : ''} remaining
              </motion.p>
            )}

            <motion.button
              type="submit"
              disabled={isLoading || isLockedOut()}
              whileHover={{ scale: !isLockedOut() ? 1.02 : 1 }}
              whileTap={{ scale: !isLockedOut() ? 0.98 : 1 }}
              className={`relative rounded-xl w-full overflow-hidden group ${isLockedOut() ? 'opacity-50 cursor-not-allowed' : ''
                }`}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-cyan via-primary to-accent opacity-90 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute inset-0 bg-gradient-to-r from-cyan via-primary to-accent blur-xl opacity-0 group-hover:opacity-50 transition-opacity duration-500" />

              <div className="relative z-10 px-6 py-2.5 md:py-3 flex items-center justify-center gap-2 text-white font-bold rounded-xl text-sm md:text-base">
                {isLoading ? (
                  <>
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
                    />
                    Signing in...
                  </>
                ) : isLockedOut() ? (
                  `Locked out - ${remainingSeconds}s remaining`
                ) : (
                  <>
                    <FaSignInAlt className="w-4 h-4" />
                    Sign In
                  </>
                )}
              </div>
            </motion.button>
          </form>

          {/* Footer with Portfolio Link */}
          <div className="mt-6 space-y-3 text-center">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-xs text-cyan hover:text-mint transition-colors duration-300 group"
            >
              <FaArrowLeft className="w-3 h-3 group-hover:-translate-x-1 transition-transform duration-300" />
              Return to Portfolio
            </Link>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
