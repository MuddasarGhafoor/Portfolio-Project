// src/components/main/ProjectDetail.tsx

'use client';

import { motion, type Variants } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { Project } from '@/types';
import {
  FaArrowLeft,
  FaGithub,
  FaExternalLinkAlt,
  FaCalendar,
  FaTag,
  FaPlay,
  FaChartBar,
  FaCode,
  FaLightbulb,
  FaExclamationTriangle,
  FaCheckCircle
} from 'react-icons/fa';
import { useEffect, useState } from 'react';

interface ProjectDetailProps {
  project: Project;
}

export default function ProjectDetail({ project }: ProjectDetailProps) {
  const [isMounted, setIsMounted] = useState(false);
  const [activeImageIndex, setActiveImageIndex] = useState(0);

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
        {/* Back Button */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <Link
            href="/projects"
            className="group inline-flex items-center gap-2 text-muted hover:text-cyan transition-colors duration-300 text-sm font-medium"
          >
            <FaArrowLeft className="group-hover:-translate-x-1 transition-transform duration-300" size={14} />
            Back to Projects
          </Link>
        </motion.div>

        <motion.div
          initial="hidden"
          animate="visible"
          variants={containerVariants}
        >
          {/* ─── HEADER ─── */}
          <motion.div variants={itemVariants} className="mb-8">
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <span className="px-3 py-1.5 text-xs font-medium bg-primary/80 backdrop-blur-sm text-white rounded-full flex items-center gap-1.5">
                <FaTag size={10} />
                {project.category}
              </span>
              <span className="px-3 py-1.5 text-xs font-medium bg-cyan/80 backdrop-blur-sm text-white rounded-full flex items-center gap-1.5">
                <FaCalendar size={10} />
                {project.year}
              </span>
              {project.githubUrl && (
                <motion.a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-3 py-1.5 text-xs font-medium bg-white/5 border border-border text-muted hover:text-mint rounded-full flex items-center gap-1.5 transition-all duration-300"
                >
                  <FaGithub size={12} />
                  GitHub
                </motion.a>
              )}
              {project.demoUrl && (
                <motion.a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-3 py-1.5 text-xs font-medium bg-gradient-to-r from-cyan to-primary text-white rounded-full flex items-center gap-1.5 shadow-lg shadow-cyan/20"
                >
                  <FaExternalLinkAlt size={10} />
                  Live Demo
                </motion.a>
              )}
            </div>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-heading leading-tight">
              {project.title}
            </h1>
            <p className="text-text-soft text-lg md:text-xl mt-2 max-w-3xl">
              {project.description}
            </p>
          </motion.div>

          {/* ─── MAIN IMAGE ─── */}
          <motion.div variants={itemVariants} className="relative w-full rounded-2xl overflow-hidden mb-8" style={{ aspectRatio: '16/9' }}>
            <Image
              src={project.image}
              alt={project.title}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 80vw"
              priority
            />
          </motion.div>

          {/* ─── METRICS ROW ─── */}
          <motion.div variants={itemVariants} className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
            {project.metrics.map((metric, index) => (
              <div
                key={index}
                className="text-center p-4 rounded-xl"
                style={{
                  background: 'linear-gradient(135deg, rgba(255,255,255,0.03) 0%, rgba(255,255,255,0.01) 100%)',
                  backdropFilter: 'blur(8px)',
                  border: '1px solid rgba(255,255,255,0.04)',
                }}
              >
                <span className="text-xl md:text-2xl font-bold text-heading bg-gradient-to-r from-cyan to-primary bg-clip-text text-transparent">
                  {metric.value}
                </span>
                <p className="text-xs text-muted mt-1">{metric.label}</p>
              </div>
            ))}
          </motion.div>

          {/* ─── FULL DESCRIPTION ─── */}
          <motion.div variants={itemVariants} className="mb-8">
            <h2 className="text-xl md:text-2xl font-bold text-heading mb-3 flex items-center gap-2">
              <FaLightbulb className="text-cyan" size={20} />
              Overview
            </h2>
            <p className="text-text-soft text-base md:text-lg leading-relaxed">
              {project.fullDescription}
            </p>
          </motion.div>

          {/* ─── PROBLEM & SOLUTION ─── */}
          <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div
              className="p-6 rounded-xl"
              style={{
                background: 'linear-gradient(135deg, rgba(247,37,133,0.06) 0%, rgba(114,9,183,0.04) 100%)',
                backdropFilter: 'blur(12px)',
                border: '1px solid rgba(247,37,133,0.12)',
              }}
            >
              <h3 className="text-lg font-bold text-heading mb-3 flex items-center gap-2">
                <FaExclamationTriangle className="text-accent" size={18} />
                Problem
              </h3>
              <p className="text-text-soft text-sm md:text-base leading-relaxed">
                {project.problem}
              </p>
            </div>

            <div
              className="p-6 rounded-xl"
              style={{
                background: 'linear-gradient(135deg, rgba(76,201,240,0.06) 0%, rgba(194,248,203,0.04) 100%)',
                backdropFilter: 'blur(12px)',
                border: '1px solid rgba(76,201,240,0.12)',
              }}
            >
              <h3 className="text-lg font-bold text-heading mb-3 flex items-center gap-2">
                <FaCheckCircle className="text-mint" size={18} />
                Solution
              </h3>
              <p className="text-text-soft text-sm md:text-base leading-relaxed">
                {project.solution}
              </p>
            </div>
          </motion.div>

          {/* ─── TECH STACK ─── */}
          <motion.div variants={itemVariants} className="mb-8">
            <h2 className="text-xl md:text-2xl font-bold text-heading mb-3 flex items-center gap-2">
              <FaCode className="text-mint" size={20} />
              Tech Stack
            </h2>
            <div className="flex flex-wrap gap-2.5">
              {project.techStack.map((tech, index) => (
                <motion.span
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.05 }}
                  className="px-4 py-2 text-sm font-medium bg-white/5 border border-border rounded-full text-text-soft hover:border-cyan/30 hover:text-cyan transition-all duration-300"
                >
                  {tech}
                </motion.span>
              ))}
            </div>
          </motion.div>

          {/* ─── IMAGES GALLERY ─── */}
          {project.images && project.images.length > 0 && (
            <motion.div variants={itemVariants} className="mb-8">
              <h2 className="text-xl md:text-2xl font-bold text-heading mb-3">
                Gallery
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {project.images.map((img, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ scale: 1.05, zIndex: 10 }}
                    className={`relative rounded-xl overflow-hidden cursor-pointer ${index === activeImageIndex ? 'ring-2 ring-cyan' : ''}`}
                    style={{ aspectRatio: '16/10' }}
                    onClick={() => setActiveImageIndex(index)}
                  >
                    <Image
                      src={img}
                      alt={`${project.title} - Image ${index + 1}`}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 50vw, 30vw"
                    />
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {/* ─── VIDEO ─── */}
          {project.video && (
            <motion.div variants={itemVariants} className="mb-8">
              <h2 className="text-xl md:text-2xl font-bold text-heading mb-3 flex items-center gap-2">
                <FaPlay className="text-cyan" size={18} />
                Project Demo
              </h2>
              <div className="relative w-full rounded-xl overflow-hidden" style={{ aspectRatio: '16/9' }}>
                <iframe
                  src={project.video}
                  title={`${project.title} - Demo Video`}
                  className="absolute inset-0 w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            </motion.div>
          )}

          {/* ─── BOTTOM NAVIGATION ─── */}
          <motion.div variants={itemVariants} className="pt-4 border-t border-border flex flex-wrap justify-between items-center gap-4">
            <Link
              href="/projects"
              className="group inline-flex items-center gap-2 text-muted hover:text-cyan transition-colors duration-300 text-sm font-medium"
            >
              <FaArrowLeft className="group-hover:-translate-x-1 transition-transform duration-300" size={14} />
              Back to Projects
            </Link>
            <div className="flex gap-3">
              {project.githubUrl && (
                <motion.a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-5 py-2.5 rounded-xl bg-white/5 border border-border text-muted hover:text-mint hover:border-mint/30 transition-all duration-300 flex items-center gap-2 text-sm font-medium"
                >
                  <FaGithub size={16} />
                  Source Code
                </motion.a>
              )}
              {project.demoUrl && (
                <motion.a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan to-primary text-white flex items-center gap-2 text-sm font-medium shadow-lg shadow-cyan/20 hover:shadow-cyan/40 transition-all duration-300"
                >
                  <FaExternalLinkAlt size={14} />
                  Live Demo
                </motion.a>
              )}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}