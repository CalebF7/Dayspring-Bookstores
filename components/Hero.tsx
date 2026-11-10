'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, BookOpen, ChevronDown } from 'lucide-react';
import { useRef } from 'react';

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  // Parallax: background drifts up slowly as user scrolls
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '25%']);
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '12%']);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section
      ref={ref}
      className="relative h-[92vh] min-h-[720px] flex items-center justify-center overflow-hidden"
    >
      {/* ── Parallax Background ── */}
      <motion.div
        className="absolute inset-0 z-0 bg-cover bg-center scale-110"
        style={{
          backgroundImage:
            'url("https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?q=80&w=2000&auto=format&fit=crop")',
          y: bgY,
          opacity: 0.45,
        }}
      />

      {/* ── Gradient overlays ── */}
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-[#0B0B0C]/50 via-[#0B0B0C]/70 to-[#0B0B0C]" />

      {/* ── Asymmetric ambient glows (candle-light feel) ── */}
      <div
        className="absolute top-[15%] left-[-5%] w-[550px] h-[700px] rounded-full pointer-events-none z-0 animate-glow-pulse"
        style={{
          background:
            'radial-gradient(ellipse at 30% 40%, rgba(232,130,42,0.22) 0%, rgba(212,168,83,0.08) 40%, transparent 70%)',
          filter: 'blur(60px)',
          transform: 'rotate(-15deg)',
        }}
      />
      <div
        className="absolute bottom-[-10%] right-[-8%] w-[700px] h-[600px] rounded-full pointer-events-none z-0 animate-glow-pulse"
        style={{
          background:
            'radial-gradient(ellipse at 70% 60%, rgba(180,80,20,0.18) 0%, rgba(232,130,42,0.06) 50%, transparent 70%)',
          filter: 'blur(80px)',
          transform: 'rotate(10deg)',
          animationDelay: '1.5s',
        }}
      />

      {/* ── Main Content ── */}
      <motion.div
        className="container mx-auto px-4 sm:px-6 relative z-10 text-center mt-12 sm:mt-16"
        style={{ y: contentY, opacity }}
      >
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Eyebrow badge */}
          <span className="inline-flex items-center gap-2 py-1.5 px-4 sm:px-5 rounded-full border border-[#E8822A]/25 bg-[#E8822A]/[0.06] backdrop-blur-md text-[11px] sm:text-xs font-semibold tracking-[0.2em] text-[#E8822A] mb-6 sm:mb-8 uppercase shadow-[0_0_20px_rgba(232,130,42,0.1)] font-jakarta">
            <BookOpen size={13} />
            Est. 2011 &nbsp;·&nbsp; Spiritual Growth
          </span>

          {/* ── Hero heading — Cormorant Garamond for literary prestige ── */}
          <h1 className="font-display text-4xl xs:text-5xl sm:text-6xl md:text-7xl lg:text-[7.5rem] font-bold tracking-tight text-white mb-6 leading-[1.08] sm:leading-[1.0]">
            Illuminating{' '}
            <span className="relative inline-block italic">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#E8822A] via-[#D4A853] to-[#E8822A] text-amber-glow">
                Your Path
              </span>
              {/* Swoosh underline */}
              <svg
                className="absolute -bottom-2 sm:-bottom-3 left-0 w-full"
                viewBox="0 0 320 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M4 20C90 -2 230 -2 316 20"
                  stroke="url(#swoosh-grad)"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
                <defs>
                  <linearGradient id="swoosh-grad" x1="0" y1="0" x2="320" y2="0">
                    <stop offset="0%" stopColor="#E8822A" stopOpacity="0.3" />
                    <stop offset="50%" stopColor="#D4A853" stopOpacity="0.8" />
                    <stop offset="100%" stopColor="#E8822A" stopOpacity="0.3" />
                  </linearGradient>
                </defs>
              </svg>
            </span>
          </h1>

          {/* Subheading — Plus Jakarta Sans, light weight */}
          <p className="font-jakarta text-lg md:text-xl text-white/70 max-w-xl mx-auto mb-12 font-light leading-relaxed tracking-wide">
            Faith-driven books that transform lives,<br className="hidden sm:block" /> deepen roots, and illuminate the soul.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <motion.a
              href="#shop"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="w-full sm:w-auto justify-center px-10 py-4 rounded-full bg-[#E8822A] text-[#0B0B0C] font-bold text-base flex items-center gap-3 shadow-[0_0_30px_rgba(232,130,42,0.3)] hover:shadow-[0_0_50px_rgba(232,130,42,0.5)] transition-all duration-300 group font-jakarta tracking-wide"
            >
              Browse Collection
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </motion.a>

            <motion.a
              href="#about"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="w-full sm:w-auto text-center px-10 py-4 rounded-full text-white/80 font-medium text-base hover:text-white transition-colors duration-300 font-jakarta tracking-wide flex items-center gap-2 group"
            >
              Our Story
              <ArrowRight size={16} className="opacity-50 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
            </motion.a>
          </div>
        </motion.div>
      </motion.div>

      {/* ── Scroll indicator ── */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.8 }}
        style={{ opacity }}
      >
        <span className="text-[10px] font-jakarta font-semibold uppercase tracking-[0.25em] text-white/30">
          Scroll
        </span>
        <div className="animate-bounce-y text-white/30">
          <ChevronDown size={20} />
        </div>
      </motion.div>
    </section>
  );
}
