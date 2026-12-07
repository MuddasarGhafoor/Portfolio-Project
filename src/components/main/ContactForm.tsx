// src/components/main/ContactForm.tsx

'use client';

import { motion, type Variants } from 'framer-motion';
import { useState, useEffect } from 'react';
import {
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaClock,
  FaPaperPlane,
  FaCheck,
  FaRocket,
  FaShareAlt
} from 'react-icons/fa';
import { useRef } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Float, Sphere, Torus, Icosahedron, MeshDistortMaterial } from '@react-three/drei';
import data from '@/lib/data.json';

// ─── 3D ANIMATED SCENE COMPONENT ───
function ThreeDScene() {
  const meshRef = useRef<THREE.Mesh>(null);
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.2) * 0.1;
      groupRef.current.rotation.y += 0.005;
    }
    if (meshRef.current) {
      meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.3) * 0.2;
      meshRef.current.rotation.y += 0.01;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Main Shape - Icosahedron with distort */}
      <Float speed={1.5} rotationIntensity={0.5} floatIntensity={0.5}>
        <Icosahedron args={[1.5, 0]} ref={meshRef}>
          <MeshDistortMaterial
            color="#C2F8CB"
            emissive="#4CC9F0"
            emissiveIntensity={0.3}
            roughness={0.1}
            metalness={0.8}
            distort={0.4}
            speed={2}
            clearcoat={1}
            clearcoatRoughness={0.1}
          />
        </Icosahedron>
      </Float>

      {/* Orbiting Ring */}
      <Torus args={[2.2, 0.03, 16, 100]} rotation={[Math.PI / 2, 0, 0]}>
        <MeshDistortMaterial
          color="#7209B7"
          emissive="#F72585"
          emissiveIntensity={0.2}
          roughness={0.3}
          metalness={0.7}
          distort={0.2}
          speed={1.5}
        />
      </Torus>

      {/* Second Ring */}
      <Torus args={[2.5, 0.02, 16, 100]} rotation={[Math.PI / 3, Math.PI / 4, 0]}>
        <MeshDistortMaterial
          color="#4CC9F0"
          emissive="#4361EE"
          emissiveIntensity={0.2}
          roughness={0.3}
          metalness={0.7}
          distort={0.3}
          speed={2}
        />
      </Torus>

      {/* Orbiting Small Spheres */}
      {[0, 60, 120, 180, 240, 300].map((angle, i) => {
        const rad = (angle * Math.PI) / 180;
        const radius = 3.2;
        return (
          <Float key={i} speed={2} rotationIntensity={0.5} floatIntensity={0.3}>
            <Sphere
              args={[0.15, 8, 8]}
              position={[
                Math.cos(rad + Date.now() * 0.001) * radius,
                Math.sin(rad + Date.now() * 0.001) * radius * 0.5,
                Math.sin(rad + Date.now() * 0.001) * radius * 0.3,
              ]}
            >
              <MeshDistortMaterial
                color={i % 3 === 0 ? "#C2F8CB" : i % 3 === 1 ? "#4CC9F0" : "#7209B7"}
                emissive={i % 3 === 0 ? "#C2F8CB" : i % 3 === 1 ? "#4CC9F0" : "#7209B7"}
                emissiveIntensity={0.5}
                roughness={0.2}
                metalness={0.8}
                distort={0.2}
                speed={2}
              />
            </Sphere>
          </Float>
        );
      })}

      {/* Particles - Small dots floating around */}
      {Array.from({ length: 50 }).map((_, i) => {
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);
        const radius = 4 + Math.random() * 1.5;
        return (
          <Float key={i} speed={0.5 + Math.random() * 0.5} rotationIntensity={0.1} floatIntensity={0.2}>
            <Sphere
              args={[0.04, 4, 4]}
              position={[
                Math.sin(phi) * Math.cos(theta) * radius,
                Math.sin(phi) * Math.sin(theta) * radius,
                Math.cos(phi) * radius,
              ]}
            >
              <MeshDistortMaterial
                color={i % 3 === 0 ? "#C2F8CB" : i % 3 === 1 ? "#4CC9F0" : "#7209B7"}
                emissive={i % 3 === 0 ? "#C2F8CB" : i % 3 === 1 ? "#4CC9F0" : "#7209B7"}
                emissiveIntensity={0.3}
                roughness={0.3}
                metalness={0.5}
              />
            </Sphere>
          </Float>
        );
      })}

      <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.5} />
    </group>
  );
}

