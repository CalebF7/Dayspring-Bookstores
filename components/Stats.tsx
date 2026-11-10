'use client';

import { motion, useInView } from 'framer-motion';
import { useState, useEffect, useRef } from 'react';

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      const duration = 2200;
      const steps = 70;
      const increment = value / steps;
      let current = 0;

      const timer = setInterval(() => {
        current += increment;
        if (current >= value) {
          setCount(value);
          clearInterval(timer);
        } else {
          setCount(Math.floor(current));
        }
      }, duration / steps);

      return () => clearInterval(timer);
    }
  }, [isInView, value]);

  return (
    <span
      ref={ref}
      className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-1 sm:mb-2 inline-block text-transparent bg-clip-text"
      style={{
        backgroundImage: 'linear-gradient(135deg, #E8822A 0%, #D4A853 40%, #FBBF24 70%, #E8822A 100%)',
      }}
    >
      {`${count.toLocaleString()}${suffix}`}
    </span>
  );
}

const stats = [
  { value: 5000, suffix: '+', label: 'Titles in Stock' },
  { value: 25000, suffix: '+', label: 'Lives Touched' },
  { value: 15, suffix: '+', label: 'Years of Light' },
  { value: 100, suffix: '+', label: 'Categories' },
];

export default function Stats() {
  return (
    <section className="py-12 sm:py-20 border-y border-[#E8822A]/15 bg-white/[0.03] backdrop-blur-sm relative overflow-hidden">
      {/* Ambient shimmer */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            'radial-gradient(ellipse at 20% 50%, rgba(232,130,42,0.06) 0%, transparent 55%), radial-gradient(ellipse at 80% 50%, rgba(212,168,83,0.04) 0%, transparent 55%)',
        }}
      />

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-y-8 sm:gap-y-10 gap-x-4">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              className="text-center relative"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              {/* Vertical divider between items on desktop */}
              {index < stats.length - 1 && (
                <div className="hidden md:block absolute right-0 top-1/2 -translate-y-1/2 h-12 w-px bg-gradient-to-b from-transparent via-[#E8822A]/25 to-transparent" />
              )}
              <Counter value={stat.value} suffix={stat.suffix} />
              <div className="text-[11px] font-jakarta font-semibold text-[#E8822A] uppercase tracking-[0.28em] mt-3 opacity-80">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
