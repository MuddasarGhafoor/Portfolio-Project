// src/components/main/ProjectsSection.tsx

'use client';

import { motion, type Variants, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { Project } from '@/types';
import { FaArrowRight, FaCalendar, FaTag } from 'react-icons/fa';
import { useEffect, useState, useMemo } from 'react';

interface ProjectsPageProps {
  projects: Project[];
}

export default function ProjectsSection({ projects }: ProjectsPageProps) {
  const [isMounted, setIsMounted] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [hoveredProject, setHoveredProject] = useState<number | null>(null);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Get featured project (order: 1)
  const featuredProject = projects.find(p => p.order === 1) || projects[0];
  
  // Get remaining projects (excluding featured)
  const remainingProjects = projects.filter(p => p.id !== featuredProject.id);

  // Get unique categories
  const categories = useMemo(() => {
    const cats = ['All', ...new Set(projects.map(p => p.category))];
    return cats;
  }, [projects]);

  // Filter projects by category
  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'All') {
      return remainingProjects;
    }
    return remainingProjects.filter(p => p.category === selectedCategory);
  }, [selectedCategory, remainingProjects]);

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

  return (
    <section className="min-h-screen w-full py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden" style={{ backgroundColor: 'var(--color-background-soft)' }}>
      {/* ─── BACKGROUND EFFECTS ─── */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(76,201,240,0.12) 0%, rgba(67,97,238,0.06) 40%, transparent 70%)'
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
            background: 'radial-gradient(circle, rgba(114,9,183,0.08) 0%, rgba(247,37,133,0.04) 40%, transparent 70%)'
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
            background: 'radial-gradient(circle, rgba(194,248,203,0.06) 0%, rgba(76,201,240,0.03) 40%, transparent 70%)'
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
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
            My <span className="bg-gradient-to-r from-cyan via-primary to-mint bg-clip-text text-transparent">Projects</span>
          </h1>
          <p className="text-text-soft text-base md:text-lg max-w-2xl mx-auto">
            A showcase of my work in AI/ML, web development, and cloud solutions
          </p>
        </motion.div>

{/* ─── FEATURED PROJECT ─── */}
<motion.div
  initial="hidden"
  animate="visible"
  variants={featuredVariants}
  className="mb-16"
>
  <div className="relative group">
    {/* Card - Flowing wave shape with multiple layers */}
    <div 
      className="relative transition-all duration-700 hover:shadow-[0_30px_80px_rgba(76,201,240,0.08)] overflow-visible"
      style={{
        background: 'transparent',
        padding: '8px',
      }}
    >
      {/* Layer 1 - Bottom wave (dark) */}
      <div 
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(135deg, rgba(76,201,240,0.05) 0%, rgba(114,9,183,0.05) 100%)',
          borderRadius: '60% 40% 50% 50% / 40% 60% 40% 60%',
          transform: 'rotate(-2deg) scale(1.02)',
          backdropFilter: 'blur(10px)',
          border: '1px solid rgba(255,255,255,0.04)',
        }}
      />
      
      {/* Layer 2 - Middle wave (lighter) */}
      <div 
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(135deg, rgba(255,255,255,0.03) 0%, rgba(76,201,240,0.03) 100%)',
          borderRadius: '40% 60% 40% 60% / 50% 40% 60% 50%',
          transform: 'rotate(1deg) scale(0.98)',
          backdropFilter: 'blur(15px)',
          border: '1px solid rgba(255,255,255,0.03)',
        }}
      />

      {/* Layer 3 - Main content wave */}
      <div 
        className="relative rounded-[40%_60%_40%_60%/50%_40%_60%_50%] p-8 md:p-12 transition-all duration-700"
        style={{
          background: 'linear-gradient(135deg, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0.02) 100%)',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(255,255,255,0.08)',
          boxShadow: '0 10px 40px rgba(0,0,0,0.3)',
          transform: 'rotate(-0.5deg)',
        }}
      >
        {/* Decorative wave patterns */}
        <div className="absolute inset-0 overflow-hidden rounded-[40%_60%_40%_60%/50%_40%_60%_50%]">
          <svg className="absolute -top-10 -right-10 w-48 h-48 opacity-10" viewBox="0 0 200 200">
            <path d="M 0 100 Q 50 50, 100 100 T 200 100" stroke="#4CC9F0" strokeWidth="2" fill="none" />
            <path d="M 0 120 Q 50 70, 100 120 T 200 120" stroke="#7209B7" strokeWidth="2" fill="none" />
            <path d="M 0 80 Q 50 130, 100 80 T 200 80" stroke="#C2F8CB" strokeWidth="2" fill="none" />
          </svg>
          <svg className="absolute -bottom-10 -left-10 w-40 h-40 opacity-10" viewBox="0 0 200 200">
            <path d="M 0 100 Q 50 50, 100 100 T 200 100" stroke="#F72585" strokeWidth="2" fill="none" />
            <path d="M 0 130 Q 50 80, 100 130 T 200 130" stroke="#4CC9F0" strokeWidth="2" fill="none" />
          </svg>
        </div>

        {/* Floating animated orbs */}
        <motion.div 
          className="absolute -top-8 -left-8 w-12 h-12 rounded-full bg-cyan/10 blur-xl"
          animate={{
            y: [0, -10, 0],
            x: [0, 5, 0],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div 
          className="absolute -bottom-8 -right-8 w-16 h-16 rounded-full bg-primary/10 blur-xl"
          animate={{
            y: [0, 10, 0],
            x: [0, -5, 0],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1
          }}
        />
        <motion.div 
          className="absolute top-1/4 -right-6 w-8 h-8 rounded-full bg-mint/10 blur-xl"
          animate={{
            y: [0, -8, 0],
            x: [0, 8, 0],
          }}
          transition={{
            duration: 3.5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2
          }}
        />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Image Section */}
          <div className="space-y-3">
            {/* Badges - Above image, right side */}
            <div className="flex flex-wrap gap-2 justify-end">
              <span className="px-3 py-1.5 text-xs font-medium bg-primary/90 backdrop-blur-sm text-white rounded-full flex items-center gap-1.5 shadow-lg shadow-primary/30">
                <FaTag size={10} />
                {featuredProject.category}
              </span>
              <span className="px-3 py-1.5 text-xs font-medium bg-cyan/90 backdrop-blur-sm text-white rounded-full flex items-center gap-1.5 shadow-lg shadow-cyan/30">
                <FaCalendar size={10} />
                {featuredProject.year}
              </span>
            </div>

            {/* Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="relative w-full overflow-hidden"
              style={{ 
                aspectRatio: '16/10',
                borderRadius: '50% 50% 50% 50% / 40% 40% 60% 60%',
                transform: 'rotate(1deg)',
              }}
            >
              <Image
                src={featuredProject.image}
                alt={featuredProject.title}
                fill
                className="object-cover bg-background-surface"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </motion.div>
          </div>

          {/* Content */}
          <div className="flex flex-col justify-center space-y-5">
            <div className="flex items-center justify-between">
              <span className="px-4 py-1.5 text-xs font-bold bg-gradient-to-r from-cyan to-primary text-white rounded-full uppercase tracking-wider shadow-lg shadow-cyan/20">
                Featured Project
              </span>
            </div>

            <h3 className="text-2xl md:text-3xl lg:text-4xl font-bold text-heading leading-tight">
              {featuredProject.title}
            </h3>

            <p className="text-text-soft text-base md:text-lg leading-relaxed">
              {featuredProject.description}
            </p>

            {/* View Details Link */}
            <motion.div
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
            >
              <Link
                href={`/projects/${featuredProject.slug}`}
                className="group inline-flex items-center gap-2 text-cyan hover:text-mint transition-all duration-300 text-sm font-medium"
              >
                <span className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">View Details</span>
                <FaArrowRight className="transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" size={12} />
              </Link>
            </motion.div>
          </div>
        </div>
      </div>
    </div>

    {/* Metrics Section - Below the wave shape with gap */}
    <div 
      className="relative -mt-8 p-6 md:p-8 rounded-2xl transition-all duration-300"
      style={{
        background: 'linear-gradient(135deg, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0.01) 100%)',
        backdropFilter: 'blur(16px)',
        border: '1px solid rgba(255,255,255,0.06)',
        boxShadow: '0 8px 32px rgba(0,0,0,0.2)',
      }}
    >
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {featuredProject.metrics.map((metric, index) => (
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
</motion.div>

        {/* ─── CATEGORY FILTERS ─── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="flex flex-wrap justify-center gap-2 md:gap-3 mb-12"
        >
          {categories.map((category) => (
            <motion.button
              key={category}
              onClick={() => setSelectedCategory(category)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-5 py-2.5 text-sm font-medium rounded-full transition-all duration-300 ${
                selectedCategory === category
                  ? 'bg-gradient-to-r from-cyan to-primary text-white shadow-lg shadow-cyan/20'
                  : 'bg-white/5 border border-border text-text-soft hover:border-cyan/30 hover:text-cyan'
              }`}
            >
              {category}
            </motion.button>
          ))}
        </motion.div>

        {/* ─── PROJECTS GRID - 2 COLUMNS ─── */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedCategory}
            initial="hidden"
            animate="visible"
            exit="hidden"
            variants={containerVariants}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                variants={itemVariants}
                onMouseEnter={() => setHoveredProject(project.id)}
                onMouseLeave={() => setHoveredProject(null)}
                className="relative group"
              >
                {/* Project Card */}
                <div
                  className="relative rounded-2xl overflow-hidden transition-all duration-500 hover:scale-[1.02] hover:-translate-y-2 h-full flex flex-col"
                  style={{
                    background: 'linear-gradient(135deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.02) 100%)',
                    backdropFilter: 'blur(16px)',
                    border: '1px solid rgba(255,255,255,0.06)',
                    boxShadow: '0 8px 32px rgba(0,0,0,0.2)',
                  }}
                >
                  {/* Image Container with Sliding Overlays */}
                  <div className="relative w-full overflow-hidden" style={{ aspectRatio: '16/9' }}>
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                    
                    {/* Left Sliding Overlay - Slides from left */}
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-background-soft/80 to-transparent"
                      initial={{ x: '-100%' }}
                      animate={{ x: hoveredProject === project.id ? '0%' : '-100%' }}
                      transition={{ duration: 0.4, ease: "easeInOut" }}
                    />
                    
                    {/* Right Sliding Overlay - Slides from right */}
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-l from-background-soft/80 to-transparent"
                      initial={{ x: '100%' }}
                      animate={{ x: hoveredProject === project.id ? '0%' : '100%' }}
                      transition={{ duration: 0.4, ease: "easeInOut" }}
                    />

                    {/* Center View Button - Appears on hover */}
                    <motion.div
                      className="absolute inset-0 flex items-center justify-center"
                      initial={{ opacity: 0, scale: 0.5 }}
                      animate={{ 
                        opacity: hoveredProject === project.id ? 1 : 0,
                        scale: hoveredProject === project.id ? 1 : 0.5
                      }}
                      transition={{ 
                        duration: 0.3, 
                        delay: 0.2,
                        ease: "easeOut"
                      }}
                    >
                      <Link
                        href={`/projects/${project.slug}`}
                        className="w-16 h-16 rounded-full bg-gradient-to-r from-cyan to-primary flex items-center justify-center text-white shadow-2xl shadow-cyan/30 hover:scale-110 transition-transform duration-300"
                      >
                        <FaArrowRight size={20} />
                      </Link>
                    </motion.div>

                    {/* Category Badge - Always visible */}
                    <div className="absolute top-3 left-3 z-10">
                      <span className="px-2.5 py-1 text-[10px] font-medium bg-primary/90 backdrop-blur-sm text-white rounded-full flex items-center gap-1 shadow-lg shadow-primary/30">
                        <FaTag size={8} />
                        {project.category}
                      </span>
                    </div>

                    {/* Year Badge - Always visible */}
                    <div className="absolute top-3 right-3 z-10">
                      <span className="px-2.5 py-1 text-[10px] font-medium bg-cyan/90 backdrop-blur-sm text-white rounded-full flex items-center gap-1 shadow-lg shadow-cyan/30">
                        <FaCalendar size={8} />
                        {project.year}
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1 p-5 flex flex-col">
                    <h3 className="text-lg font-bold text-heading mb-2 line-clamp-2 group-hover:text-cyan transition-colors duration-300">
                      {project.title}
                    </h3>
                    <p className="text-text-soft text-sm leading-relaxed line-clamp-2 flex-1">
                      {project.description}
                    </p>

                    {/* All Metrics - Now all visible */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-4 pt-4 border-t border-border">
                      {project.metrics.map((metric, index) => (
                        <div key={index} className="text-center bg-white/5 rounded-lg p-1.5">
                          <span className="text-sm font-bold text-heading">{metric.value}</span>
                          <p className="text-[9px] text-muted truncate">{metric.label}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Empty State */}
        {filteredProjects.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16"
          >
            <p className="text-text-soft text-lg">No projects found in this category.</p>
          </motion.div>
        )}
      </div>
    </section>
  );
}