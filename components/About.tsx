
'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { BookOpen, Headphones, Heart } from 'lucide-react';
import { AboutContent } from '@/lib/insforge';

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
  const displayImage = initialContent?.imageUrl || DEFAULT_IMAGE;
  const displayCaption = initialContent?.caption || DEFAULT_CAPTION;

  return (
    <section
      id="about"
      className="py-16 sm:py-28 relative overflow-hidden grain-overlay"
      style={{ background: 'linear-gradient(180deg, #0B0B0C 0%, #131210 50%, #0B0B0C 100%)' }}
    >
      {/* Background warm glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse, rgba(232,130,42,0.05) 0%, transparent 65%)',
        }}
      />

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="flex flex-col-reverse lg:flex-row items-center justify-between gap-12 lg:gap-24">

          {/* ── Text Content ── */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-1/2"
          >
            {/* Eyebrow */}
            <span className="inline-block font-jakarta text-[11px] font-semibold uppercase tracking-[0.28em] text-[#E8822A] mb-4 sm:mb-5 opacity-80">
              ✦ &nbsp;About Us
            </span>

            <div className="mb-8 sm:mb-10">
              {/* Split heading: small sans + large display serif */}
              <p className="font-jakarta text-xs sm:text-sm font-medium uppercase tracking-[0.2em] text-white/40 mb-2">
                Welcome to
              </p>
              <h2 className="font-display text-5xl sm:text-7xl lg:text-8xl font-bold text-transparent bg-clip-text leading-[0.95] mb-5 sm:mb-6"
                style={{
                  backgroundImage: 'linear-gradient(135deg, #E8822A 0%, #D4A853 60%, #E8822A 100%)',
                }}
              >
                Dayspring
              </h2>
              <p className="font-jakarta text-base sm:text-lg md:text-xl text-white/80 mb-4 sm:mb-5 font-light leading-relaxed">
                Your trusted source for faith-based literature and spiritual resources.
              </p>
              <p className="text-[#F4F1EA]/50 leading-relaxed text-sm sm:text-base font-light">
                For over 15 years, Dayspring Bookstores has been illuminating paths and inspiring
                hearts through carefully curated collections of Bibles, devotionals, children&apos;s
                books, and spiritual guides. We believe every book has the power to transform lives
                and deepen faith.
              </p>
            </div>

            {/* Features */}
            <div className="grid gap-5 sm:gap-7">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  className="flex items-start gap-5 group"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.2 + index * 0.12 }}
                >
                  <div className="relative flex-shrink-0 p-4 rounded-xl bg-[#E8822A]/10 text-[#E8822A] border border-[#E8822A]/20 group-hover:bg-[#E8822A]/18 transition-all duration-300">
                    {/* Soft glow ring */}
                    <div className="absolute inset-0 rounded-xl bg-[#E8822A]/10 blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <feature.icon size={26} className="relative z-10" />
                  </div>
                  <div>
                    <h4 className="font-jakarta text-white text-base font-bold mb-1 tracking-wide">
                      {feature.title}
                    </h4>
                    <p className="text-[#F4F1EA]/45 text-sm leading-relaxed font-light">
                      {feature.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* ── Image Content ── */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-1/2 relative"
          >
            {/* Decorative amber arc behind image */}
            <div
              className="absolute -inset-4 rounded-[2.5rem] pointer-events-none"
              style={{
                background:
                  'radial-gradient(ellipse at 80% 20%, rgba(232,130,42,0.12) 0%, transparent 60%)',
              }}
            />
            {/* Thin amber border arc decoration */}
            <div className="absolute -top-3 -right-3 w-32 h-32 rounded-tl-[3rem] border-t-2 border-r-2 border-[#E8822A]/30 pointer-events-none" />
            <div className="absolute -bottom-3 -left-3 w-24 h-24 rounded-br-[2.5rem] border-b-2 border-l-2 border-[#D4A853]/20 pointer-events-none" />

            <div className="aspect-[4/5] rounded-[2rem] overflow-hidden relative border border-white/10 shadow-[0_30px_80px_rgba(0,0,0,0.6)] group">
              <Image
                src={displayImage}
                alt="About Dayspring"
                fill
                className="object-cover transition-transform duration-1000 group-hover:scale-105 opacity-90"
              />
              {/* Dark gradient for text */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />

              {/* Pull-quote card */}
              <div className="absolute bottom-4 left-4 right-4 sm:bottom-8 sm:left-6 sm:right-6">
                <div className="bg-black/50 backdrop-blur-xl border border-white/[0.08] p-4 sm:p-6 rounded-2xl shadow-xl transform translate-y-2 group-hover:translate-y-0 transition-all duration-500">
                  {/* Large amber quotation mark */}
                  <span className="font-display text-4xl sm:text-5xl text-[#E8822A]/50 leading-none block -mb-1 sm:-mb-2 font-bold italic">
                    &ldquo;
                  </span>
                  <p className="font-display text-white font-medium text-base sm:text-lg italic leading-snug">
                    {displayCaption}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
