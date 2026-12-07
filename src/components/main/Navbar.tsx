// src/components/main/Navbar.tsx

'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { FaBars, FaTimes } from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';
import { navLinks } from '@/lib/data';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();
  const [showNavbar, setShowNavbar] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowNavbar(window.scrollY > 100);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? 'hidden' : 'unset';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMenuOpen]);

  return (
    <>
      {/* ─── NAVBAR ─── */}
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed left-1/2 -translate-x-1/2 z-50 transition-all duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isScrolled
            ? 'top-0 w-[90%] md:w-[100%] rounded-none bg-background-surface/70 backdrop-blur-xl border-b border-border shadow-lg'
            : 'top-4 w-[92%] md:w-[55%] rounded-2xl glass border border-border'
        }`}
        style={{
          maxWidth: isScrolled ? '1400px' : '1200px',
        }}
      >
        <nav className="flex items-center justify-between px-4 sm:px-6 h-16 md:h-[60px]">
          {/* Logo */}
          <Link
            href="/"
            className="text-2xl md:text-3xl font-bold text-gradient-cyber hover:opacity-80 transition-opacity duration-300"
          >
            FA
          </Link>

          {/* Desktop Links */}
          <ul className="hidden md:flex items-center gap-1 lg:gap-2 ml-auto">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <li key={link.name} className="relative group">
                  <Link
                    href={link.href}
                    className={`relative px-3 lg:px-4 py-2 text-sm lg:text-base font-medium transition-colors duration-300 ${
                      isActive ? 'text-mint' : 'text-muted hover:text-mint'
                    }`}
                  >
                    <span className="relative z-10">{link.name}</span>

                    {/* Active Indicator */}
                    {isActive && (
                      <motion.span
                        layoutId="activeNav"
                        className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-[80%] h-0.5 bg-gradient-cyber rounded-full shadow-cyan"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}

                    {/* Hover Line Effect (only if not active) */}
                    {!isActive && (
                      <span className="absolute left-0 bottom-0 w-0 h-0.5 bg-gradient-cyber/50 rounded-full transition-all duration-300 group-hover:w-full" />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-primary p-2 rounded-full hover:bg-primary/10 transition-colors duration-300 ml-auto"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <FaTimes size={22} /> : <FaBars size={22} />}
          </button>
        </nav>
      </motion.header>

      {/* ─── MOBILE MENU ─── */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 md:hidden bg-glass-heavy backdrop-blur-2xl flex flex-col"
          >
            <motion.div
              initial={{ y: -30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -30, opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col items-center justify-center flex-1 gap-8 px-8 -mt-12"
            >
              {navLinks.map((link, index) => {
                const isActive = pathname === link.href;
                return (
                  <motion.div
                    key={link.name}
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ delay: index * 0.08 }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setIsMenuOpen(false)}
                      className={`relative text-3xl md:text-4xl font-bold transition-colors duration-300 ${
                        isActive ? 'text-gradient-neon' : 'text-muted hover:text-primary'
                      }`}
                    >
                      {link.name}
                      {isActive && (
                        <motion.span
                          layoutId="activeMobileNav"
                          className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-[90%] h-0.5 bg-gradient-neon rounded-full shadow-accent"
                          transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                        />
                      )}
                    </Link>
                  </motion.div>
                );
              })}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}