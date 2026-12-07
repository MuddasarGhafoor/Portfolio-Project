// src/components/main/Hero.tsx

'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ReactTyped } from 'react-typed';
import { motion, type Variants } from 'framer-motion';
import data from '@/lib/data.json';

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [mousePos, setMousePos] = useState({ x: -1000, y: -1000 });
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
  const animationFrameRef = useRef<number>(0);

  // Dot background settings
  const gap = 15;
  const dotSize = 1.5;
  const hoverRadius = 100;
  const dotColor = '#C2F8CB';

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const parent = canvas.parentElement;
    if (!parent) return;

    const updateDimensions = () => {
      const rect = parent.getBoundingClientRect();
      canvas.width = rect.width;
      canvas.height = rect.height;
      setDimensions({ width: rect.width, height: rect.height });
    };

    updateDimensions();

    const resizeObserver = new ResizeObserver(() => {
      updateDimensions();
    });

    resizeObserver.observe(parent);

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      setMousePos({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      });
    };

    const handleMouseLeave = () => {
      setMousePos({ x: -1000, y: -1000 });
    };

    parent.addEventListener('mousemove', handleMouseMove);
    parent.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      resizeObserver.disconnect();
      parent.removeEventListener('mousemove', handleMouseMove);
      parent.removeEventListener('mouseleave', handleMouseLeave);
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const cols = Math.floor(canvas.width / gap);
      const rows = Math.floor(canvas.height / gap);

      for (let i = 0; i < cols; i++) {
        for (let j = 0; j < rows; j++) {
          const x = i * gap + gap / 2;
          const y = j * gap + gap / 2;

          const dx = x - mousePos.x;
          const dy = y - mousePos.y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          let finalX = x;
          let finalY = y;
          let size = dotSize;
          let opacity = 0.15;

          if (distance < hoverRadius && mousePos.x !== -1000) {
            const strength = 1 - distance / hoverRadius;
            const pushAmount = strength * 5;

            if (distance > 0) {
              const angle = Math.atan2(dy, dx);
              finalX = x + Math.cos(angle) * pushAmount;
              finalY = y + Math.sin(angle) * pushAmount;
            }

            size = dotSize + strength * 3;
            opacity = 0.15 + strength * 0.5;

            if (strength > 0.3) {
              ctx.shadowColor = 'rgba(76, 201, 240, 0.2)';
              ctx.shadowBlur = 8;
            }
          } else {
            ctx.shadowBlur = 0;
          }

          ctx.beginPath();
          ctx.arc(finalX, finalY, size, 0, Math.PI * 2);
          ctx.fillStyle = dotColor;
          ctx.globalAlpha = opacity;
          ctx.fill();
          ctx.globalAlpha = 1;
          ctx.shadowBlur = 0;
        }
      }

      animationFrameRef.current = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [mousePos, dimensions]);

  const { hero } = data;
  const socialLinks = data.socialLinks || [];

  const containerVariants: Variants = {
    hidden: {
      opacity: 0,
    },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: {
      opacity: 0,
      y: 30,
    },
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

  const imageVariants: Variants = {
    hidden: {
      opacity: 0,
      scale: 0.9,
    },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        type: 'spring',
        stiffness: 80,
        damping: 15,
        delay: 0.3,
      },
    },
  };

  const socialVariants: Variants = {
    hidden: {
      opacity: 0,
      y: 20,
    },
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
    <section
      className="min-h-screen flex items-center justify-center relative overflow-hidden px-4 sm:px-6 lg:px-8"
      style={{ backgroundColor: 'var(--color-background-elevated)' }}
    >
      {/* Dot Background Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none"
        style={{ display: 'block' }}
      />

      {/* Content */}
      <motion.div
        className="relative z-10 w-full max-w-7xl mx-auto"
        initial="hidden"
        animate="visible"
        variants={containerVariants}
      >
        <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-12 py-12 lg:py-0 mt-16 lg:mt-20">
          {/* Left Section - 50% */}
          <div className="w-full lg:w-1/2 space-y-4 text-center lg:text-left">
            {/* Name */}
            <motion.h1
              variants={itemVariants}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-gradient-purple"
            >
              {hero.name}
            </motion.h1>

            {/* Role with Typing Effect */}
            <motion.div variants={itemVariants} className="text-xl sm:text-2xl md:text-4xl lg:text-5xl">
              <span className="text-mint font-semibold">
                <ReactTyped
                  strings={hero.roles}
                  typeSpeed={60}
                  backSpeed={40}
                  loop
                  smartBackspace
                />
              </span>
            </motion.div>

            {/* Introduction Line */}
            <motion.p
              variants={itemVariants}
              className="text-text-soft text-sm sm:text-base md:text-lg max-w-lg mx-auto lg:mx-0 leading-relaxed"
            >
              {hero.intro}
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-4 items-center justify-start pt-4"
            >
              {/* Primary CTA - Projects */}
              <Link
                href={hero.primaryCta.link}
                className="relative px-8 py-3 text-white font-bold text-center overflow-hidden group inline-flex items-center justify-center"
                style={{
                  background: 'transparent',
                  minHeight: '62px',
                }}
              >
                <motion.svg
                  className="absolute inset-0 w-full h-full animate-float-slow"
                  viewBox="0 0 200 60"
                  preserveAspectRatio="none"
                >
                  <defs>
                    <linearGradient id="btnGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" style={{ stopColor: '#7209B7' }} />
                      <stop offset="40%" style={{ stopColor: '#4361EE' }} />
                      <stop offset="70%" style={{ stopColor: '#4CC9F0' }} />
                      <stop offset="100%" style={{ stopColor: '#04052E' }} />
                    </linearGradient>
                  </defs>
                  <path
                    d="M 10 10 
                       C 40 0, 80 0, 120 5 
                       C 160 10, 190 15, 195 25 
                       C 200 35, 195 45, 180 50 
                       C 160 55, 120 58, 80 55 
                       C 40 52, 10 48, 5 40 
                       C 0 32, 2 20, 10 10 Z"
                    fill="url(#btnGrad)"
                  />
                  <path
                    d="M 15 15 
                       C 45 5, 85 5, 125 10 
                       C 165 15, 195 20, 198 30 
                       C 195 40, 185 48, 160 52 
                       C 130 56, 90 58, 50 52 
                       C 20 48, 5 42, 3 35 
                       C 1 28, 5 20, 15 15 Z"
                    fill="none"
                    stroke="#F72585"
                    strokeWidth="1.5"
                    opacity="0.4"
                  />
                </motion.svg>

                <motion.div
                  className="absolute inset-0 rounded-full bg-gradient-neon opacity-0 group-hover:opacity-20 blur-xl"
                  whileHover={{ opacity: 0.25, scale: 1.1 }}
                  transition={{ duration: 0.5 }}
                />

                <span className="relative z-10">{hero.primaryCta.text}</span>
              </Link>

              {/* Secondary CTA - Contact */}
              <motion.div whileHover={{ scale: 1.05, y: -2 }} whileTap={{ scale: 0.95 }}>
                <Link
                  href={hero.secondaryCta.link}
                  className="px-4 py-2 text-sm font-medium rounded-lg text-center inline-block bg-background-card hover:bg-background-card-hover self-center border border-border-light hover:border-accent/50 transition-colors duration-300"
                >
                  {hero.secondaryCta.text}
                </Link>
              </motion.div>
            </motion.div>
          </div>

          {/* Right Section - 50% */}
          <motion.div
            variants={imageVariants}
            className="w-full lg:w-1/2 flex items-center justify-center"
          >
            <div className="w-full relative aspect-[4/5] max-w-[450px] mx-auto">
              {/* Curvy Shape Background */}
              <svg
                className="absolute inset-0 w-full h-full"
                viewBox="0 0 400 500"
                preserveAspectRatio="none"
              >
                <defs>
                  <linearGradient id="curvyGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" style={{ stopColor: '#7209B7', stopOpacity: 0.5 }} />
                    <stop offset="30%" style={{ stopColor: '#C2F8CB', stopOpacity: 0.4 }} />
                    <stop offset="60%" style={{ stopColor: '#4361EE', stopOpacity: 0.3 }} />
                    <stop offset="100%" style={{ stopColor: '#4CC9F0', stopOpacity: 0.2 }} />
                  </linearGradient>
                </defs>
                <path
                  d="M 50 20 C 180 0, 350 40, 380 120 C 410 200, 380 350, 330 420 C 280 490, 150 500, 60 460 C -20 420, -10 300, 10 200 C 30 100, 20 40, 50 20 Z"
                  fill="url(#curvyGradient)"
                  className="opacity-80"
                />
                <path
                  d="M 80 60 C 160 40, 320 80, 340 140 C 360 200, 340 320, 300 380 C 260 440, 140 450, 80 420 C 20 390, 20 300, 40 220 C 60 140, 40 80, 80 60 Z"
                  fill="none"
                  stroke="#4CC9F0"
                  strokeWidth="2"
                  className="opacity-30"
                />
                <path
                  d="M 60 100 C 120 80, 280 120, 300 180 C 320 240, 300 340, 260 380 C 220 420, 120 430, 80 400 C 40 370, 40 280, 60 200 C 80 140, 60 110, 60 100 Z"
                  fill="none"
                  stroke="#F72585"
                  strokeWidth="1.5"
                  className="opacity-20"
                />
              </svg>

              {/* Animated floating orbs */}
              <motion.div
                className="absolute inset-0 flex items-center justify-center"
                animate={{
                  scale: [1, 1.02, 1],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              >
                <div className="absolute w-[60%] h-[60%] rounded-full bg-gradient-neon opacity-15 blur-2xl" />
                <motion.div
                  className="absolute w-[40%] h-[40%] rounded-full bg-accent/10 blur-3xl"
                  animate={{
                    scale: [1, 1.1, 1],
                    opacity: [0.1, 0.2, 0.1],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: 0.5,
                  }}
                />
                <motion.div
                  className="absolute w-[25%] h-[25%] rounded-full bg-info/15 blur-2xl"
                  animate={{
                    scale: [1, 1.15, 1],
                    opacity: [0.15, 0.25, 0.15],
                  }}
                  transition={{
                    duration: 2.5,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: 1,
                  }}
                />
                <motion.div
                  className="absolute w-[15%] h-[15%] rounded-full bg-cyan/20 blur-xl"
                  animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.2, 0.3, 0.2],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: 1.5,
                  }}
                />
              </motion.div>

              {/* Profile Image */}
              <motion.div
                className="absolute inset-0 flex items-center justify-center"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.4 }}
              >
                <div className="relative w-[80%] h-[85%] rounded-[40%_60%_50%_50%/40%_40%_60%_60%] overflow-hidden border-2 border-accent/30 shadow-accent hover:border-primary/60 transition-all duration-500">
                  <Image
                    src={hero.profileImage}
                    alt={hero.name}
                    fill
                    className="object-cover"
                    priority
                  />
                  <motion.div
                    className="absolute inset-0 rounded-[40%_60%_50%_50%/40%_40%_60%_60%] bg-gradient-neon opacity-0 hover:opacity-10"
                    whileHover={{ opacity: 0.15 }}
                    transition={{ duration: 0.5 }}
                  />
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Social Links */}
        <motion.div
          className="w-full mb-8 bg-background-soft/30 backdrop-blur-sm p-4 rounded-xl border border-border"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.5 }}
        >
          <div className="flex flex-wrap justify-center items-center gap-3 max-w-3xl mx-auto">
            {socialLinks.map((social, index) => (
              <motion.div
                key={social.name}
                variants={socialVariants}
                initial="hidden"
                animate="visible"
                transition={{ delay: 0.8 + index * 0.08 }}
              >
                <div className="group w-auto px-4 h-10 flex items-center justify-center rounded-xl cursor-pointer bg-glass border border-border transform-style-preserve-3d transition-all duration-300 ease-[cubic-bezier(0.68,0.85,0.265,1.85)] shadow-[inset_1px_1px_2px_rgba(255,255,255,0.05),0_0_5px_rgba(0,0,0,0.2)] hover:shadow-[0_10px_15px_rgba(247,37,133,0.25)] hover:[transform:perspective(180px)_rotateX(60deg)_translateY(2px)]">
                  <a
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-all duration-500 ease-[cubic-bezier(0.68,-0.85,0.265,1.55)] group-hover:[transform:translate3d(0px,15px,25px)_perspective(80px)_rotateX(-60deg)_translateY(2px)_translateZ(8px)]"
                  >
                    <span className="text-xs sm:text-sm font-medium text-muted group-hover:text-accent transition-colors duration-300 whitespace-nowrap">
                      {social.name}
                    </span>
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}