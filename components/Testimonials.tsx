'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { insforge, Testimonial } from '@/lib/insforge';
import Loader from '@/components/ui/Loader';

// Generate a consistent gradient avatar color from a string
function avatarColor(name: string): string {
  const palette = [
    'from-[#E8822A] to-[#D4A853]',
    'from-[#7C3AED] to-[#A855F7]',
    'from-[#0EA5E9] to-[#38BDF8]',
    'from-[#10B981] to-[#34D399]',
    'from-[#F43F5E] to-[#FB7185]',
    'from-[#F59E0B] to-[#FCD34D]',
  ];
  let hash = 0;
  for (const ch of name) hash = ch.charCodeAt(0) + ((hash << 5) - hash);
  return palette[Math.abs(hash) % palette.length];
}

function getInitials(name: string): string {
  const parts = name.trim().split(' ');
  return parts.length >= 2
    ? (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
    : name.slice(0, 2).toUpperCase();
}

export default function Testimonials() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchTestimonials() {
      try {
        const { data, error } = await insforge.database.from('testimonials').select('*');
        if (error) console.error('Error fetching testimonials:', error);
        else if (data) setTestimonials(data as Testimonial[]);
      } catch (err) {
        console.error('Unexpected error:', err);
      } finally {
        setLoading(false);
      }
    }
    fetchTestimonials();
  }, []);

  let baseSet = [...testimonials];
  if (testimonials.length > 0) {
    while (baseSet.length < 6) baseSet = [...baseSet, ...testimonials];
  }
  const displayTestimonials = [...baseSet, ...baseSet];

  return (
    <section className="py-16 sm:py-28 bg-black relative z-10 overflow-hidden">
      {/* Ambient top glow */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[200px] pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse, rgba(232,130,42,0.08) 0%, transparent 70%)',
        }}
      />

      <div className="container mx-auto px-4 sm:px-6 mb-10 sm:mb-16 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          {/* Eyebrow */}
          <span className="inline-block font-jakarta text-[11px] font-semibold uppercase tracking-[0.28em] text-[#E8822A] mb-4 sm:mb-5 opacity-80">
            ✦ &nbsp;Community Voices
          </span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4 sm:mb-5">
            What Our Readers Say
          </h2>
          {/* Hand-drawn swoosh underline */}
          <div className="flex justify-center">
            <svg width="140" height="18" viewBox="0 0 140 18" fill="none">
              <path
                d="M4 14C40 2 100 2 136 14"
                stroke="url(#testi-grad)"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <defs>
                <linearGradient id="testi-grad" x1="0" y1="0" x2="140" y2="0">
                  <stop offset="0%" stopColor="#E8822A" stopOpacity="0.2" />
                  <stop offset="50%" stopColor="#D4A853" stopOpacity="0.9" />
                  <stop offset="100%" stopColor="#E8822A" stopOpacity="0.2" />
                </linearGradient>
              </defs>
            </svg>
          </div>
        </motion.div>
      </div>

      {loading ? (
        <Loader className="h-48" />
      ) : testimonials.length > 0 ? (
        <div className="relative w-full overflow-hidden">
          {/* Edge fade gradients */}
          <div className="absolute left-0 top-0 bottom-0 w-8 sm:w-16 md:w-24 bg-gradient-to-r from-black to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-8 sm:w-16 md:w-24 bg-gradient-to-l from-black to-transparent z-10 pointer-events-none" />

          <div className="flex gap-4 sm:gap-6 w-max animate-scroll group">
            {displayTestimonials.map((t, index) => (
              <div
                key={index}
                className="w-[280px] sm:w-[340px] md:w-[420px] bg-[#141415]/90 backdrop-blur-sm border border-white/[0.07] p-5 sm:p-7 rounded-2xl relative hover:border-[#E8822A]/25 hover:bg-[#1A1A1B] transition-all duration-400 flex-shrink-0 group/card"
              >
                {/* Large decorative quote mark */}
                <span className="font-display text-5xl sm:text-6xl text-[#E8822A]/15 leading-none absolute top-4 left-5 sm:left-6 select-none font-bold italic">
                  &ldquo;
                </span>

                {/* Stars */}
                <div className="flex gap-1 mb-4 sm:mb-5">
                  {[...Array(5)].map((_, i) => (
                    <svg
                      key={i}
                      className={`w-3.5 h-3.5 sm:w-4 sm:h-4 ${i < (t.rating || 5) ? 'text-[#E8822A]' : 'text-white/15'}`}
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>

                <p className="text-[#F4F1EA]/65 mb-5 sm:mb-7 leading-relaxed text-sm sm:text-[15px] font-light italic relative z-10">
                  &ldquo;{t.text}&rdquo;
                </p>

                <div className="flex items-center gap-3.5 sm:gap-4">
                  {/* Gradient avatar with initials */}
                  <div
                    className={`w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-gradient-to-br ${avatarColor(t.author)} flex items-center justify-center text-white font-bold text-xs sm:text-sm shadow-md flex-shrink-0`}
                  >
                    {getInitials(t.author)}
                  </div>
                  <div>
                    <strong className="block text-white font-bold text-xs sm:text-sm font-jakarta">
                      {t.author}
                    </strong>
                    <span className="text-[10px] sm:text-[11px] text-[#E8822A] uppercase tracking-[0.12em] font-semibold font-jakarta opacity-80">
                      {t.role}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="text-center text-[#F4F1EA]/30 font-jakarta">
          <p>No testimonials available at the moment.</p>
        </div>
      )}
    </section>
  );
}
