
'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, CheckCircle, Mail } from 'lucide-react';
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
 // Keep success for 5s then reset
 setTimeout(() => setStatus('idle'), 5000);
 }
 }

 return (
  <section className="py-24 bg-[#0B0B0C] relative z-10 border-t border-white/5">
  <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#F97316]/10 via-transparent to-transparent pointer-events-none"></div>
  <div className="container mx-auto px-6 max-w-4xl text-center relative">
  <motion.div
  initial={{ opacity: 0, y: 20 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  className="bg-[#141415]/50 backdrop-blur-md border border-white/10 p-8 rounded-[2rem] md:p-16 shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
  >
 <AnimatePresence mode="wait">
 {status === 'success' ? (
 <motion.div
 key="success-state"
 initial={{ opacity: 0, scale: 0.9 }}
 animate={{ opacity: 1, scale: 1 }}
 exit={{ opacity: 0, scale: 0.9 }}
 className="h-full flex flex-col items-center justify-center py-4 text-center"
 >
 <div className="w-16 h-16 rounded-full bg-green-500/10 flex items-center justify-center text-green-500 mb-6">
 <Mail size={32} />
 </div>
 <h3 className="text-2xl font-bold text-white mb-2">Thanks for subscribing!</h3>
 <p className="text-gray-400 max-w-md mx-auto">Welcome to our community. We're glad to have you aboard.</p>
 </motion.div>
 ) : (
 <motion.div
 key="form-state"
 initial={{ opacity: 0, scale: 0.9 }}
 animate={{ opacity: 1, scale: 1 }}
 exit={{ opacity: 0, scale: 0.9 }}
 >
 <h2 className="text-3xl font-bold text-white mb-4">Join Our Community</h2>
 <p className="text-gray-400 mb-8 max-w-md mx-auto">
 Subscribe to our newsletter for weekly devotionals, new book arrivals, and exclusive offers.
 </p>

  <div className="max-w-xl mx-auto relative mt-10">
  <form
  action={handleNewsletterSubmit}
  className="relative flex items-center w-full"
  >
  <input
  type="email"
  name="email"
  placeholder="Enter your email address..."
  required
  disabled={status === 'loading'}
  className="w-full h-16 rounded-full bg-white/[0.03] border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-[#F97316]/50 focus:bg-white/[0.05] transition-all pl-8 pr-20 text-lg shadow-inner"
  />

  <button
  type="submit"
  disabled={status === 'loading'}
  className="absolute right-2 top-2 bottom-2 w-12 rounded-full flex items-center justify-center text-[#0B0B0C] font-bold shadow-lg z-10 transition-all duration-300 bg-[#F97316] hover:bg-orange-500 disabled:opacity-80 hover:scale-105 hover:shadow-[0_0_20px_rgba(249,115,22,0.4)]"
  >
  {status === 'loading' ? (
  <Loader size={20} className="text-charcoal" />
  ) : (
  <Send size={18} className="text-charcoal translate-x-[-1px] translate-y-[1px]" />
  )}
  </button>
  </form>
 {status === 'error' && (
 <p className="absolute -bottom-12 left-0 right-0 text-red-500 text-[10px] leading-tight text-center px-4">
 {errorMessage || 'Failed to subscribe. Please try again.'}
 </p>
 )}
 </div>
 </motion.div>
 )}
 </AnimatePresence>
 </motion.div>
 </div>
 </section>
 );
}

