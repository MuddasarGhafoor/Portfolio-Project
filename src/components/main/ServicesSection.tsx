// src/components/main/ServicesSection.tsx

'use client';

import { motion, type Variants } from 'framer-motion';
import { Service } from '@/types';
import { useEffect, useState } from 'react';

interface ServicesSectionProps {
  services: Service[];
}

export default function ServicesSection({ services }: ServicesSectionProps) {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!services.length) return null;

  const [featured, ...rest] = services;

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

  const featuredVariants: Variants = {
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

  const cardVariants: Variants = {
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

  // ─── RANDOM POSITIONS FOR PARTICLES ───
  const getRandomPositions = () => {
    const positions = [];
    for (let i = 0; i < 10; i++) {
      positions.push({
        top: 10 + Math.random() * 80,
        left: 10 + Math.random() * 80,
        delay: Math.random() * 5,
        duration: 5 + Math.random() * 4,
        size: 1 + Math.random() * 2,
      });
    }
    return positions;
  };

  const [particlePositions, setParticlePositions] = useState<Array<{
    top: number;
    left: number;
    delay: number;
    duration: number;
    size: number;
  }>>([]);

  useEffect(() => {
    setParticlePositions(getRandomPositions());
  }, []);

  return (
    <section className="min-h-screen w-full py-24 px-4 sm:px-6 lg:px-8 bg-background-soft relative overflow-hidden">
      {/* ─── BACKGROUND DESIGN ─── */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Gradient Orbs */}
        <motion.div
          className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(114,9,183,0.2) 0%, rgba(67,97,238,0.1) 40%, transparent 70%)'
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
            background: 'radial-gradient(circle, rgba(247,37,133,0.12) 0%, rgba(76,201,240,0.08) 40%, transparent 70%)'
          }}
          animate={{
            scale: [1, 1.15, 1],
            x: [0, -30, 0],
          }}
          transition={{
            duration: 9,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1
          }}
        />

        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(76,201,240,0.08) 0%, rgba(114,9,183,0.05) 40%, transparent 70%)'
          }}
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.5, 0.8, 0.5],
          }}
          transition={{
            duration: 7,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2
          }}
        />

        {/* Subtle Grid Pattern */}
        <div className="absolute inset-0" style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.01) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.01) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px'
        }} />

        {/* Decorative dots */}
        {isMounted && (
          <>
            <motion.div
              className="absolute top-20 left-20 w-3 h-3 rounded-full"
              style={{ background: 'rgba(114,9,183,0.3)' }}
              animate={{
                y: [0, -40, 0],
                opacity: [0.3, 0.7, 0.3],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
            <motion.div
              className="absolute bottom-20 right-20 w-2 h-2 rounded-full"
              style={{ background: 'rgba(247,37,133,0.3)' }}
              animate={{
                y: [0, 40, 0],
                opacity: [0.3, 0.7, 0.3],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 1
              }}
            />
            <motion.div
              className="absolute top-1/3 right-32 w-4 h-4 rounded-full"
              style={{ background: 'rgba(76,201,240,0.25)' }}
              animate={{
                x: [0, -50, 0],
                opacity: [0.25, 0.6, 0.25],
              }}
              transition={{
                duration: 6,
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
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-heading mb-3">
            My <span className="bg-gradient-to-r from-primary via-cyan to-accent bg-clip-text text-transparent">Services</span>
          </h2>
          <p className="text-muted text-base md:text-lg max-w-2xl mx-auto">
            Comprehensive solutions tailored to your needs
          </p>
        </motion.div>

        <motion.div
          initial="hidden"
          animate="visible"
          variants={containerVariants}
          className="space-y-8"
        >
          {/* ─── FEATURED SERVICE ─── */}
          <motion.div variants={featuredVariants}>
            <div className="relative group">
              {/* Glow effect - changed hover gradient */}
              <div className="absolute -inset-6 bg-gradient-to-r from-cyan/30 via-primary/20 to-accent/30 rounded-2xl blur-2xl opacity-0 group-hover:opacity-50 transition-opacity duration-700" />

              {/* Featured Card - Same style as others but highlighted */}
              <div
                className="relative rounded-2xl p-8 md:p-10 transition-all duration-500 hover:scale-[1.02] hover:-translate-y-2 overflow-visible border-2 border-primary/30" style={{
                  background: 'linear-gradient(135deg, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0.03) 100%)',
                  backdropFilter: 'blur(20px)',
                  boxShadow: '0 20px 60px rgba(114,9,183,0.15)',
                }}
              >
                {/* Decorative shapes inside */}
                <div className="absolute -top-32 -right-32 w-64 h-64 rounded-full" style={{
                  background: 'radial-gradient(circle, rgba(114,9,183,0.15) 0%, transparent 70%)'
                }} />
                <div className="absolute -bottom-32 -left-32 w-48 h-48 rounded-full" style={{
                  background: 'radial-gradient(circle, rgba(76,201,240,0.1) 0%, transparent 70%)'
                }} />

                {/* Number Badge */}
                <div className="absolute -top-4 -left-4 z-20">
                  <div className="w-18 h-18 md:w-22 md:h-22 rounded-full bg-gradient-to-r from-primary to-accent flex items-center justify-center shadow-xl shadow-primary/30">
                    <span className="text-white font-bold text-3xl md:text-4xl">
                      #{featured.id}
                    </span>
                  </div>
                </div>

                <div className="relative z-10 pl-14">
                  {/* Badge */}
                  <div className="flex items-center gap-3 mb-4">
                    <span className="px-4 py-1.5 text-xs font-bold bg-gradient-to-r from-primary to-accent text-white rounded-full uppercase tracking-wider">
                      Featured
                    </span>
                    <span className="text-sm text-text-soft font-mono">Premium Service</span>
                  </div>

                  {/* Title */}
                  <h3 className="text-2xl md:text-3xl lg:text-4xl font-bold text-heading mb-3 transition-colors duration-300">
                    {featured.title}
                  </h3>

                  {/* Description */}
                  <p className="text-text-soft text-base md:text-lg max-w-3xl leading-relaxed mb-6">
                    {featured.description}
                  </p>

                  {/* Tech Stack - All tags */}
                  <div className="flex flex-wrap gap-2.5">
                    {featured.techStack.map((tech, index) => (
                      <motion.span
                        key={index}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: index * 0.05 }}
                        className="px-4 py-1.5 text-sm font-medium bg-white/5 border border-white/10 rounded-full text-text-soft hover:bg-white/10 hover:border-primary/30 transition-all duration-300"
                      >
                        {tech}
                      </motion.span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* ─── OTHER SERVICES ─── */}
          <div className="space-y-6 w-full md:max-w-[90%] m-auto">
            {rest.map((service, index) => {
              const isEven = index % 2 === 0;

              return (
                <motion.div
                  key={service.id}
                  variants={cardVariants}
                  className={`relative group w-full md:w-auto ${isEven ? 'md:ml-0 md:mr-auto md:max-w-[85%]' : 'md:ml-auto md:mr-0 md:max-w-[85%]'
                    }`}
                >
                  {/* Large Number in Empty Space */}
                  {isEven ? (
                    // Even cards (left aligned) - number on the right side
                    <div className="absolute -right-22 top-1/2 -translate-y-1/2 hidden md:block">
                      <span className="text-6xl font-bold text-mint select-none">
                        {String(service.id).padStart(2, '0')}
                      </span>
                    </div>
                  ) : (
                    // Odd cards (right aligned) - number on the left side
                    <div className="absolute -left-22 top-1/2 -translate-y-1/2 hidden md:block">
                      <span className="text-6xl font-bold text-mint select-none">
                        {String(service.id).padStart(2, '0')}
                      </span>
                    </div>
                  )}

                  <div
                    className="relative rounded-2xl p-6 md:p-8 transition-all duration-500 hover:scale-[1.02] hover:-translate-y-1 overflow-hidden w-full"
                    style={{
                      background: 'linear-gradient(135deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.02) 100%)',
                      backdropFilter: 'blur(16px)',
                      border: '1px solid rgba(255,255,255,0.06)',
                      boxShadow: '0 8px 32px rgba(0,0,0,0.2)',
                    }}
                  >
                    {/* Hover glow */}
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-accent/5 to-cyan/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                    {/* Diagonal decorative line */}
                    <div className="absolute top-0 right-0 w-32 h-32 overflow-hidden opacity-10">
                      <div className="absolute top-0 right-0 w-64 h-0.5 bg-gradient-to-l from-primary to-transparent rotate-45 transform origin-top-right" />
                    </div>

                    {/* Small Number Badge (mobile/alternative) */}
                    <div className="absolute top-4 right-4 md:hidden">
                      <span className="text-xs font-bold text-white/20">#{service.id}</span>
                    </div>

                    <div className="relative z-10">
                      {/* Title */}
                      <h4 className={`text-xl md:text-2xl font-bold text-heading mb-2 group-hover:text-mint transition-colors duration-300 ${isEven ? 'text-left' : 'text-left md:text-right'}`}>
                        {service.title}
                      </h4>

                      {/* Description */}
                      <p className={`text-muted text-sm leading-relaxed mb-4 ${isEven ? 'text-left' : 'text-left md:text-right'}`}>
                        {service.description}
                      </p>

                      {/* Tech Stack - All tags */}
                      <div className={`flex flex-wrap gap-2 ${isEven ? 'justify-start' : 'justify-start md:justify-end'}`}>
                        {service.techStack.map((tech, idx) => (
                          <span
                            key={idx}
                            className="px-3 py-1 text-xs font-medium bg-white/5 border border-white/5 rounded-full text-text-soft/70 hover:bg-white/10 hover:border-primary/20 transition-all duration-300"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>

      {/* Floating particles */}
      {isMounted && particlePositions.length > 0 && (
        <div className="absolute inset-0 pointer-events-none">
          {particlePositions.map((pos, i) => (
            <motion.div
              key={i}
              className="absolute rounded-full"
              style={{
                background: i % 3 === 0 ? 'rgba(114,9,183,0.15)' :
                  i % 3 === 1 ? 'rgba(76,201,240,0.15)' :
                    'rgba(247,37,133,0.1)',
                top: `${pos.top}%`,
                left: `${pos.left}%`,
                width: `${pos.size}px`,
                height: `${pos.size}px`,
              }}
              animate={{
                y: [0, -40, 0],
                opacity: [0, 0.4, 0],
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
    </section>
  );
}