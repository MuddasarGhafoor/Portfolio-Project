// src/components/main/Stats.tsx

'use client';

import { motion, type Variants } from 'framer-motion';
import { useEffect, useState, useRef } from 'react';
import {
  FaBriefcase,
  FaProjectDiagram,
  FaUsers,
  FaCode
} from 'react-icons/fa';
import type { Stat } from '@/types';
import data from '@/lib/data.json';

// ─── ICON MAP ───
const iconMap: Record<string, React.ReactNode> = {
  FaBriefcase: <FaBriefcase className="w-6 h-6 md:w-7 md:h-7" />,
  FaProjectDiagram: <FaProjectDiagram className="w-6 h-6 md:w-7 md:h-7" />,
  FaUsers: <FaUsers className="w-6 h-6 md:w-7 md:h-7" />,
  FaCode: <FaCode className="w-6 h-6 md:w-7 md:h-7" />,
};

export default function Stats() {
  const [isMounted, setIsMounted] = useState(false);
  const [counts, setCounts] = useState<Record<number, number>>({});
  const sectionRef = useRef<HTMLElement>(null);
  const [hasAnimated, setHasAnimated] = useState(false);

  const stats: Stat[] = data.stats || [];

  useEffect(() => {
    setIsMounted(true);
  }, []);

  // ─── COUNTING ANIMATION ───
  useEffect(() => {
    if (!isMounted || stats.length === 0 || hasAnimated) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimated) {
            setHasAnimated(true);

            // Initialize counts to 0
            const initialCounts: Record<number, number> = {};
            stats.forEach((stat) => {
              initialCounts[stat.id] = 0;
            });
            setCounts(initialCounts);

            // Animate each stat
            stats.forEach((stat) => {
              const duration = 2000; // 2 seconds
              const steps = 60;
              const increment = stat.value / steps;
              let currentStep = 0;

              const timer = setInterval(() => {
                currentStep++;
                if (currentStep >= steps) {
                  setCounts((prev) => ({ ...prev, [stat.id]: stat.value }));
                  clearInterval(timer);
                } else {
                  setCounts((prev) => ({
                    ...prev,
                    [stat.id]: Math.min(Math.round(increment * currentStep), stat.value),
                  }));
                }
              }, duration / steps);
            });
          }
        });
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, [isMounted, stats, hasAnimated]);

  // ─── VARIANTS ───
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: 'spring',
        stiffness: 100,
        damping: 12,
      },
    },
  };

  if (stats.length === 0) {
    return null;
  }

  return (
    <section
      ref={sectionRef}
      className="relative w-full overflow-hidden py-12 md:py-16"
      style={{ backgroundColor: 'var(--color-mint)' }}
    >
      <div
        className="absolute inset-0 z-0"
        style={{
          background: 'rgba(10,10,26,0.08)',
          backdropFilter: 'blur(10px)',
          WebkitBackdropFilter: 'blur(10px)',
        }}
      />
      {/* ─── CURVED BACKGROUND LINES ─── */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
        <svg
          className="absolute inset-0 w-full h-full"
          viewBox="0 0 1200 400"
          preserveAspectRatio="none"
        >
          {/* Line 1 */}
          <motion.path
            d="M 0 50 C 200 100, 400 0, 600 80 C 800 160, 1000 20, 1200 60"
            fill="none"
            stroke="#0A0A1A"
            strokeWidth="1.5"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2, ease: "easeInOut" }}
          />
          {/* Line 2 */}
          <motion.path
            d="M 0 120 C 250 60, 450 180, 650 100 C 850 20, 1050 160, 1200 120"
            fill="none"
            stroke="#0A0A1A"
            strokeWidth="1.5"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2.5, ease: "easeInOut", delay: 0.3 }}
          />
          {/* Line 3 */}
          <motion.path
            d="M 0 190 C 300 250, 500 80, 700 170 C 900 260, 1100 100, 1200 180"
            fill="none"
            stroke="#0A0A1A"
            strokeWidth="1.5"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 3, ease: "easeInOut", delay: 0.6 }}
          />
          {/* Line 4 */}
          <motion.path
            d="M 0 260 C 180 320, 380 180, 580 250 C 780 320, 980 180, 1200 240"
            fill="none"
            stroke="#0A0A1A"
            strokeWidth="1.5"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2.8, ease: "easeInOut", delay: 0.9 }}
          />
          {/* Line 5 */}
          <motion.path
            d="M 0 330 C 220 280, 420 380, 620 310 C 820 240, 1020 360, 1200 320"
            fill="none"
            stroke="#0A0A1A"
            strokeWidth="1.5"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 3.2, ease: "easeInOut", delay: 1.2 }}
          />
        </svg>
      </div>

      {/* ─── CONTENT ─── */}
      <div className="relative z-10 max-w-5xl mx-auto">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={containerVariants}
          className="grid grid-cols-2 gap-6 sm:gap-8 md:flex md:items-center md:justify-between md:gap-6 lg:gap-10"
        >
          {stats.map((stat) => (
            <motion.div
              key={stat.id}
              variants={itemVariants}
              className="flex items-center justify-center gap-3 md:flex-1 md:gap-4"
            >
              {/* 3D Icon with Curved Shape and Shadow */}
              <motion.div
                className="relative flex-shrink-0"
                whileHover={{
                  y: -5,
                  rotate: -5,
                  transition: { type: 'spring', stiffness: 300 },
                }}
              >
                {/* Glow behind icon */}
                <div
                  className="absolute inset-0 rounded-2xl blur-xl"
                  style={{
                    background: 'radial-gradient(circle, rgba(10,10,26,0.15) 0%, transparent 70%)',
                    transform: 'scale(1.2)',
                  }}
                />

                {/* Curved 3D Icon Container with Gradient */}
                <div
                  className="relative w-14 h-14 md:w-16 md:h-16 flex items-center justify-center"
                  style={{
                    background: 'linear-gradient(135deg, #C2F8CB, #4CC9F0)',
                    borderRadius: '35% 65% 45% 55% / 55% 40% 60% 45%',
                    border: '1px solid rgba(194,248,203,0.3)',
                    boxShadow: '8px 8px 20px rgba(0,0,0,0.15), -4px -4px 12px rgba(194,248,203,0.2), inset 2px 2px 8px rgba(194,248,203,0.1)',
                    transform: 'rotate(-2deg)',
                    color: '#0A0A1A',
                  }}
                >
                  <span className="transform rotate-2">
                    {iconMap[stat.icon] || stat.icon}
                  </span>
                </div>
              </motion.div>

              {/* Label and Value */}
              <div>
                <p className="text-2xl md:text-3xl lg:text-4xl font-bold text-gradient-neon" >
                  {counts[stat.id] !== undefined ? counts[stat.id] : 0}
                  {stat.label === 'Years Experience' && '+'}
                </p>
                <p className="text-sm md:text-base font-medium text-gradient-cyber">
                  {stat.label}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}