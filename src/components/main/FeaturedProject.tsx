// src/components/main/FeaturedProject.tsx

'use client';

import { motion, type Variants } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { Project } from '@/types';
import { FaArrowRight, FaCalendar, FaTag } from 'react-icons/fa';
import { useEffect, useState } from 'react';

interface FeaturedProjectProps {
  project: Project;
}

export default function FeaturedProject({ project }: FeaturedProjectProps) {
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

  // Generate random positions only on client side
  const getRandomPositions = () => {
    const positions = [];
    for (let i = 0; i < 8; i++) {
      positions.push({
        top: 10 + Math.random() * 80,
        left: 10 + Math.random() * 80,
        delay: Math.random() * 4,
        duration: 4 + Math.random() * 3,
        isCyan: i % 2 === 0,
      });
    }
    return positions;
  };

  const [particlePositions, setParticlePositions] = useState<Array<{
    top: number;
    left: number;
    delay: number;
    duration: number;
    isCyan: boolean;
  }>>([]);

  useEffect(() => {
    setParticlePositions(getRandomPositions());
  }, []);

  return (
    <section className="min-h-screen w-full py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden" style={{ backgroundColor: 'var(--color-background-soft)' }}>
      {/* ─── BACKGROUND ORBS ─── */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(76,201,240,0.15) 0%, rgba(67,97,238,0.08) 40%, transparent 70%)'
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
            background: 'radial-gradient(circle, rgba(114,9,183,0.12) 0%, rgba(247,37,133,0.06) 40%, transparent 70%)'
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
            background: 'radial-gradient(circle, rgba(194,248,203,0.08) 0%, rgba(76,201,240,0.05) 40%, transparent 70%)'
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

        {/* Small decorative dots */}
        {isMounted && (
          <>
            <motion.div
              className="absolute top-20 left-20 w-3 h-3 rounded-full"
              style={{ background: 'rgba(76,201,240,0.3)' }}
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
              style={{ background: 'rgba(247,37,133,0.3)' }}
              animate={{
                y: [0, 30, 0],
                opacity: [0.3, 0.7, 0.3],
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
              style={{ background: 'rgba(194,248,203,0.25)' }}
              animate={{
                x: [0, -40, 0],
                opacity: [0.25, 0.6, 0.25],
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
        {/* Header with Explore Link */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-12">
          <div>
            <motion.h2
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="text-2xl md:text-3xl font-bold text-heading"
            >
              Featured Project
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-text-soft text-md mt-1"
            >
              My latest and most impactful work
            </motion.p>
          </div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Link
              href="/projects"
              className="group flex items-center gap-2 text-mint hover:text-cyan transition-colors duration-300 text-sm font-medium px-5 py-2.5 rounded-full bg-white/5 hover:bg-white/10 border border-border hover:border-mint/30"
            >
              Explore All Projects
              <FaArrowRight className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" size={14} />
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
            <div className="absolute -inset-4 bg-gradient-to-r from-cyan/20 via-primary/20 to-mint/20 rounded-3xl blur-2xl opacity-0 group-hover:opacity-60 transition-opacity duration-700" />

            {/* Main Card - Remove padding from card */}
            <div
              className="relative rounded-3xl transition-all duration-700 hover:shadow-[0_30px_80px_rgba(76,201,240,0.08)] hover:scale-[1.01] hover:-translate-y-2 overflow-hidden"
              style={{
                background: 'linear-gradient(135deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.02) 100%)',
                backdropFilter: 'blur(20px)',
                border: '1px solid rgba(255,255,255,0.08)',
                boxShadow: '0 10px 40px rgba(0,0,0,0.3)',
              }}
            >
              {/* Decorative elements inside card */}
              <div className="absolute -top-20 -right-20 w-48 h-48 rounded-full" style={{
                background: 'radial-gradient(circle, rgba(76,201,240,0.08) 0%, transparent 70%)'
              }} />
              <div className="absolute -bottom-20 -left-20 w-40 h-40 rounded-full" style={{
                background: 'radial-gradient(circle, rgba(114,9,183,0.06) 0%, transparent 70%)'
              }} />

              {/* Grid Layout: Image + Content - No padding on image side */}
              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-0">
                {/* Left: Image - No padding, starts from edge */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.2, duration: 0.6 }}
                  className="relative w-full overflow-hidden group/image"
                  style={{ aspectRatio: '16/10' }}
                >
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover bg-background-surface"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  <div className="absolute inset-0 pointer-events-none z-[2] opacity-80">
                    <svg
                      className="w-full h-full"
                      viewBox="0 0 1200 800"
                      preserveAspectRatio="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <g
                        fill="none"
                        stroke="#0A0A1A"
                        strokeWidth="10"
                        strokeLinejoin="round"
                        strokeLinecap="round"
                      >
                        {/* New Top Row */}
                        <polygon points="240,-190 360,-121 360,16 240,85 120,16 120,-121" />
                        <polygon points="480,-190 600,-121 600,16 480,85 360,16 360,-121" />
                        <polygon points="720,-190 840,-121 840,16 720,85 600,16 600,-121" />
                        <polygon points="960,-190 1080,-121 1080,16 960,85 840,16 840,-121" />
                        {/* Row 1 */}
                        <polygon points="120,16 240,85 240,222 120,291 0,222 0,85" />
                        <polygon points="360,16 480,85 480,222 360,291 240,222 240,85" />
                        <polygon points="600,16 720,85 720,222 600,291 480,222 480,85" />
                        <polygon points="840,16 960,85 960,222 840,291 720,222 720,85" />
                        <polygon points="1080,16 1200,85 1200,222 1080,291 960,222 960,85" />

                        {/* Row 2 */}
                        <polygon points="240,222 360,291 360,428 240,497 120,428 120,291" />
                        <polygon points="480,222 600,291 600,428 480,497 360,428 360,291" />
                        <polygon points="720,222 840,291 840,428 720,497 600,428 600,291" />
                        <polygon points="960,222 1080,291 1080,428 960,497 840,428 840,291" />

                        {/* Row 3 */}
                        <polygon points="120,428 240,497 240,634 120,703 0,634 0,497" />
                        <polygon points="360,428 480,497 480,634 360,703 240,634 240,497" />
                        <polygon points="600,428 720,497 720,634 600,703 480,634 480,497" />
                        <polygon points="840,428 960,497 960,634 840,703 720,634 720,497" />
                        <polygon points="1080,428 1200,497 1200,634 1080,703 960,634 960,497" />

                        {/* Row 4 */}
                        <polygon points="240,634 360,703 360,840 240,909 120,840 120,703" />
                        <polygon points="480,634 600,703 600,840 480,909 360,840 360,703" />
                        <polygon points="720,634 840,703 840,840 720,909 600,840 600,703" />
                        <polygon points="960,634 1080,703 1080,840 960,909 840,840 840,703" />

                        {/* Row 5 */}
                        <polygon points="120,840 240,909 240,1046 120,1115 0,1046 0,909" />
                        <polygon points="360,840 480,909 480,1046 360,1115 240,1046 240,909" />
                        <polygon points="600,840 720,909 720,1046 600,1115 480,1046 480,909" />
                        <polygon points="840,840 960,909 960,1046 840,1115 720,1046 720,909" />
                        <polygon points="1080,840 1200,909 1200,1046 1080,1115 960,1046 960,909" />
                      </g>
                    </svg>
                  </div>

                  {/* Category & Year Badges - Top Left */}
                  <div className="absolute top-4 left-4 flex flex-wrap gap-2 z-10">
                    <span className="px-3 py-1.5 text-xs font-medium bg-primary/80 backdrop-blur-sm text-white rounded-full flex items-center gap-1.5">
                      <FaTag size={10} />
                      {project.category}
                    </span>
                    <span className="px-3 py-1.5 text-xs font-medium bg-cyan/80 backdrop-blur-sm text-white rounded-full flex items-center gap-1.5">
                      <FaCalendar size={10} />
                      {project.year}
                    </span>
                  </div>
                </motion.div>

                {/* Right: Content - With padding */}
                <div className="flex flex-col justify-center space-y-5 p-6 md:p-10 lg:p-12">
                  {/* Featured Badge with View Details Link */}
                  <div className="flex items-center justify-between">
                    <span className="px-4 py-1.5 text-xs font-bold bg-gradient-to-r from-cyan to-primary text-white rounded-full uppercase tracking-wider">
                      Featured Project
                    </span>

                    {/* View Project Details - Link Style */}
                    <motion.div
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.5 }}
                    >
                      <Link
                        href={`/projects/${project.slug}`}
                        className="group inline-flex items-center gap-2 text-cyan hover:text-mint transition-all duration-300 text-sm font-medium"
                      >
                        <span className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">View Details</span>
                        <FaArrowRight className="transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" size={12} />
                      </Link>
                    </motion.div>
                  </div>

                  {/* Title */}
                  <h3 className="text-2xl md:text-3xl lg:text-4xl font-bold text-heading leading-tight">
                    {project.title}
                  </h3>

                  {/* Description */}
                  <p className="text-text-soft text-base md:text-lg leading-relaxed">
                    {project.description}
                  </p>

                  {/* Metrics - Without Icons */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-2">
                    {project.metrics.map((metric, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 + index * 0.1 }}
                        className="text-center"
                      >
                        <span className="text-lg md:text-xl font-bold text-heading">{metric.value}</span>
                        <p className="text-xs text-muted mt-0.5">{metric.label}</p>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Floating particles */}
              {isMounted && particlePositions.length > 0 && (
                <div className="absolute inset-0 pointer-events-none">
                  {particlePositions.map((pos, i) => (
                    <motion.div
                      key={i}
                      className="absolute w-1.5 h-1.5 rounded-full"
                      style={{
                        background: pos.isCyan ? 'rgba(76,201,240,0.15)' : 'rgba(194,248,203,0.12)',
                        top: `${pos.top}%`,
                        left: `${pos.left}%`,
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
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}