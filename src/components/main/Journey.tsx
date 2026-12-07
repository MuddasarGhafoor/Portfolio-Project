// src/components/main/Journer.tsx

'use client';

import { motion, type Variants } from 'framer-motion';
import { useState, useEffect } from 'react';
import type { JourneyItem } from '@/types';
import data from '@/lib/data.json';

export default function Journey() {
  const [activeTab, setActiveTab] = useState<'experience' | 'education'>('experience');
  const [isMounted, setIsMounted] = useState(false);
  
  const { journey } = data;
  const experienceData: JourneyItem[] = journey.experience || [];
  const educationData: JourneyItem[] = journey.education || [];
  
  const currentData = activeTab === 'experience' ? experienceData : educationData;
  const totalCards = currentData.length;

  useEffect(() => {
    setIsMounted(true);
  }, []);

  // ─── VARIANTS ───
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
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

  // ─── RANDOM PARTICLES (Client-side only) ───
  const getParticlePositions = () => {
    const positions = [];
    for (let i = 0; i < 15; i++) {
      positions.push({
        top: 5 + Math.random() * 90,
        left: 5 + Math.random() * 90,
        delay: Math.random() * 5,
        duration: 4 + Math.random() * 4,
        size: 2 + Math.random() * 3,
        opacity: 0.1 + Math.random() * 0.15,
      });
    }
    return positions;
  };

  const [particles, setParticles] = useState<Array<{
    top: number;
    left: number;
    delay: number;
    duration: number;
    size: number;
    opacity: number;
  }>>([]);

  useEffect(() => {
    setParticles(getParticlePositions());
  }, []);

  if (totalCards === 0) {
    return null;
  }

  return (
    <section className="min-h-screen w-full py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden" style={{ backgroundColor: 'var(--color-background-soft)' }}>
      {/* ─── BACKGROUND EFFECTS ─── */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(194,248,203,0.08) 0%, rgba(76,201,240,0.04) 40%, transparent 70%)'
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
            background: 'radial-gradient(circle, rgba(114,9,183,0.06) 0%, rgba(247,37,133,0.03) 40%, transparent 70%)'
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

        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(76,201,240,0.05) 0%, rgba(194,248,203,0.03) 40%, transparent 70%)'
          }}
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 7,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2
          }}
        />

        <div className="absolute inset-0" style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.01) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.01) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px'
        }} />

        {/* Floating Particles - Only render on client */}
        {isMounted && particles.map((pos, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full"
            style={{
              background: i % 3 === 0 ? 'rgba(194,248,203,0.3)' :
                i % 3 === 1 ? 'rgba(76,201,240,0.3)' :
                  'rgba(114,9,183,0.2)',
              top: `${pos.top}%`,
              left: `${pos.left}%`,
              width: `${pos.size}px`,
              height: `${pos.size}px`,
              opacity: pos.opacity,
            }}
            animate={{
              y: [0, -60, 0],
              opacity: [0, pos.opacity + 0.2, 0],
            }}
            transition={{
              duration: pos.duration,
              repeat: Infinity,
              delay: pos.delay,
            }}
          />
        ))}
      </div>

      {/* ─── CONTENT ─── */}
      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            My <span className="bg-gradient-to-r from-mint via-cyan to-primary bg-clip-text text-transparent">Journey</span>
          </h2>
          <p className="text-text-soft text-base md:text-lg max-w-2xl mx-auto">
            A timeline of my professional experience and educational background
          </p>
        </motion.div>

        {/* ─── TABS ─── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex justify-center mb-12"
        >
          <div className="relative flex p-1 rounded-full bg-white/5 border border-border" style={{ backdropFilter: 'blur(10px)' }}>
            <motion.button
              className={`relative px-8 py-3 rounded-full text-sm font-medium transition-all duration-300 ${
                activeTab === 'experience' 
                  ? 'text-background' 
                  : 'text-muted hover:text-text'
              }`}
              onClick={() => setActiveTab('experience')}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.95 }}
            >
              {activeTab === 'experience' && (
                <motion.div
                  layoutId="tabBackground"
                  className="absolute inset-0 rounded-full bg-gradient-to-r from-mint via-cyan to-primary"
                  transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                />
              )}
              <span className="relative z-10">Experience</span>
            </motion.button>

            <motion.button
              className={`relative px-8 py-3 rounded-full text-sm font-medium transition-all duration-300 ${
                activeTab === 'education' 
                  ? 'text-background' 
                  : 'text-muted hover:text-text'
              }`}
              onClick={() => setActiveTab('education')}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.95 }}
            >
              {activeTab === 'education' && (
                <motion.div
                  layoutId="tabBackground"
                  className="absolute inset-0 rounded-full bg-gradient-to-r from-mint via-cyan to-primary"
                  transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                />
              )}
              <span className="relative z-10">Education</span>
            </motion.button>
          </div>
        </motion.div>

        {/* ─── CARDS WITH CURVED LINE ─── */}
        <div className="relative">
          {/* Curved SVG Line - Always Behind Cards */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0">
            <svg 
              className="w-full h-full"
              viewBox="0 0 1000 200" 
              preserveAspectRatio="none"
            >
              <defs>
                <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#C2F8CB" stopOpacity="0.8" />
                  <stop offset="50%" stopColor="#4CC9F0" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#7209B7" stopOpacity="0.8" />
                </linearGradient>
                <linearGradient id="lineGlow" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#C2F8CB" />
                  <stop offset="50%" stopColor="#4CC9F0" />
                  <stop offset="100%" stopColor="#7209B7" />
                </linearGradient>
              </defs>
              {/* Glow line - behind main line */}
              <motion.path
                d="M 50 100 
                   C 200 0, 300 200, 500 100 
                   C 700 0, 800 200, 950 100"
                fill="none"
                stroke="url(#lineGlow)"
                strokeWidth="12"
                strokeLinecap="round"
                opacity="0"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 0.08 }}
                transition={{ 
                  pathLength: { duration: 1.5, ease: "easeInOut" },
                  opacity: { duration: 0.8 }
                }}
              />
              {/* Main line */}
              <motion.path
                d="M 50 100 
                   C 200 0, 300 200, 500 100 
                   C 700 0, 800 200, 950 100"
                fill="none"
                stroke="url(#lineGradient)"
                strokeWidth="3"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 0.3 }}
                transition={{ 
                  pathLength: { duration: 1.5, ease: "easeInOut", delay: 0.1 },
                  opacity: { duration: 0.8, delay: 0.1 }
                }}
              />
            </svg>
          </div>

          {/* Cards - On top of line */}
          <motion.div
            key={activeTab}
            initial="hidden"
            animate="visible"
            variants={containerVariants}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 relative z-10"
          >
            {currentData.map((item) => (
              <motion.div
                key={item.id}
                variants={itemVariants}
                className="flex"
              >
                <div 
                  className="flex-1 p-6 md:p-8 text-center flex flex-col items-center justify-center relative"
                  style={{
                    background: 'rgba(255,255,255,0.03)',
                    backdropFilter: 'blur(16px)',
                    border: '1px solid rgba(255,255,255,0.06)',
                    borderRadius: '16px',
                    minHeight: '280px',
                    height: '100%',
                    width: '100%',
                  }}
                >
                  {/* Timeline dot on top of card */}
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <div className="w-6 h-6 rounded-full bg-gradient-to-r from-mint via-cyan to-primary border-2 border-background shadow-lg shadow-mint/20" />
                  </div>

                  <span className="inline-block text-xs text-muted bg-white/5 px-4 py-1.5 mb-4 rounded-full border border-border">
                    {item.date}
                  </span>

                  <h3 className="text-xl md:text-2xl font-bold text-heading mb-4">
                    {item.title}
                  </h3>

                  <p className="text-text-soft text-sm md:text-base">
                    {item.institute}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}