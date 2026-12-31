'use client';

import { useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { BookOpen, Headphones, Heart } from 'lucide-react';
import { AboutContent } from '@/lib/supabase';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const features = [
  {
    icon: BookOpen,
    title: 'Wide Selection',
    description: 'Thousands of titles across all categories of faith-based literature.',
  },
  {
    icon: Headphones,
    title: 'Dedicated Support',
    description: 'Our team is here to guide every step of your spiritual reading journey.',
  },
  {
    icon: Heart,
    title: 'Curated Quality',
    description: 'Hand-picked books that inspire, uplift, and deepen your walk with God.',
  },
];

const DEFAULT_IMAGE =
  'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&q=80&w=800';
const DEFAULT_CAPTION = 'Your Journey Starts Here';

interface AboutProps {
  initialContent?: AboutContent | null;
}

export default function About({ initialContent }: AboutProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const displayImage = initialContent?.imageUrl || DEFAULT_IMAGE;
  const displayCaption = initialContent?.caption || DEFAULT_CAPTION;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.about-reveal', {
          y: 24,
          opacity: 0,
          duration: 0.75,
          stagger: 0.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 78%',
            once: true,
          },
        });
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="about"
      className="py-20 sm:py-28 bg-[#0B0B0C] relative overflow-hidden"
    >
      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="flex flex-col-reverse lg:flex-row items-center justify-between gap-12 lg:gap-20">
          {/* Text Content */}
          <div className="w-full lg:w-1/2">
            <div className="about-reveal flex items-center gap-3 mb-5">
              <span className="font-sans text-[11px] font-medium uppercase tracking-[0.24em] text-[#E8822A]">
                01 &mdash; Our Story
              </span>
              <span className="h-px flex-1 max-w-[64px] bg-[#E8822A]/30" />
            </div>

            <div className="about-reveal mb-10">
              <h2 className="font-display text-4xl sm:text-6xl lg:text-7xl font-semibold text-[#F4F1EA] leading-[1.02] mb-5">
                Welcome to{' '}
                <span className="italic font-normal text-[#E8822A]">Dayspring</span>
              </h2>
              <p className="font-sans text-base sm:text-lg text-[#F4F1EA]/85 mb-4 font-normal leading-relaxed">
                Your trusted source for faith-based literature and spiritual resources.
              </p>
              <p className="font-sans text-[#9E9A90] leading-relaxed text-sm sm:text-base font-light">
                For over 15 years, Dayspring Bookstores has been illuminating paths and inspiring
                hearts through carefully curated collections of Bibles, devotionals, children&apos;s
                books, and spiritual guides. We believe every book has the power to transform lives
                and deepen faith.
              </p>
            </div>

            {/* Features */}
            <div className="divide-y divide-white/[0.06] border-t border-white/[0.06]">
              {features.map((feature) => (
                <div
                  key={feature.title}
                  className="about-reveal flex items-start gap-4 py-5 group"
                >
                  <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-[#161618] border border-white/[0.08] group-hover:border-[#E8822A]/40 text-[#E8822A] flex items-center justify-center transition-colors duration-200">
                    <feature.icon size={18} />
                  </div>
                  <div>
                    <h4 className="font-sans text-[#F4F1EA] text-sm font-semibold mb-1 tracking-wide">
                      {feature.title}
                    </h4>
                    <p className="font-sans text-[#9E9A90] text-sm leading-relaxed font-light">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Image Content */}
          <div className="about-reveal w-full lg:w-1/2 relative">
            <div className="aspect-[4/5] rounded-2xl overflow-hidden relative border border-white/[0.08] bg-[#161618] group">
              <Image
                src={displayImage}
                alt="About Dayspring"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0C]/90 via-[#0B0B0C]/20 to-transparent" />

              {/* Editorial caption */}
              <div className="absolute bottom-5 left-5 right-5 sm:bottom-7 sm:left-7 sm:right-7">
                <div className="bg-[#0B0B0C]/75 backdrop-blur-md border border-white/[0.08] p-5 rounded-xl">
                  <p className="font-display text-[#F4F1EA] font-medium text-lg sm:text-xl italic leading-snug">
                    &ldquo;{displayCaption}&rdquo;
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
