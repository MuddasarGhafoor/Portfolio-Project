// src/components/main/About.tsx

'use client';

import { motion, type Variants } from 'framer-motion';
import { useEffect, useState } from 'react';
import { FaCheckCircle, FaTrophy } from 'react-icons/fa';
import type { AboutData, Achievement } from '@/types';
import data from '@/lib/data.json';

export default function About() {
  const [isMounted, setIsMounted] = useState(false);
  const aboutData: AboutData = data.about;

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

  const cardVariants: Variants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        type: 'spring',
        stiffness: 80,
        damping: 15,
      },
    },
  };

  // ─── RANDOM PARTICLES ───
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

  if (!aboutData) {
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

        {/* Floating Particles */}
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
      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            {aboutData.title}
          </h2>
          <p className="text-text-soft text-base md:text-lg max-w-2xl mx-auto">
            {aboutData.subtitle}
          </p>
        </motion.div>

        <motion.div
          initial="hidden"
          animate="visible"
          variants={containerVariants}
          className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12"
        >
          {/* ─── LEFT COLUMN ─── */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col h-full"
          >
            <div className="flex-1 flex flex-col items-center justify-center space-y-6">
              {/* Paragraphs */}
              {aboutData.paragraphs.map((paragraph, index) => (
                <motion.p
                  key={index}
                  variants={itemVariants}
                  className="text-text-soft text-sm md:text-base leading-relaxed text-center"
                >
                  {paragraph}
                </motion.p>
              ))}
            </div>
          </motion.div>

          {/* ─── RIGHT COLUMN ─── */}
          <motion.div
            variants={cardVariants}
            className="flex h-full"
          >
            <div className="relative group w-full">
              <div className="absolute -inset-4 bg-gradient-to-r from-mint/20 via-cyan/20 to-primary/20 rounded-2xl blur-2xl opacity-0 group-hover:opacity-60 transition-opacity duration-700" />

              <div
                className="relative rounded-2xl p-6 md:p-8 transition-all duration-500 hover:scale-[1.02] hover:-translate-y-1 w-full h-full flex flex-col items-center justify-center"
                style={{
                  background: 'linear-gradient(135deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0.02) 100%)',
                  backdropFilter: 'blur(20px)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
                }}
              >
                <h3 className="text-lg md:text-xl font-bold text-heading mb-6 flex items-center gap-3 flex-shrink-0">
                  <FaTrophy className="w-5 h-5 text-mint" />
                  Achievements
                </h3>

                <div className="space-y-4 w-full">
                  {aboutData.achievements.map((achievement: Achievement, index) => (
                    <motion.div
                      key={achievement.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="relative pl-4 border-l-2 border-mint/30 hover:border-mint transition-all duration-300 group/item"
                    >
                      <div className="flex items-start gap-3">
                        <div className="w-6 h-6 rounded-full bg-gradient-to-r from-mint/20 to-cyan/20 flex items-center justify-center flex-shrink-0 mt-0.5 group-hover/item:scale-110 transition-transform duration-300">
                          <span className="text-xs font-bold text-mint">{achievement.id}</span>
                        </div>
                        <div>
                          <h4 className="text-text font-semibold text-sm md:text-base group-hover/item:text-mint transition-colors duration-300">
                            {achievement.name}
                          </h4>
                          <p className="text-text-soft text-xs md:text-sm mt-1">
                            {achievement.description}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* ─── FOCUS AREAS ─── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="mt-12"
        >
          <h3 className="text-lg md:text-xl font-bold text-heading text-center mb-4">
            Focus Areas
          </h3>
          <div className="flex flex-wrap justify-center gap-3">
            {aboutData.focusAreas.map((area, index) => (
              <motion.span
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 + index * 0.05 }}
                className="px-4 py-2 text-sm font-medium bg-white/5 border border-border rounded-full text-text-soft hover:border-mint/30 transition-all duration-300 flex items-center gap-2"
              >
                <FaCheckCircle className="w-3.5 h-3.5 text-mint" />
                {area}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}