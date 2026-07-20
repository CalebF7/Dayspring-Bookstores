'use client';

import { motion, useInView } from 'framer-motion';
import { useState, useEffect, useRef } from 'react';

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      const duration = 2000;
      const steps = 60;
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
      className="text-4xl md:text-5xl font-bold mb-2 inline-block bg-clip-text text-transparent"
      style={{
        backgroundImage:
          'linear-gradient(135deg, #ffffff 0%, #e8e8e8 20%, #f5f5f5 40%, #c0c0c0 60%, #ffffff 80%, #d4d4d4 100%)',
      }}
    >
      {`${count.toLocaleString()}${suffix}`}
    </span>
  );
}

export default function Stats() {
  const numericStats = [
    { value: 5000,  suffix: '+', label: 'Books Available' },
    { value: 25000, suffix: '+', label: 'Happy Readers'   },
    { value: 15,    suffix: '+', label: 'Years Serving'   },
    { value: 100,   suffix: '+', label: 'Categories'      },
  ];

  return (
    <section className="py-20 border-y border-[#F97316]/20 bg-white/[0.06] backdrop-blur-sm relative overflow-hidden">
      {/* Subtle ambient shimmer */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            'radial-gradient(ellipse at 20% 50%, rgba(249,115,22,0.05) 0%, transparent 60%), radial-gradient(ellipse at 80% 50%, rgba(255,255,255,0.03) 0%, transparent 60%)',
        }}
      />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {numericStats.map((stat, index) => (
            <motion.div
              key={index}
              className="text-center"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Counter value={stat.value} suffix={stat.suffix} />
              <div className="text-xs font-semibold text-[#F97316] uppercase tracking-[0.25em] mt-3">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
