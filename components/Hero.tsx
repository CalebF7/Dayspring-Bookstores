'use client';

import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ArrowRight, ChevronDown } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function Hero() {
  const containerRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.hero-reveal', {
          y: 28,
          opacity: 0,
          duration: 0.9,
          stagger: 0.12,
          ease: 'power3.out',
          clearProps: 'transform',
        });

        gsap.to(bgRef.current, {
          yPercent: 18,
          ease: 'none',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });

        gsap.to(contentRef.current, {
          yPercent: 10,
          opacity: 0.15,
          ease: 'none',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      });
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      className="relative min-h-[680px] h-[94vh] flex items-center justify-center overflow-hidden bg-[#0B0B0C] grain-overlay"
    >
      {/* Parallax Background */}
      <div
        ref={bgRef}
        className="absolute inset-0 z-0 bg-cover bg-center scale-110 will-change-transform"
        style={{
          backgroundImage:
            'url("https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?q=80&w=2000&auto=format&fit=crop")',
          opacity: 0.36,
        }}
      />

      {/* Editorial Vignette & Warm Dawn Light */}
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-[#0B0B0C]/65 via-[#0B0B0C]/60 to-[#0B0B0C]" />
      <div
        className="absolute inset-0 z-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 65% 50% at 50% 38%, rgba(232,130,42,0.12) 0%, transparent 70%)',
        }}
      />

      {/* Main Content */}
      <div
        ref={contentRef}
        className="container mx-auto px-4 sm:px-6 relative z-10 text-center mt-12 sm:mt-16 max-w-4xl"
      >
        <div className="hero-reveal flex items-center justify-center gap-4 mb-6 sm:mb-8">
          <span className="h-px w-8 bg-[#E8822A]/40" />
          <span className="font-sans text-[11px] font-medium uppercase tracking-[0.26em] text-[#D4A853]">
            Est. 2011 &middot; Faith &amp; Literature
          </span>
          <span className="h-px w-8 bg-[#E8822A]/40" />
        </div>

        <h1 className="hero-reveal font-display text-5xl sm:text-7xl md:text-8xl lg:text-[6.75rem] font-semibold tracking-tight text-[#F4F1EA] mb-6 leading-[1.02]">
          Illuminating{' '}
          <span className="italic font-normal text-transparent bg-clip-text bg-gradient-to-r from-[#E8822A] via-[#D4A853] to-[#E8822A]">
            Your Path
          </span>
        </h1>

        <p className="hero-reveal font-sans text-base sm:text-lg md:text-xl text-[#F4F1EA]/70 max-w-xl mx-auto mb-10 sm:mb-12 font-light leading-relaxed">
          Curated Bibles, devotionals, and faith-driven literature crafted to deepen roots and nourish the soul.
        </p>

        <div className="hero-reveal flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#shop"
            className="w-full sm:w-auto justify-center px-8 py-4 rounded-full bg-[#E8822A] hover:bg-[#D4A853] text-[#0B0B0C] font-semibold text-sm uppercase tracking-[0.12em] flex items-center gap-3 transition-all duration-200 active:scale-[0.98] group font-sans"
          >
            Browse Collection
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </a>

          <a
            href="#about"
            className="w-full sm:w-auto justify-center px-8 py-4 rounded-full border border-white/15 bg-white/[0.03] hover:bg-white/[0.07] hover:border-white/25 text-[#F4F1EA] font-medium text-sm uppercase tracking-[0.12em] transition-all duration-200 font-sans flex items-center gap-2 group"
          >
            Our Story
            <ArrowRight size={15} className="opacity-60 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
          </a>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 pointer-events-none">
        <span className="text-[10px] font-sans font-medium uppercase tracking-[0.26em] text-[#9E9A90]">
          Scroll
        </span>
        <div className="animate-bounce-y text-[#9E9A90]">
          <ChevronDown size={18} />
        </div>
      </div>
    </section>
  );
}
