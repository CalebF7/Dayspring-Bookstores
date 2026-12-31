'use client';

import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const stats = [
  { value: 5000, suffix: '+', label: 'Titles in Stock' },
  { value: 25000, suffix: '+', label: 'Lives Touched' },
  { value: 15, suffix: '+', label: 'Years of Light' },
  { value: 100, suffix: '+', label: 'Categories' },
];

export default function Stats() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.stat-item', {
          y: 20,
          opacity: 0,
          duration: 0.65,
          stagger: 0.08,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 85%',
            once: true,
          },
        });

        const counters = gsap.utils.toArray<HTMLElement>('.stat-number');
        counters.forEach((el) => {
          const target = Number(el.dataset.target || '0');
          const obj = { val: 0 };
          gsap.to(obj, {
            val: target,
            duration: 1.6,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 85%',
              once: true,
            },
            onUpdate: () => {
              el.textContent = Math.floor(obj.val).toLocaleString();
            },
          });
        });
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      className="py-14 sm:py-20 border-y border-white/[0.06] bg-[#0B0B0C] relative overflow-hidden"
    >
      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-y-10 gap-x-6">
          {stats.map((stat, index) => (
            <div key={stat.label} className="stat-item text-center relative">
              {index < stats.length - 1 && (
                <div className="hidden md:block absolute right-0 top-1/2 -translate-y-1/2 h-10 w-px bg-white/[0.08]" />
              )}
              <div className="font-display text-4xl sm:text-5xl md:text-6xl font-semibold text-[#F4F1EA] tracking-tight">
                <span className="stat-number" data-target={stat.value}>
                  {stat.value.toLocaleString()}
                </span>
                <span className="text-[#E8822A] ml-0.5">{stat.suffix}</span>
              </div>
              <div className="text-[11px] font-sans font-medium text-[#9E9A90] uppercase tracking-[0.22em] mt-2.5">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
