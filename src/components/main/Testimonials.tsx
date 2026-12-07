// src/components/main/Testimonials.tsx

'use client';

import { motion, type Variants, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import type { Testimonial } from '@/types';
import data from '@/lib/data.json';

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  const testimonials: Testimonial[] = data.testimonials || [];
  const totalCards = testimonials.length;

  useEffect(() => {
    setIsMounted(true);
  }, []);

  // ─── AUTO SLIDE ───
  useEffect(() => {
    if (isHovered || totalCards === 0) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % totalCards);
    }, 5000);

    return () => clearInterval(interval);
  }, [isHovered, totalCards]);

  // ─── NAVIGATION ───
  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + totalCards) % totalCards);
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % totalCards);
  };

  const goToDot = (index: number) => {
    setCurrentIndex(index);
  };

  // ─── GET VISIBLE CARDS ───
  const getVisibleCards = () => {
    const prev = (currentIndex - 1 + totalCards) % totalCards;
    const next = (currentIndex + 1) % totalCards;
    return {
      prev: testimonials[prev],
      current: testimonials[currentIndex],
      next: testimonials[next],
    };
  };

  const visibleCards = getVisibleCards();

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

  if (totalCards === 0) {
    return null;
  }

  return (
    <section className="min-h-screen w-full py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden" style={{ backgroundColor: 'var(--color-background-elevated)' }}>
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
            What People <span className="bg-gradient-to-r from-mint via-cyan to-primary bg-clip-text text-transparent">Say</span>
          </h2>
          <p className="text-text-soft text-base md:text-lg max-w-2xl mx-auto">
            Testimonials from clients and colleagues I've worked with
          </p>
        </motion.div>

        {/* ─── CAROUSEL ─── */}
        <div
          className="relative"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {/* Cards */}
          <div className="flex items-center justify-center gap-4 px-2 sm:px-6 md:gap-6 md:px-12">
            <AnimatePresence mode="wait">
              {/* Previous Card - Medium */}
              <motion.div
                key={`prev-${visibleCards.prev.id}`}
                initial={{ opacity: 0, x: -30, scale: 0.9 }}
                animate={{ opacity: 0.7, x: 0, scale: 0.9 }}
                exit={{ opacity: 0, x: 30, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="hidden md:block flex-shrink-0 w-[360px]"
              >
                <div
                  className="p-6 text-center"
                  style={{
                    background: 'rgba(255,255,255,0.02)',
                    backdropFilter: 'blur(12px)',
                    border: '1px solid rgba(255,255,255,0.04)',
                    borderRadius: '16px',
                    width: '360px',
                    height: '300px',
                  }}
                >
                  <p className="text-text-soft text-sm italic line-clamp-4 mb-4">
                    "{visibleCards.prev.line}"
                  </p>
                  <div className="w-10 h-10 mx-auto rounded-full bg-gradient-to-r from-mint/20 to-cyan/20 flex items-center justify-center mb-2">
                    <span className="text-sm font-bold text-mint">
                      {visibleCards.prev.name.charAt(0)}
                    </span>
                  </div>
                  <p className="text-text text-sm font-medium">{visibleCards.prev.name}</p>
                  <p className="text-muted text-xs">{visibleCards.prev.role}</p>
                </div>
              </motion.div>

              {/* Current Card - Larger (Center) */}
              <motion.div
                key={`current-${visibleCards.current.id}`}
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: -20 }}
                transition={{
                  type: 'spring',
                  stiffness: 200,
                  damping: 25,
                  duration: 0.5
                }}
                className="relative z-10 w-full max-w-full sm:max-w-[420px] md:max-w-[460px]"
              >
                <div
                  className="relative w-full min-h-[360px] md:w-[460px] md:h-[380px] p-6 sm:p-8 md:p-10 text-center"
                  style={{
                    background: 'linear-gradient(135deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0.02) 100%)',
                    backdropFilter: 'blur(20px)',
                    border: '1px solid rgba(255,255,255,0.08)',
                    borderRadius: '20px',
                    boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
                  }}
                >
                  {/* Glow Effect */}
                  <div className="absolute -inset-1 bg-gradient-to-r from-mint/20 via-cyan/20 to-primary/20 rounded-[20px] blur-xl opacity-50" />

                  {/* Quote Icon */}
                  <div className="absolute -top-4 -left-2 text-6xl text-mint/10 font-serif">"</div>
                  <div className="absolute -bottom-8 -right-2 text-6xl text-mint/10 font-serif">"</div>

                  <div className="relative z-10 h-full flex flex-col justify-center">
                    {/* Testimonial Line */}
                    <p className="text-text text-sm sm:text-base md:text-lg leading-relaxed mb-6">
                      "{visibleCards.current.line}"
                    </p>

                    {/* Separator Line */}
                    <div className="w-16 h-0.5 mx-auto bg-gradient-to-r from-mint via-cyan to-primary rounded-full mb-5" />

                    {/* Avatar Circle with First Letter */}
                    <div className="w-12 h-12 sm:w-14 sm:h-14 mx-auto rounded-full bg-gradient-to-r from-mint via-cyan to-primary flex items-center justify-center mb-3 shadow-lg shadow-mint/20">
                      <span className="text-lg sm:text-xl font-bold text-background">
                        {visibleCards.current.name.charAt(0)}
                      </span>
                    </div>

                    {/* Name */}
                    <p className="text-heading text-base font-bold">
                      {visibleCards.current.name}
                    </p>

                    {/* Role */}
                    <p className="text-muted text-sm">
                      {visibleCards.current.role}
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Next Card - Medium */}
              <motion.div
                key={`next-${visibleCards.next.id}`}
                initial={{ opacity: 0, x: 30, scale: 0.9 }}
                animate={{ opacity: 0.7, x: 0, scale: 0.9 }}
                exit={{ opacity: 0, x: -30, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="hidden md:block flex-shrink-0 w-[360px]"
              >
                <div
                  className="p-6 text-center"
                  style={{
                    background: 'rgba(255,255,255,0.02)',
                    backdropFilter: 'blur(12px)',
                    border: '1px solid rgba(255,255,255,0.04)',
                    borderRadius: '16px',
                    width: '360px',
                    height: '300px',
                  }}
                >
                  <p className="text-text-soft text-sm italic line-clamp-4 mb-4">
                    "{visibleCards.next.line}"
                  </p>
                  <div className="w-10 h-10 mx-auto rounded-full bg-gradient-to-r from-mint/20 to-cyan/20 flex items-center justify-center mb-2">
                    <span className="text-sm font-bold text-mint">
                      {visibleCards.next.name.charAt(0)}
                    </span>
                  </div>
                  <p className="text-text text-sm font-medium">{visibleCards.next.name}</p>
                  <p className="text-muted text-xs">{visibleCards.next.role}</p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-8 flex items-center justify-center gap-3 sm:gap-5">
            <button
              onClick={goToPrevious}
              className="flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full border border-border bg-white/5 text-muted backdrop-blur-sm transition-all duration-300 hover:scale-110 hover:border-mint/40 hover:text-mint"
              aria-label="Previous"
            >
              <FaChevronLeft className="h-4 w-4" />
            </button>

            <div className="flex items-center gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToDot(index)}
                  className={`rounded-full transition-all duration-300 ${index === currentIndex
                    ? 'h-2.5 w-8 bg-gradient-to-r from-mint to-cyan'
                    : 'h-2.5 w-2.5 bg-white/20 hover:bg-white/40'
                    }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>

            <button
              onClick={goToNext}
              className="flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full border border-border bg-white/5 text-muted backdrop-blur-sm transition-all duration-300 hover:scale-110 hover:border-mint/40 hover:text-mint"
              aria-label="Next"
            >
              <FaChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}