'use client';

import { useState, useEffect } from 'react';
import { supabase, Testimonial } from '@/lib/supabase';
import Loader from '@/components/ui/Loader';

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
        const { data, error } = await supabase.from('testimonials').select('*');
        if (error) console.warn('Testimonials Warning:', error.message || error.code || 'Unable to fetch testimonials');
        else if (data) setTestimonials(data as Testimonial[]);
      } catch (err) {
        console.warn('Testimonials Warning:', err instanceof Error ? err.message : 'Unexpected error');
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
    <section className="py-20 sm:py-28 bg-[#0B0B0C] relative z-10 overflow-hidden border-t border-white/[0.06]">
      <div className="container mx-auto px-4 sm:px-6 mb-12 sm:mb-16 text-center relative z-10">
        <div className="flex items-center justify-center gap-3 mb-4">
          <span className="h-px w-6 bg-[#E8822A]/40" />
          <span className="font-sans text-[11px] font-medium uppercase tracking-[0.24em] text-[#E8822A]">
            03 &mdash; Community Voices
          </span>
          <span className="h-px w-6 bg-[#E8822A]/40" />
        </div>
        <h2 className="font-display text-4xl sm:text-5xl font-semibold text-[#F4F1EA]">
          What Our Readers Say
        </h2>
      </div>

      {loading ? (
        <Loader className="h-48" />
      ) : testimonials.length > 0 ? (
        <div className="relative w-full overflow-hidden mask-fade-x">
          <div className="flex gap-5 sm:gap-6 w-max animate-scroll">
            {displayTestimonials.map((t, index) => (
              <article
                key={index}
                className="w-[290px] sm:w-[360px] md:w-[420px] bg-[#161618] border border-white/[0.07] p-6 sm:p-8 rounded-2xl relative hover:border-[#E8822A]/30 transition-colors duration-300 flex-shrink-0 flex flex-col justify-between"
              >
                <div>
                  {/* Stars */}
                  <div className="flex gap-1 mb-5" aria-label={`${t.rating || 5} out of 5 stars`}>
                    {[...Array(5)].map((_, i) => (
                      <svg
                        key={i}
                        className={`w-3.5 h-3.5 ${i < (t.rating || 5) ? 'text-[#E8822A]' : 'text-white/15'}`}
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>

                  <p className="font-display text-[#F4F1EA]/85 mb-6 leading-relaxed text-lg sm:text-xl italic">
                    &ldquo;{t.text}&rdquo;
                  </p>
                </div>

                <div className="flex items-center gap-3.5 pt-4 border-t border-white/[0.06]">
                  <div className="w-10 h-10 rounded-full bg-[#E8822A]/12 border border-[#E8822A]/25 flex items-center justify-center text-[#E8822A] font-sans font-semibold text-xs flex-shrink-0">
                    {getInitials(t.author)}
                  </div>
                  <div>
                    <strong className="block text-[#F4F1EA] font-medium text-sm font-sans">
                      {t.author}
                    </strong>
                    <span className="text-[11px] text-[#9E9A90] uppercase tracking-[0.12em] font-medium font-sans">
                      {t.role}
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      ) : (
        <div className="text-center text-[#9E9A90] font-sans text-sm">
          <p>No testimonials available at the moment.</p>
        </div>
      )}
    </section>
  );
}
