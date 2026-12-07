// src/components/main/FeaturedService.tsx

'use client';

import { motion, type Variants } from 'framer-motion';
import Link from 'next/link';
import { Service } from '@/types';
import { FaArrowRight } from 'react-icons/fa';
import { useEffect, useState } from 'react';

interface FeaturedServiceProps {
  service: Service;
}

export default function FeaturedService({ service }: FeaturedServiceProps) {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const cardVariants: Variants = {
    hidden: { opacity: 0, y: 40, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        type: 'spring',
        stiffness: 80,
        damping: 15,
        duration: 0.8,
      },
    },
  };

  // Service number for display
  const serviceNumber = typeof service.id === 'number' ? service.id : parseInt(service.id) || 1;

  // Generate random positions only on client side to avoid hydration mismatch
  const getRandomPositions = () => {
    const positions = [];
    for (let i = 0; i < 6; i++) {
      positions.push({
        top: 10 + Math.random() * 80,
        left: 10 + Math.random() * 80,
        delay: Math.random() * 4,
        duration: 4 + Math.random() * 3,
        isPurple: i % 2 === 0,
      });
    }
    return positions;
  };

  const [particlePositions, setParticlePositions] = useState<Array<{
    top: number;
    left: number;
    delay: number;
    duration: number;
    isPurple: boolean;
  }>>([]);

  useEffect(() => {
    setParticlePositions(getRandomPositions());
  }, []);

  return (
    <section className="min-h-screen w-full py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden" style={{ backgroundColor: 'var(--color-mint)', filter: "brightness(0.7) saturate(0.95)" }}>
      {/* ─── BACKGROUND ORBS ─── */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Large gradient orbs */}
        <motion.div 
          className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(114,9,183,0.25) 0%, rgba(67,97,238,0.15) 40%, transparent 70%)'
          }}
          animate={{
            scale: [1, 1.1, 1],
            x: [0, 20, 0],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        
        <motion.div 
          className="absolute -bottom-40 -left-40 w-[500px] h-[500px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(247,37,133,0.2) 0%, rgba(76,201,240,0.15) 40%, transparent 70%)'
          }}
          animate={{
            scale: [1, 1.15, 1],
            x: [0, -20, 0],
          }}
          transition={{
            duration: 7,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1
          }}
        />

        <motion.div 
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(76,201,240,0.15) 0%, rgba(114,9,183,0.1) 40%, transparent 70%)'
          }}
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.5, 0.8, 0.5],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2
          }}
        />

        {/* Small decorative dots - only render on client side */}
        {isMounted && (
          <>
            <motion.div 
              className="absolute top-20 left-20 w-3 h-3 rounded-full"
              style={{ background: 'rgba(114,9,183,0.3)' }}
              animate={{
                y: [0, -30, 0],
                opacity: [0.3, 0.8, 0.3],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
            <motion.div 
              className="absolute bottom-20 right-20 w-2 h-2 rounded-full"
              style={{ background: 'rgba(247,37,133,0.4)' }}
              animate={{
                y: [0, 30, 0],
                opacity: [0.4, 0.9, 0.4],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 1
              }}
            />
            <motion.div 
              className="absolute top-1/3 right-32 w-4 h-4 rounded-full"
              style={{ background: 'rgba(76,201,240,0.3)' }}
              animate={{
                x: [0, -40, 0],
                opacity: [0.3, 0.7, 0.3],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 2
              }}
            />
          </>
        )}
      </div>

      {/* ─── CONTENT ─── */}
      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-12">
          <div>
            <motion.h2 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="text-2xl md:text-3xl font-bold text-background"
            >
              What I Do
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-background/70 text-md mt-1"
            >
              My core expertise and focus area
            </motion.p>
          </div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Link
              href="/about"
              className="group flex items-center gap-2 text-background hover:text-primary transition-colors duration-300 text-sm font-medium px-4 py-2 rounded-full bg-white/50 hover:bg-white border border-white/30 hover:border-primary/30"
            >
              View All Services
              <FaArrowRight className="group-hover:translate-x-1 transition-transform duration-300" size={14} />
            </Link>
          </motion.div>
        </div>

        <motion.div
          initial="hidden"
          animate="visible"
          variants={cardVariants}
          className="relative group"
        >
          <div className="relative">
            {/* Card Shadow/Glow */}
            <div className="absolute -inset-4 bg-gradient-to-r from-primary/20 via-accent/20 to-cyan/20 rounded-[40%_60%_50%_50%/30%_40%_60%_70%] blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
            
            {/* Main Curvy Card - Increased size and padding */}
            <div 
              className="relative rounded-[30%_70%_50%_50%/40%_50%_60%_60%] p-10 md:p-14 lg:p-16 min-h-[380px] md:min-h-[420px] flex flex-col justify-between transition-all duration-700 hover:shadow-[0_30px_80px_rgba(0,0,0,0.15)] hover:scale-[1.02] hover:-translate-y-2 overflow-visible"
              style={{
                background: 'linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.85) 100%)',
                backdropFilter: 'blur(20px)',
                border: '1px solid rgba(255,255,255,0.3)',
                boxShadow: '0 10px 40px rgba(0,0,0,0.08)',
              }}
            >
              {/* Decorative elements inside card */}
              <div className="absolute -top-20 -right-20 w-48 h-48 rounded-full" style={{
                background: 'radial-gradient(circle, rgba(114,9,183,0.08) 0%, transparent 70%)'
              }} />
              <div className="absolute -bottom-20 -left-20 w-40 h-40 rounded-full" style={{
                background: 'radial-gradient(circle, rgba(247,37,133,0.06) 0%, transparent 70%)'
              }} />
              <div className="absolute top-1/2 right-10 w-32 h-32 rounded-full" style={{
                background: 'radial-gradient(circle, rgba(76,201,240,0.05) 0%, transparent 70%)'
              }} />

              {/* Content with better padding */}
              <div className="relative z-10 flex-1 flex flex-col h-full">
                {/* Header - with proper spacing */}
                <div className="flex items-center gap-3 mb-5">
                  <span className="mx-8 px-4 py-1.5 text-[11px] font-bold bg-gradient-to-r from-primary to-secondary text-white rounded-full uppercase tracking-wider">
                    Featured
                  </span>
                </div>

                {/* Title with gradient - increased size */}
                <h3 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 mx-4 bg-gradient-to-r from-primary via-secondary to-cyan bg-clip-text text-transparent leading-tight">
                  {service.title}
                </h3>

                {/* Description with better spacing */}
                <p className="mx-4 text-background text-base md:text-lg max-w-3xl leading-relaxed mb-8">
                  {service.description}
                </p>

                {/* Tech Stack with better visibility */}
                <div className="flex justify-center flex-wrap max-w-[80%] gap-2.5 m-auto">
                  {service.techStack.map((tech, index) => (
                    <motion.span
                      key={index}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: index * 0.05 }}
                      className="px-4 py-1.5 text-sm font-medium cursor-pointer bg-gradient-to-r from-primary/10 to-cyan/10 border border-primary/20 rounded-full text-primary hover:bg-gradient-to-r hover:from-primary/20 hover:to-cyan/20 hover:border-primary/40 transition-all duration-300"
                    >
                      {tech}
                    </motion.span>
                  ))}
                </div>
              </div>

              {/* Decorative floating particles - only on client side */}
              {isMounted && particlePositions.length > 0 && (
                <div className="absolute inset-0 pointer-events-none">
                  {particlePositions.map((pos, i) => (
                    <motion.div
                      key={i}
                      className="absolute w-1.5 h-1.5 rounded-full"
                      style={{
                        background: pos.isPurple ? 'rgba(114,9,183,0.15)' : 'rgba(76,201,240,0.15)',
                        top: `${pos.top}%`,
                        left: `${pos.left}%`,
                      }}
                      animate={{
                        y: [0, -30, 0],
                        opacity: [0, 0.5, 0],
                      }}
                      transition={{
                        duration: pos.duration,
                        repeat: Infinity,
                        delay: pos.delay,
                      }}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}