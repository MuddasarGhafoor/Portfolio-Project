// src/components/main/Footer.tsx

'use client';

import { useState } from "react";
import { motion, type Variants } from 'framer-motion';
import Link from 'next/link';
import {
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaCopyright,
  FaArrowRight
} from 'react-icons/fa';
import { navLinks } from '@/lib/data';
import data from '@/lib/data.json';

export default function Footer() {
  const [hoveredSocial, setHoveredSocial] = useState<number | null>(null);
  const { footer, contact, socialLinks } = data;
  const currentYear = new Date().getFullYear();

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

  // Get first 2 letters of social name
  const getTwoLetters = (name: string) => {
    return name.slice(0, 2).toUpperCase();
  };

  return (
    <footer className="relative overflow-hidden" style={{ backgroundColor: 'var(--color-background-elevated)' }}>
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

        <div className="absolute inset-0" style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.01) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.01) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px'
        }} />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* ─── MAIN FOOTER CONTENT ─── */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={containerVariants}
          className="py-12 md:py-16"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">

            {/* ─── LEFT COLUMN ─── */}
            <div className="space-y-8">
              {/* Brand */}
              <motion.div variants={itemVariants}>
                <h2 className="text-2xl md:text-3xl font-bold text-gradient-cyber mb-2">
                  {footer.brand.name}
                </h2>
                <p className="text-mint text-sm font-medium mb-3">
                  {footer.brand.tagline}
                </p>
                <p className="text-text-soft text-sm leading-relaxed max-w-md">
                  {footer.brand.description}
                </p>
              </motion.div>

              {/* Social Links - Circle to Rounded Rectangle on Hover */}
              <motion.div variants={itemVariants}>
                <h3 className="text-xs font-bold text-muted uppercase tracking-wider mb-3 flex items-center gap-2">
                  <span className="w-6 h-px bg-gradient-to-r from-mint to-transparent" />
                  Connect
                </h3>
                <div className="flex flex-wrap gap-3">
                  {socialLinks.map((social, index) => {
                    const isHovered = hoveredSocial === index;

                    return (
                      <motion.a
                        key={social.name}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        onHoverStart={() => setHoveredSocial(index)}
                        onHoverEnd={() => setHoveredSocial(null)}
                        whileTap={{ scale: 0.95 }}
                        animate={{
                          width: isHovered ? 130 : 48,
                          borderRadius: 24,
                        }}
                        transition={{ duration: 0.35, ease: "easeInOut" }}
                        className="relative h-12 overflow-hidden flex items-center justify-center border"
                        style={{
                          background: "rgba(255,255,255,0.05)",
                          borderColor: isHovered
                            ? "rgba(194,248,203,0.35)"
                            : "rgba(255,255,255,0.08)",
                          color: "#B6B2C8",
                        }}
                      >
                        <motion.div
                          animate={{ opacity: isHovered ? 0.15 : 0 }}
                          transition={{ duration: 0.3 }}
                          className="absolute inset-0"
                          style={{
                            background:
                              "linear-gradient(90deg,#C2F8CB,#4CC9F0,#7209B7)",
                          }}
                        />

                        <div className="relative flex items-center justify-center w-full h-full overflow-hidden">

                          <motion.span
                            animate={{
                              opacity: isHovered ? 0 : 1,
                              x: isHovered ? -18 : 0,
                            }}
                            transition={{ duration: 0.2 }}
                            className="absolute text-sm font-bold"
                          >
                            {getTwoLetters(social.name)}
                          </motion.span>

                          <motion.span
                            animate={{
                              opacity: isHovered ? 1 : 0,
                              x: isHovered ? 0 : 20,
                            }}
                            transition={{
                              duration: 0.25,
                              delay: isHovered ? 0.08 : 0,
                            }}
                            className="absolute whitespace-nowrap text-xs font-semibold text-mint"
                          >
                            {social.name}
                          </motion.span>

                        </div>
                      </motion.a>
                    );
                  })}
                </div>
              </motion.div>
            </div>

            {/* ─── RIGHT COLUMN ─── */}
            <div className="space-y-8">
              {/* Navigation Links */}
              <motion.div variants={itemVariants}>
                <h3 className="text-xs font-bold text-muted uppercase tracking-wider mb-3 flex items-center gap-2">
                  <span className="w-6 h-px bg-gradient-to-r from-cyan to-transparent" />
                  Navigate
                </h3>
                <div className="flex flex-wrap gap-2">
                  {navLinks.map((link) => (
                    <Link
                      key={link.name}
                      href={link.href}
                      className="group px-4 py-2 rounded-full bg-white/5 border border-border hover:border-mint/30 text-text-soft text-sm hover:text-mint transition-all duration-300 flex items-center gap-2"
                    >
                      <span className="w-1 h-1 rounded-full bg-mint/30 group-hover:bg-mint transition-colors duration-300" />
                      {link.name}
                      <FaArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300" />
                    </Link>
                  ))}
                </div>
              </motion.div>

              {/* Contact Info */}
              <motion.div variants={itemVariants}>
                <h3 className="text-xs font-bold text-muted uppercase tracking-wider mb-3 flex items-center gap-2">
                  <span className="w-6 h-px bg-gradient-to-r from-primary to-transparent" />
                  Get in Touch
                </h3>
                <div className="space-y-3">
                  {/* Email */}
                  <motion.a
                    href={`mailto:${contact.email}`}
                    whileHover={{ x: 5 }}
                    className="group flex items-center gap-4 p-3 rounded-xl border border-border hover:border-mint/30 transition-all duration-300"
                    style={{
                      backgroundColor: 'rgba(255,255,255,0.03)',
                    }}
                  >
                    <div className="w-10 h-10 rounded-full bg-gradient-to-r from-mint/20 to-cyan/20 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                      <FaEnvelope className="w-4 h-4 text-cyan" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs text-muted">Email</p>
                      <p className="text-sm text-text group-hover:text-mint transition-colors duration-300 truncate">
                        {contact.email}
                      </p>
                    </div>
                  </motion.a>

                  {/* Phone */}
                  <motion.a
                    href={`tel:${contact.phone}`}
                    whileHover={{ x: 5 }}
                    className="group flex items-center gap-4 p-3 rounded-xl border border-border hover:border-mint/30 transition-all duration-300"
                    style={{
                      backgroundColor: 'rgba(255,255,255,0.03)',
                    }}
                  >
                    <div className="w-10 h-10 rounded-full bg-gradient-to-r from-accent/20 to-primary/20 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                      <FaPhone className="w-4 h-4 text-accent" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs text-muted">Phone</p>
                      <p className="text-sm text-text group-hover:text-mint transition-colors duration-300">
                        {contact.phone}
                      </p>
                    </div>
                  </motion.a>

                  {/* Location */}
                  <motion.div
                    whileHover={{ x: 5 }}
                    className="group flex items-center gap-4 p-3 rounded-xl border border-border hover:border-mint/30 transition-all duration-300"
                    style={{
                      backgroundColor: 'rgba(255,255,255,0.03)',
                    }}
                  >
                    <div className="w-10 h-10 rounded-full bg-gradient-to-r from-cyan/20 to-info/20 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                      <FaMapMarkerAlt className="w-4 h-4 text-info" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs text-muted">Location</p>
                      <p className="text-sm text-text group-hover:text-mint transition-colors duration-300">
                        {contact.address}
                      </p>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            </div>

          </div>
        </motion.div>

        {/* ─── DIVIDER ─── */}
        <div className="h-px bg-gradient-to-r from-transparent via-mint/20 to-transparent" />

        {/* ─── COPYRIGHT WITH ICON ─── */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="py-6 flex flex-col sm:flex-row items-center justify-center gap-3"
        >
          <div className="flex items-center gap-2 text-mint">
            <FaCopyright className="w-3.5 h-3.5" />
            <span className="text-sm font-medium">
              {currentYear} {footer.copyright.name}
            </span>
          </div>
          <span className="text-mint/30 hidden sm:inline">•</span>
          <p className="text-mint/70 text-sm">
            {footer.copyright.text}
          </p>
        </motion.div>
      </div>
    </footer>
  );
}