
'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, CheckCircle, Mail } from 'lucide-react';
import { subscribeToNewsletter } from '@/app/actions';
import Loader from '@/components/ui/Loader';

// Tiny avatar stack for social proof
const avatarColors = ['#E8822A', '#7C3AED', '#0EA5E9', '#10B981', '#F43F5E'];

export default function Newsletter() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  async function handleNewsletterSubmit(formData: FormData) {
    setStatus('loading');
    setErrorMessage('');
    const result = await subscribeToNewsletter(formData);

    if (!result.success && !result.message?.includes('already subscribed')) {
      setStatus('error');
      setErrorMessage(result.message || 'Failed to subscribe');
      setTimeout(() => setStatus('idle'), 5000);
    } else {
      setStatus('success');
      setTimeout(() => setStatus('idle'), 5000);
    }
  }

  return (
    <section className="py-16 sm:py-28 relative z-10 overflow-hidden" style={{ background: '#0B0B0C' }}>
      {/* Top amber radial glow */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[300px] pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse, rgba(232,130,42,0.1) 0%, transparent 65%)',
        }}
      />

      <div className="container mx-auto px-4 sm:px-6 max-w-4xl text-center relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative"
        >
          {/* Card */}
          <div
            className="relative rounded-2xl sm:rounded-[2.5rem] overflow-hidden border p-6 sm:p-10 md:p-16 shadow-[0_30px_80px_rgba(0,0,0,0.6)]"
            style={{
              background:
                'linear-gradient(135deg, rgba(26,26,27,0.95) 0%, rgba(20,20,21,0.98) 100%)',
              borderColor: 'rgba(232,130,42,0.15)',
              boxShadow: '0 0 60px rgba(232,130,42,0.06), 0 30px 80px rgba(0,0,0,0.6)',
            }}
          >
            {/* Decorative top amber line */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[60%] h-[2px] bg-gradient-to-r from-transparent via-[#E8822A]/50 to-transparent" />

            <AnimatePresence mode="wait">
              {status === 'success' ? (
                <motion.div
                  key="success-state"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="flex flex-col items-center justify-center py-6 text-center"
                >
                  <div className="w-16 h-16 rounded-full bg-green-500/10 border border-green-500/20 flex items-center justify-center text-green-400 mb-6">
                    <CheckCircle size={32} />
                  </div>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-white mb-2">
                    You&apos;re In!
                  </h3>
                  <p className="text-[#F4F1EA]/50 font-jakarta font-light text-sm sm:text-base max-w-sm mx-auto">
                    Welcome to our community of faith-driven readers. Weekly light, delivered.
                  </p>
                </motion.div>
              ) : (
                <motion.div
                  key="form-state"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                >
                  {/* Eyebrow */}
                  <span className="inline-block font-jakarta text-[11px] font-semibold uppercase tracking-[0.28em] text-[#E8822A] mb-4 sm:mb-5 opacity-80">
                    ✦ &nbsp;Join the Community
                  </span>

                  <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-3 sm:mb-4">
                    Receive Weekly Light
                  </h2>
                  <p className="font-jakarta text-[#F4F1EA]/50 font-light text-sm sm:text-base mb-6 sm:mb-8 max-w-md mx-auto leading-relaxed">
                    Devotionals, new arrivals, and curated picks — delivered every week to nourish your faith.
                  </p>

                  {/* Social proof avatars */}
                  <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-6 sm:mb-8">
                    <div className="flex -space-x-2">
                      {avatarColors.map((color, i) => (
                        <div
                          key={i}
                          className="w-6 h-6 sm:w-7 sm:h-7 rounded-full border-2 border-[#141415] flex items-center justify-center text-white text-[8px] sm:text-[9px] font-bold"
                          style={{ background: color, zIndex: 5 - i }}
                        />
                      ))}
                    </div>
                    <span className="font-jakarta text-xs sm:text-[13px] text-[#F4F1EA]/45 font-light">
                      Join <strong className="text-[#E8822A] font-semibold">25,000+</strong> readers already subscribed
                    </span>
                  </div>

                  {/* Input + Button */}
                  <div className="max-w-xl mx-auto relative">
                    <form action={handleNewsletterSubmit} className="relative flex flex-col sm:flex-row items-stretch sm:items-center w-full gap-3">
                      <input
                        type="email"
                        name="email"
                        placeholder="Enter your email address..."
                        required
                        disabled={status === 'loading'}
                        className="w-full sm:flex-1 h-13 sm:h-14 rounded-full bg-white/[0.04] border border-white/10 text-white placeholder-white/25 focus:outline-none focus:border-[#E8822A]/50 focus:bg-white/[0.06] transition-all pl-5 sm:pl-6 pr-4 font-jakarta text-sm input-amber-glow shadow-inner"
                      />
                      <button
                        type="submit"
                        disabled={status === 'loading'}
                        className="w-full sm:w-auto flex-shrink-0 h-13 sm:h-14 px-7 rounded-full flex items-center justify-center gap-2.5 text-[#0B0B0C] font-bold font-jakarta text-xs sm:text-sm uppercase tracking-[0.12em] shadow-lg z-10 transition-all duration-300 bg-[#E8822A] hover:bg-[#D4A853] disabled:opacity-70 hover:shadow-[0_0_30px_rgba(232,130,42,0.4)] whitespace-nowrap"
                      >
                        {status === 'loading' ? (
                          <Loader size={18} className="text-[#0B0B0C]" />
                        ) : (
                          <>
                            Subscribe Free
                            <ArrowRight size={16} />
                          </>
                        )}
                      </button>
                    </form>

                    {status === 'error' && (
                      <p className="mt-4 text-red-400 text-xs font-jakarta text-center">
                        {errorMessage || 'Failed to subscribe. Please try again.'}
                      </p>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