export default function ContactForm() {
  const [isMounted, setIsMounted] = useState(false);
  const [formStatus, setFormStatus] = useState<'idle' | 'sending' | 'success'>('idle');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const { contact } = data;
  const socialLinks = data.socialLinks || [];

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

  const inputVariants: Variants = {
    focus: {
      scale: 1.02,
      borderColor: 'rgba(76, 201, 240, 0.6)',
      boxShadow: '0 0 30px rgba(76, 201, 240, 0.1)',
    },
  };

  // ─── HANDLE FORM ───
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus('sending');
    setErrorMessage(null);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        setFormStatus('success');
        setFormData({ name: '', email: '', subject: '', message: '' });
        setTimeout(() => setFormStatus('idle'), 5000);
      } else {
        if (data.errors) {
          const errorMessage = data.errors.map((e: any) => e.message).join(', ');
          setErrorMessage(errorMessage);
        } else {
          setErrorMessage(data.message || 'Failed to send message. Please try again.');
        }
        setFormStatus('idle');
      }
    } catch (error) {
      console.error('Form submission error:', error);
      setErrorMessage('Failed to send message. Please check your connection and try again.');
      setFormStatus('idle');
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // ─── RANDOM PARTICLES ───
  const getParticlePositions = () => {
    const positions = [];
    for (let i = 0; i < 20; i++) {
      positions.push({
        top: 5 + Math.random() * 90,
        left: 5 + Math.random() * 90,
        delay: Math.random() * 5,
        duration: 4 + Math.random() * 4,
        size: 3 + Math.random() * 5,
        opacity: 0.1 + Math.random() * 0.2,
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

  // ─── INFO ORBS - ALL CIRCLE SHAPES ───
  const infoItems = [
    {
      icon: FaEnvelope,
      label: 'Email',
      value: contact.email,
      gradient: 'from-mint to-cyan',
      hoverGradient: 'from-mint/30 to-cyan/30',
      delay: 0
    },
    {
      icon: FaPhone,
      label: 'Phone',
      value: contact.phone,
      gradient: 'from-primary to-accent',
      hoverGradient: 'from-primary/30 to-accent/30',
      delay: 0.1
    },
    {
      icon: FaMapMarkerAlt,
      label: 'Location',
      value: contact.address,
      gradient: 'from-cyan to-info',
      hoverGradient: 'from-cyan/30 to-info/30',
      delay: 0.2
    },
    {
      icon: FaClock,
      label: 'Response Time',
      value: contact.responseTime,
      gradient: 'from-accent to-mint',
      hoverGradient: 'from-accent/30 to-mint/30',
      delay: 0.3
    },
  ];

  return (
    <section className="min-h-screen w-full py-26 px-4 sm:px-6 lg:px-8 relative overflow-hidden" style={{ backgroundColor: 'var(--color-background-elevated)' }}>
      {/* ─── MINT BACKGROUND EFFECTS ─── */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Large Mint Gradient Orbs */}
        <motion.div
          className="absolute -top-60 -right-60 w-[800px] h-[800px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(194,248,203,0.2) 0%, rgba(76,201,240,0.08) 40%, transparent 70%)'
          }}
          animate={{
            scale: [1, 1.1, 1],
            x: [0, 50, 0],
            opacity: [0.6, 0.8, 0.6],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />

        <motion.div
          className="absolute -bottom-60 -left-60 w-[700px] h-[700px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(194,248,203,0.15) 0%, rgba(114,9,183,0.06) 40%, transparent 70%)'
          }}
          animate={{
            scale: [1, 1.15, 1],
            x: [0, -40, 0],
            opacity: [0.5, 0.7, 0.5],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1
          }}
        />

        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(76,201,240,0.1) 0%, rgba(194,248,203,0.05) 40%, transparent 70%)'
          }}
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2
          }}
        />

        {/* Floating Mint Particles */}
        {isMounted && particles.map((pos, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full"
            style={{
              background: i % 3 === 0 ? 'rgba(194,248,203,0.4)' :
                i % 3 === 1 ? 'rgba(76,201,240,0.3)' :
                  'rgba(114,9,183,0.2)',
              top: `${pos.top}%`,
              left: `${pos.left}%`,
              width: `${pos.size}px`,
              height: `${pos.size}px`,
              opacity: pos.opacity,
            }}
            animate={{
              y: [0, -80, 0],
              x: [0, Math.random() * 40 - 20, 0],
              opacity: [0, pos.opacity + 0.3, 0],
              scale: [0.5, 1.5, 0.5],
            }}
            transition={{
              duration: pos.duration,
              repeat: Infinity,
              delay: pos.delay,
              ease: "easeInOut"
            }}
          />
        ))}
      </div>

      {/* ─── CONTENT ─── */}
      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Header - Smaller Font */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-10"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-3">
            Let's <span className="text-mint">Connect</span>
          </h2>
          <p className="text-text-soft text-sm md:text-base max-w-2xl mx-auto">
            Have a project in mind? Let's discuss how we can work together to bring your ideas to life.
          </p>
        </motion.div>

        {/* ─── INFO SECTION (Top) - All Circle Shapes ─── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols md:grid-cols-4 gap-4 md:gap-6 mb-10"
        >
          {infoItems.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={index}
                variants={itemVariants}
                initial="hidden"
                animate="visible"
                transition={{ delay: 0.3 + index * 0.1 }}
                whileHover={{
                  scale: 1.05,
                  y: -5,
                  transition: { type: 'spring', stiffness: 300 }
                }}
                className="relative group"
              >
                {/* Glow Effect with Different Gradients */}
                <div
                  className={`absolute inset-0 bg-gradient-to-r ${item.hoverGradient} rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
                />

                {/* Circle Shape - Same for all */}
                <div
                  className="relative rounded-full bg-gradient-to-br from-white/5 to-white/2 border border-white/10 backdrop-blur-sm p-4 md:p-6 text-center transition-all duration-300 group-hover:border-mint/30"
                  style={{
                    minHeight: '130px',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <div className={`w-12 h-12 rounded-full bg-gradient-to-r ${item.gradient} flex items-center justify-center mb-2 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  <p className="text-xs text-muted font-medium">{item.label}</p>
                  <p className="text-sm text-text font-medium truncate max-w-full px-2">
                    {item.value}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* ─── MAIN CONTENT (Contact Form + 3D Scene) - Smaller Font ─── */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={containerVariants}
          className="grid grid-cols-1 lg:grid-cols-2 gap-6"
        >
          {/* ─── CONTACT FORM (LEFT) ─── */}
          <motion.div variants={cardVariants} className="order-1">
            <div className="relative group h-full">
              <div className="absolute -inset-4 bg-gradient-to-r from-mint/20 via-cyan/20 to-primary/20 rounded-3xl blur-2xl opacity-0 group-hover:opacity-60 transition-opacity duration-700" />

              <div
                className="relative rounded-2xl p-6 md:p-8 transition-all duration-500 hover:scale-[1.02] hover:-translate-y-1 h-full"
                style={{
                  background: 'linear-gradient(135deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0.02) 100%)',
                  backdropFilter: 'blur(20px)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
                }}
              >
                <h3 className="text-xl md:text-2xl font-bold text-heading mb-5">Send Me a Message</h3>

                <form onSubmit={handleSubmit} className="space-y-4">
                  {errorMessage && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-sm"
                    >
                      {errorMessage}
                    </motion.div>
                  )}
                  <motion.div variants={itemVariants}>
                    <label className="block text-xs font-medium text-muted mb-1.5">Your Name</label>
                    <motion.input
                      whileFocus="focus"
                      variants={inputVariants}
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-2.5 text-sm rounded-xl bg-white/5 border border-border focus:border-mint/60 focus:outline-none transition-all duration-300 text-text placeholder-muted"
                      placeholder="John Doe"
                    />
                  </motion.div>

                  <motion.div variants={itemVariants}>
                    <label className="block text-xs font-medium text-muted mb-1.5">Email Address</label>
                    <motion.input
                      whileFocus="focus"
                      variants={inputVariants}
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-2.5 text-sm rounded-xl bg-white/5 border border-border focus:border-mint/60 focus:outline-none transition-all duration-300 text-text placeholder-muted"
                      placeholder="john@example.com"
                    />
                  </motion.div>

                  <motion.div variants={itemVariants}>
                    <label className="block text-xs font-medium text-muted mb-1.5">Subject</label>
                    <motion.input
                      whileFocus="focus"
                      variants={inputVariants}
                      type="text"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-2.5 text-sm rounded-xl bg-white/5 border border-border focus:border-mint/60 focus:outline-none transition-all duration-300 text-text placeholder-muted"
                      placeholder="Project Discussion"
                    />
                  </motion.div>

                  <motion.div variants={itemVariants}>
                    <label className="block text-xs font-medium text-muted mb-1.5">Message</label>
                    <motion.textarea
                      whileFocus="focus"
                      variants={inputVariants}
                      name="message"
                      rows={4}
                      value={formData.message}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-2.5 text-sm rounded-xl bg-white/5 border border-border focus:border-mint/60 focus:outline-none transition-all duration-300 text-text placeholder-muted resize-none"
                      placeholder="Tell me about your project..."
                    />
                  </motion.div>

                  <motion.div variants={itemVariants}>
                    <motion.button
                      type="submit"
                      disabled={formStatus === 'sending'}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="relative w-full overflow-hidden group/btn"
                    >
                      <div className="absolute inset-0 bg-gradient-to-r from-mint via-cyan to-primary opacity-90 group-hover/btn:opacity-100 transition-opacity duration-500" />
                      <div className="absolute inset-0 bg-gradient-to-r from-mint via-cyan to-primary blur-xl opacity-0 group-hover/btn:opacity-50 transition-opacity duration-500" />

                      <div className="relative z-10 px-6 py-3 flex items-center justify-center gap-2 text-background font-bold rounded-xl text-sm">
                        {formStatus === 'idle' && (
                          <>
                            <FaPaperPlane className="w-4 h-4 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform duration-300" />
                            Send Message
                          </>
                        )}
                        {formStatus === 'sending' && (
                          <>
                            <motion.div
                              animate={{ rotate: 360 }}
                              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                              className="w-4 h-4 border-2 border-background/30 border-t-background rounded-full"
                            />
                            Sending...
                          </>
                        )}
                        {formStatus === 'success' && (
                          <>
                            <FaCheck className="w-4 h-4" />
                            Message Sent!
                          </>
                        )}
                      </div>
                    </motion.button>
                  </motion.div>
                </form>
              </div>
            </div>
          </motion.div>

          {/* ─── 3D ANIMATED SCENE (RIGHT) ─── */}
          <motion.div variants={cardVariants} className="order-2">
            <div className="relative group h-full">
              <div className="absolute -inset-4 bg-gradient-to-r from-cyan/20 via-mint/20 to-primary/20 rounded-3xl blur-2xl opacity-0 group-hover:opacity-60 transition-opacity duration-700" />

              <div
                className="relative rounded-2xl p-6 md:p-8 transition-all duration-500 hover:scale-[1.02] hover:-translate-y-1 h-full flex flex-col items-center justify-center overflow-hidden"
                style={{
                  background: 'linear-gradient(135deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0.02) 100%)',
                  backdropFilter: 'blur(20px)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
                  minHeight: '400px',
                }}
              >
                {/* 3D Canvas */}
                {isMounted && (
                  <div className="w-full h-[320px] md:h-[380px]">
                    <Canvas camera={{ position: [0, 0, 6], fov: 45 }}>
                      <ambientLight intensity={0.5} />
                      <pointLight position={[10, 10, 10]} intensity={1} />
                      <pointLight position={[-10, -10, -10]} intensity={0.5} color="#C2F8CB" />
                      <ThreeDScene />
                    </Canvas>
                  </div>
                )}

                {/* Title below 3D scene */}
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 }}
                  className="text-center text-text-soft text-xs md:text-sm mt-2"
                >
                  Let's build something <span className="text-mint font-semibold">amazing</span> together!
                </motion.p>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* ─── SOCIAL LINKS (Bottom) ─── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.7 }}
          className="mt-12"
        >
          {/* Social Label */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9 }}
            className="flex items-center justify-center gap-3 mb-6"
          >
            <div className="h-px w-12 bg-gradient-to-r from-transparent to-mint/30" />
            <div className="flex items-center gap-2">
              <FaShareAlt className="w-4 h-4 text-mint" />
              <span className="text-xs font-medium text-muted uppercase tracking-wider">Connect With Me</span>
            </div>
            <div className="h-px w-12 bg-gradient-to-l from-transparent to-mint/30" />
          </motion.div>

          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12">
            {socialLinks.map((social, index) => (
              <motion.a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.8 + index * 0.08 }}
                whileHover={{
                  scale: 1.1,
                  textShadow: '0 0 30px rgba(194,248,203,0.3)'
                }}
                whileTap={{ scale: 0.95 }}
                className="text-2xl md:text-3xl lg:text-4xl font-bold font-lobster uppercase text-transparent bg-clip-text bg-gradient-to-r from-mint via-cyan to-primary hover:from-primary hover:via-accent hover:to-mint transition-all duration-300"
                style={{ fontFamily: "'Lobster', cursive" }}
              >
                {social.name}
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}