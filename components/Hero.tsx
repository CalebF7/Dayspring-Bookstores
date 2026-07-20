'use client';

import { motion } from 'framer-motion';
import { ArrowRight, BookOpen } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative h-[90vh] min-h-[700px] flex items-center justify-center overflow-hidden">
      {/* Background Image & Overlays */}
      <div
        className="absolute inset-0 z-0 opacity-40 bg-cover bg-center"
        style={{
          backgroundImage: 'url("https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?q=80&w=2000&auto=format&fit=crop")'
        }}
      />
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-[#0B0B0C]/40 via-[#0B0B0C]/80 to-[#0B0B0C]" />

      {/* Subtle glowing orbs */}
      <div className="absolute top-[20%] left-[-10%] w-[600px] h-[600px] rounded-full bg-amber/20 blur-[150px] opacity-40 pointer-events-none z-0" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[800px] h-[800px] rounded-full bg-orange-900/30 blur-[150px] opacity-40 pointer-events-none z-0" />

      <div className="container mx-auto px-6 relative z-10 text-center mt-16">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="inline-flex items-center gap-2 py-1.5 px-4 rounded-full border border-white/10 bg-white/[0.03] backdrop-blur-md text-xs font-semibold tracking-[0.2em] text-[#F97316] mb-8 uppercase shadow-[0_0_20px_rgba(249,115,22,0.1)]">
            <BookOpen size={14} /> Est. 2011 • Spiritual Growth
          </span>

          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] font-bold tracking-tight text-white mb-6 leading-[1.1]">
            Illuminating <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-white/70 relative inline-block">
              Your Path
              {/* Highlight swoosh underneath */}
              <svg className="absolute -bottom-2 left-0 w-full text-[#F97316]/50" viewBox="0 0 300 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M2 18C80 -5 220 -5 298 18" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
              </svg>
            </span>
          </h1>

          <p className="text-xl md:text-2xl text-white/80 max-w-2xl mx-auto mb-12 font-light leading-relaxed">
            Discover life-changing books that inspire, transform, and guide your spiritual journey through faith and wisdom.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <motion.a
              href="#shop"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="w-full sm:w-auto justify-center px-10 py-4 rounded-full bg-[#F97316] text-[#0B0B0C] font-bold text-lg flex items-center gap-3 shadow-[0_0_30px_rgba(249,115,22,0.3)] hover:shadow-[0_0_40px_rgba(249,115,22,0.5)] transition-all duration-300 group"
            >
              Browse Collection
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </motion.a>

            <motion.a
              href="#about"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="w-full sm:w-auto text-center px-10 py-4 rounded-full border border-white/10 bg-white/[0.03] text-white font-medium text-lg hover:bg-white/[0.08] transition-colors duration-300 backdrop-blur-md"
            >
              Our Story
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
