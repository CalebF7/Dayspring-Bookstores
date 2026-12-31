'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, CheckCircle } from 'lucide-react';
import { subscribeToNewsletter } from '@/app/actions';
import Loader from '@/components/ui/Loader';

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
    <section className="py-20 sm:py-28 relative z-10 overflow-hidden bg-[#0B0B0C] border-t border-white/[0.06]">
      <div className="container mx-auto px-4 sm:px-6 max-w-4xl text-center relative">
        <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden border border-white/[0.08] bg-[#161618] p-7 sm:p-12 md:p-16">
          <div className="editorial-rule absolute top-0 left-0 right-0" />

          <AnimatePresence mode="wait">
            {status === 'success' ? (
              <motion.div
                key="success-state"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                className="flex flex-col items-center justify-center py-6 text-center"
              >
                <div className="w-14 h-14 rounded-full bg-green-500/10 border border-green-500/20 flex items-center justify-center text-green-400 mb-5">
                  <CheckCircle size={28} />
                </div>
                <h3 className="font-display text-3xl font-semibold text-[#F4F1EA] mb-2">
                  You&apos;re In!
                </h3>
                <p className="text-[#9E9A90] font-sans font-light text-sm sm:text-base max-w-sm mx-auto">
                  Welcome to our community of faith-driven readers. Weekly light, delivered.
                </p>
              </motion.div>
            ) : (
              <motion.div
                key="form-state"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <div className="flex items-center justify-center gap-3 mb-4">
                  <span className="h-px w-6 bg-[#E8822A]/40" />
                  <span className="font-sans text-[11px] font-medium uppercase tracking-[0.24em] text-[#E8822A]">
                    04 &mdash; Weekly Light
                  </span>
                  <span className="h-px w-6 bg-[#E8822A]/40" />
                </div>

                <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold text-[#F4F1EA] mb-3 sm:mb-4">
                  Receive Weekly Light
                </h2>
                <p className="font-sans text-[#9E9A90] font-light text-sm sm:text-base mb-8 max-w-md mx-auto leading-relaxed">
                  Devotionals, new arrivals, and curated reading picks &mdash; delivered every week to nourish your faith.
                </p>

                <div className="max-w-lg mx-auto relative">
                  <form
                    action={handleNewsletterSubmit}
                    className="relative flex flex-col sm:flex-row items-stretch sm:items-center w-full gap-3"
                  >
                    <input
                      type="email"
                      name="email"
                      placeholder="Enter your email address..."
                      required
                      disabled={status === 'loading'}
                      className="w-full sm:flex-1 h-12 sm:h-13 rounded-full bg-[#0B0B0C] border border-white/[0.1] text-[#F4F1EA] placeholder-[#9E9A90]/50 focus:outline-none focus:border-[#E8822A]/60 transition-colors pl-5 sm:pl-6 pr-4 font-sans text-sm"
                    />
                    <button
                      type="submit"
                      disabled={status === 'loading'}
                      className="w-full sm:w-auto flex-shrink-0 h-12 sm:h-13 px-7 rounded-full flex items-center justify-center gap-2 text-[#0B0B0C] font-semibold font-sans text-xs uppercase tracking-[0.12em] transition-all duration-200 bg-[#E8822A] hover:bg-[#D4A853] disabled:opacity-70 active:scale-[0.98] whitespace-nowrap"
                    >
                      {status === 'loading' ? (
                        <Loader size={18} className="text-[#0B0B0C]" />
                      ) : (
                        <>
                          Subscribe Free
                          <ArrowRight size={15} />
                        </>
                      )}
                    </button>
                  </form>

                  {status === 'error' && (
                    <p className="mt-4 text-red-400 text-xs font-sans text-center">
                      {errorMessage || 'Failed to subscribe. Please try again.'}
                    </p>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
