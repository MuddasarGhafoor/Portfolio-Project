// src/components/main/FAQSection.tsx

'use client';

import { motion, type Variants, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import { FaPlus, FaMinus, FaPaperPlane } from 'react-icons/fa';
import data from '@/lib/data.json';

interface FAQ {
  id: number;
  question: string;
  answer: string;
}

export default function FAQSection() {
  const [isMounted, setIsMounted] = useState(false);
  const [activeId, setActiveId] = useState<number | null>(null);
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  // ─── GET FAQS FROM SEPARATE SECTION ───
  const faqs: FAQ[] = data.faqs || [];

  // ─── VARIANTS ───
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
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

  const answerVariants: Variants = {
    hidden: { opacity: 0, height: 0 },
    visible: {
      opacity: 1,
      height: 'auto',
      transition: {
        type: 'spring',
        stiffness: 80,
        damping: 15,
      },
    },
  };

  const toggleFAQ = (id: number) => {
    setActiveId(activeId === id ? null : id);
  };

  // ─── RANDOM PARTICLES ───
  const getParticlePositions = () => {
    const positions = [];
    for (let i = 0; i < 15; i++) {
      positions.push({
        top: 5 + Math.random() * 90,
        left: 5 + Math.random() * 90,
        delay: Math.random() * 6,
        duration: 5 + Math.random() * 5,
        size: 1.5 + Math.random() * 2.5,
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
  }>>([]);

  useEffect(() => {
    setParticles(getParticlePositions());
  }, []);

  return (
    <section className="min-h-screen w-full py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden" style={{ backgroundColor: 'var(--color-background-soft)' }}>
      {/* ─── BACKGROUND EFFECTS ─── */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Gradient Orbs */}
        <motion.div
          className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(76,201,240,0.12) 0%, rgba(67,97,238,0.08) 40%, transparent 70%)'
          }}
          animate={{
            scale: [1, 1.1, 1],
            x: [0, 30, 0],
          }}
          transition={{
            duration: 9,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />

        <motion.div
          className="absolute -bottom-40 -left-40 w-[500px] h-[500px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(114,9,183,0.1) 0%, rgba(247,37,133,0.06) 40%, transparent 70%)'
          }}
          animate={{
            scale: [1, 1.15, 1],
            x: [0, -30, 0],
          }}
          transition={{
            duration: 11,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1
          }}
        />

        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(247,37,133,0.06) 0%, rgba(76,201,240,0.04) 40%, transparent 70%)'
          }}
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 7,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2
          }}
        />

        {/* Diagonal Lines Pattern */}
        <div className="absolute inset-0 opacity-5" style={{
          backgroundImage: `
            repeating-linear-gradient(
              45deg,
              transparent,
              transparent 40px,
              rgba(255,255,255,0.02) 40px,
              rgba(255,255,255,0.02) 41px
            )
          `
        }} />

        {/* Floating Particles */}
        {isMounted && particles.map((pos, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full"
            style={{
              background: i % 3 === 0 ? 'rgba(114,9,183,0.2)' :
                i % 3 === 1 ? 'rgba(76,201,240,0.2)' :
                  'rgba(247,37,133,0.15)',
              top: `${pos.top}%`,
              left: `${pos.left}%`,
              width: `${pos.size}px`,
              height: `${pos.size}px`,
            }}
            animate={{
              y: [0, -50, 0],
              opacity: [0, 0.3, 0],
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
      <div className="relative z-10 max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            Frequently Asked <span className="bg-gradient-to-r from-primary via-cyan to-accent bg-clip-text text-transparent">Questions</span>
          </h2>
          <p className="text-text-soft text-base md:text-lg max-w-2xl mx-auto">
            Find answers to common questions about my services, process, and how we can work together.
          </p>
        </motion.div>

        {/* FAQ List */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={containerVariants}
          className="space-y-4"
        >
          {faqs.map((faq) => {
            const isActive = activeId === faq.id;
            const isHovered = hoveredId === faq.id;

            return (
              <motion.div
                key={faq.id}
                variants={itemVariants}
                onMouseEnter={() => setHoveredId(faq.id)}
                onMouseLeave={() => setHoveredId(null)}
                className="relative group"
              >
                {/* Glow Effect */}
                <div className={`absolute -inset-1 bg-gradient-to-r from-cyan/20 via-primary/20 to-accent/20 rounded-2xl blur-xl transition-opacity duration-500 ${isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-40'
                  }`} />

                {/* FAQ Card */}
                <div
                  className={`relative rounded-2xl transition-all duration-500 cursor-pointer ${isActive ? 'scale-[1.02]' : 'hover:scale-[1.01] hover:-translate-y-0.5'
                    }`}
                  style={{
                    background: isActive
                      ? 'linear-gradient(135deg, rgba(76,201,240,0.12) 0%, rgba(114,9,183,0.08) 50%, rgba(247,37,133,0.05) 100%)'
                      : 'linear-gradient(135deg, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0.01) 100%)',
                    backdropFilter: 'blur(16px)',
                    border: isActive
                      ? '1px solid rgba(76, 201, 240, 0.25)'
                      : '1px solid rgba(255,255,255,0.06)',
                    boxShadow: isActive
                      ? '0 20px 60px rgba(76, 201, 240, 0.06)'
                      : '0 8px 32px rgba(0,0,0,0.2)',
                  }}
                  onClick={() => toggleFAQ(faq.id)}
                >
                  {/* Question */}
                  <div className="flex items-center justify-between gap-4 p-6 md:p-8">
                    <div className="flex items-center gap-4 flex-1">
                      {/* Number Badge */}
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-500 ${isActive
                          ? 'bg-gradient-to-r from-cyan to-primary text-white shadow-lg shadow-cyan/30'
                          : 'bg-white/5 border border-border text-muted'
                        }`}>
                        <span className="text-sm font-bold">{String(faq.id).padStart(2, '0')}</span>
                      </div>

                      <h3 className={`text-base md:text-lg font-semibold transition-colors duration-300 ${isActive ? 'text-cyan' : 'text-heading group-hover:text-cyan'
                        }`}>
                        {faq.question}
                      </h3>
                    </div>

                    {/* Toggle Icon */}
                    <motion.div
                      animate={{ rotate: isActive ? 180 : 0 }}
                      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                      className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-300 ${isActive
                          ? 'bg-gradient-to-r from-cyan to-primary text-white shadow-lg shadow-cyan/30'
                          : 'bg-white/5 border border-border text-muted hover:border-cyan/30'
                        }`}
                    >
                      {isActive ? (
                        <FaMinus className="w-4 h-4" />
                      ) : (
                        <FaPlus className="w-4 h-4" />
                      )}
                    </motion.div>
                  </div>

                  {/* Answer */}
                  <AnimatePresence>
                    {isActive && (
                      <motion.div
                        initial="hidden"
                        animate="visible"
                        exit="hidden"
                        variants={answerVariants}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-6 md:px-8 md:pb-8">
                          <div className="h-px bg-gradient-to-r from-transparent via-cyan/20 to-transparent mb-6" />

                          <div className="flex gap-4">
                            <div className="w-1 bg-gradient-to-b from-cyan via-primary to-accent rounded-full flex-shrink-0" />

                            <p className="text-text-soft text-sm md:text-base leading-relaxed">
                              {faq.answer}
                            </p>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.7 }}
          className="mt-16"
        >
          <div
            className="relative rounded-2xl p-8 md:p-10 overflow-hidden"
            style={{
              background: 'linear-gradient(135deg, rgba(76,201,240,0.08) 0%, rgba(114,9,183,0.06) 50%, rgba(247,37,133,0.04) 100%)',
              backdropFilter: 'blur(16px)',
              border: '1px solid rgba(76,201,240,0.15)',
              boxShadow: '0 8px 40px rgba(0,0,0,0.3)',
            }}
          >
            {/* Decorative Elements */}
            <div className="absolute -top-20 -right-20 w-40 h-40 rounded-full bg-primary/10 blur-2xl" />
            <div className="absolute -bottom-20 -left-20 w-40 h-40 rounded-full bg-cyan/10 blur-2xl" />
            
            <div className="absolute top-0 right-0 w-32 h-32 overflow-hidden opacity-10">
              <div className="absolute top-0 right-0 w-64 h-0.5 bg-gradient-to-l from-cyan to-transparent rotate-45 transform origin-top-right" />
            </div>

            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="text-center md:text-left">
                <h3 className="text-xl md:text-2xl font-bold text-heading mb-2">
                  Still have questions?
                </h3>
                <p className="text-text-soft text-sm md:text-base">
                  I'm here to help! Let's discuss your project.
                </p>
              </div>

              <motion.a
                href="/contact"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="group relative inline-flex items-center gap-3 px-8 py-3.5 bg-gradient-to-r from-secondary via-purple to-accent text-white font-bold rounded-xl overflow-hidden shadow-lg shadow-cyan/20 hover:shadow-cyan/40 transition-all duration-300"
              >
                {/* Shine Effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                
                <span className="relative z-10 flex items-center gap-3">
                  <FaPaperPlane className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
                  Contact Me Directly
                </span>
              </motion.a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}