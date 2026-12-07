// src/components/main/ScrollToTop.tsx

'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaArrowUp } from 'react-icons/fa';

export default function ScrollToTop() {
  const [isVisible, setIsVisible] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      // Show button after scrolling down 200px
      const scrollY = window.scrollY;
      setIsVisible(scrollY > 200);

      // Calculate scroll progress percentage
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollHeight > 0 ? (scrollY / scrollHeight) * 100 : 0;
      setScrollProgress(Math.min(progress, 100));
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    
    // Initial calculation
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  // Circle circumference for progress ring
  const radius = 20;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (scrollProgress / 100) * circumference;

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, scale: 0.5, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.5, y: 20 }}
          transition={{
            type: 'spring',
            stiffness: 260,
            damping: 20,
            duration: 0.3,
          }}
          className="fixed bottom-8 right-8 z-50 cursor-pointer group"
          onClick={scrollToTop}
        >
          {/* Glow Effect */}
          <motion.div
            className="absolute inset-0 rounded-full bg-gradient-to-r from-mint via-cyan to-primary blur-xl opacity-0 group-hover:opacity-40 transition-opacity duration-500"
            animate={{
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />

          {/* Circular Progress Container */}
          <div className="relative w-14 h-14 md:w-16 md:h-16">
            {/* Progress Ring SVG */}
            <svg
              className="absolute inset-0 transform -rotate-90 w-full h-full"
              viewBox="0 0 48 48"
            >
              {/* Background Circle */}
              <circle
                cx="24"
                cy="24"
                r={radius}
                fill="none"
                stroke="rgba(255,255,255,0.08)"
                strokeWidth="3"
              />
              
              {/* Progress Circle - Tracks percentage */}
              <motion.circle
                cx="24"
                cy="24"
                r={radius}
                fill="none"
                stroke="url(#progressGradient)"
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                initial={false}
                animate={{ strokeDashoffset }}
                transition={{
                  type: 'spring',
                  stiffness: 100,
                  damping: 20,
                }}
              />
              
              {/* Gradient Definition */}
              <defs>
                <linearGradient id="progressGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#C2F8CB" />
                  <stop offset="40%" stopColor="#4CC9F0" />
                  <stop offset="70%" stopColor="#7209B7" />
                  <stop offset="100%" stopColor="#F72585" />
                </linearGradient>
              </defs>
            </svg>

            {/* Center Button - Arrow */}
            <motion.div
              className="absolute inset-[4px] rounded-full bg-glass flex items-center justify-center border border-white/5 group-hover:border-mint/30 transition-all duration-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.9 }}
            >
              <motion.div
                animate={{
                  y: [0, -3, 0],
                }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <FaArrowUp className="w-3.5 h-3.5 md:w-4 md:h-4 text-white group-hover:text-mint transition-colors duration-300" />
              </motion.div>
            </motion.div>
          </div>

          {/* Tooltip on hover */}
          <motion.div
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 0 }}
            whileHover={{ opacity: 1, y: 0 }}
            className="absolute -top-12 left-1/2 -translate-x-1/2 px-3 py-1.5 rounded-lg bg-background-surface border border-border text-xs text-muted whitespace-nowrap pointer-events-none transition-all duration-300"
          >
            Scroll to Top
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}