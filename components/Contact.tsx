
'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Facebook, Instagram, Twitter, ArrowRight } from 'lucide-react';
import { sendContactMessage } from '@/app/actions';
import Loader from '@/components/ui/Loader';

const contactItems = [
  {
    icon: MapPin,
    label: 'Visit Us',
    value: '123 Faith Street\nSpiritual City, SC 12345',
  },
  {
    icon: Phone,
    label: 'Call Us',
    value: '(555) 123-4567',
  },
  {
    icon: Mail,
    label: 'Email Us',
    value: 'info@dayspringbookstores.com',
  },
];

const socials = [
  { icon: Facebook, href: 'https://facebook.com', label: 'Facebook' },
  { icon: Instagram, href: 'https://instagram.com', label: 'Instagram' },
  { icon: Twitter, href: 'https://twitter.com', label: 'Twitter' },
];

export default function Contact() {
  const [formStatus, setFormStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  async function handleSubmit(formData: FormData) {
    setFormStatus('loading');
    setErrorMessage('');
    const result = await sendContactMessage(formData);

    if (!result.success) {
      setFormStatus('error');
      setErrorMessage(result.message || 'Failed to send message');
      setTimeout(() => setFormStatus('idle'), 5000);
    } else {
      setFormStatus('success');
      setTimeout(() => setFormStatus('idle'), 5000);
    }
  }

  return (
    <section id="contact" className="py-16 sm:py-28 bg-black relative z-10 overflow-hidden">
      {/* Ambient glow */}
      <div
        className="absolute bottom-0 right-0 w-[500px] h-[400px] pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at 80% 80%, rgba(232,130,42,0.06) 0%, transparent 65%)',
        }}
      />

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        {/* Section header */}
        <div className="mb-10 sm:mb-16">
          <span className="inline-block font-jakarta text-[11px] font-semibold uppercase tracking-[0.28em] text-[#E8822A] mb-4 opacity-80">
            ✦ &nbsp;Reach Out
          </span>
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-white">
            We&apos;re Here For You
          </h2>
        </div>

        <div className="flex flex-col lg:flex-row gap-10 lg:gap-16">

          {/* ── Contact Info ── */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:w-[38%]"
          >
            <p className="font-jakarta text-[#F4F1EA]/45 mb-10 leading-relaxed font-light">
              Have a question or want to learn more? Our team would love to hear from you.
            </p>

            <div className="space-y-5">
              {contactItems.map((item, index) => (
                <motion.div
                  key={index}
                  className="flex items-start gap-4 p-5 rounded-2xl border border-white/[0.06] bg-white/[0.02] hover:bg-white/[0.04] hover:border-[#E8822A]/20 transition-all duration-300 group cursor-default"
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -2 }}
                >
                  <div className="p-3 rounded-xl bg-[#E8822A]/10 border border-[#E8822A]/15 text-[#E8822A] group-hover:bg-[#E8822A]/18 transition-colors duration-300 flex-shrink-0">
                    <item.icon size={18} />
                  </div>
                  <div>
                    <strong className="block font-jakarta text-white font-semibold text-sm mb-1">
                      {item.label}
                    </strong>
                    <p className="text-[#F4F1EA]/45 text-sm font-light leading-relaxed whitespace-pre-line">
                      {item.value}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Social links */}
            <div className="mt-10">
              <h4 className="font-jakarta text-white font-semibold text-sm mb-5 uppercase tracking-[0.15em]">
                Follow Us
              </h4>
              <div className="flex gap-3">
                {socials.map((s, i) => (
                  <a
                    key={i}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="p-3.5 rounded-full bg-white/[0.04] border border-white/[0.07] text-[#F4F1EA]/40 hover:text-[#E8822A] hover:border-[#E8822A]/30 hover:bg-[#E8822A]/05 transition-all duration-300"
                  >
                    <s.icon size={17} />
                  </a>
                ))}
                {/* WhatsApp */}
                <a
                  href="https://whatsapp.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  className="p-3.5 rounded-full bg-white/[0.04] border border-white/[0.07] text-[#F4F1EA]/40 hover:text-[#E8822A] hover:border-[#E8822A]/30 hover:bg-[#E8822A]/05 transition-all duration-300"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3 21l1.65-3.8C3.55 15.63 3 13.62 3 11.5 3 6.81 6.81 3 11.5 3 16.19 3 20 6.81 20 11.5c0 4.69-3.81 8.5-8.5 8.5-2.12 0-4.13-.55-5.7-1.65L3 21z" />
                  </svg>
                </a>
              </div>
            </div>
          </motion.div>

          {/* ── Contact Form ── */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:w-[62%]"
          >
            <div className="bg-[#141415]/90 backdrop-blur-sm border border-white/[0.08] p-5 sm:p-8 md:p-12 rounded-2xl sm:rounded-[2rem] shadow-2xl">
              {formStatus === 'success' ? (
                <div className="h-full flex flex-col items-center justify-center py-20 text-center">
                  <div className="w-16 h-16 rounded-full bg-green-500/10 border border-green-500/20 flex items-center justify-center text-green-400 mb-6">
                    <Mail size={32} />
                  </div>
                  <h3 className="font-display text-3xl font-bold text-white mb-2">Message Sent!</h3>
                  <p className="text-[#F4F1EA]/45 font-jakarta font-light">
                    We&apos;ll get back to you as soon as possible.
                  </p>
                </div>
              ) : formStatus === 'error' ? (
                <div className="h-full flex flex-col items-center justify-center py-20 text-center">
                  <div className="w-16 h-16 rounded-full bg-red-500/10 flex items-center justify-center text-red-400 mb-6 border border-red-500/20">
                    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" />
                    </svg>
                  </div>
                  <h3 className="font-display text-2xl font-bold text-white mb-2">Message Failed</h3>
                  <p className="text-red-400 max-w-sm mt-2 font-jakarta font-light">{errorMessage}</p>
                  <button
                    onClick={() => setFormStatus('idle')}
                    className="mt-6 px-6 py-2.5 bg-white/5 hover:bg-white/10 rounded-xl text-white font-medium font-jakarta transition-colors border border-white/10"
                  >
                    Try Again
                  </button>
                </div>
              ) : (
                <form action={handleSubmit} className="space-y-5">
                  <div className="grid md:grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <label className="font-jakarta text-[11px] font-semibold text-[#F4F1EA]/50 uppercase tracking-[0.2em]">
                        Name
                      </label>
                      <input
                        type="text"
                        name="name"
                        placeholder="Your Name"
                        required
                        className="w-full bg-white/[0.03] border border-white/[0.08] rounded-xl p-4 text-white font-jakarta text-sm placeholder-white/20 transition-all input-amber-glow shadow-inner"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="font-jakarta text-[11px] font-semibold text-[#F4F1EA]/50 uppercase tracking-[0.2em]">
                        Email
                      </label>
                      <input
                        type="email"
                        name="email"
                        placeholder="Your Email"
                        required
                        className="w-full bg-white/[0.03] border border-white/[0.08] rounded-xl p-4 text-white font-jakarta text-sm placeholder-white/20 transition-all input-amber-glow shadow-inner"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="font-jakarta text-[11px] font-semibold text-[#F4F1EA]/50 uppercase tracking-[0.2em]">
                      Message
                    </label>
                    <textarea
                      name="message"
                      rows={5}
                      placeholder="How can we help you today?"
                      required
                      className="w-full bg-white/[0.03] border border-white/[0.08] rounded-xl p-4 text-white font-jakarta text-sm placeholder-white/20 transition-all input-amber-glow shadow-inner resize-none"
                    />
                  </div>

                  {/* Narrower, centered CTA button with arrow */}
                  <div className="flex justify-center pt-2">
                    <button
                      type="submit"
                      disabled={formStatus === 'loading'}
                      className="inline-flex items-center gap-3 px-10 py-4 rounded-xl bg-[#E8822A] text-[#0B0B0C] font-bold font-jakarta text-sm uppercase tracking-[0.12em] hover:bg-[#D4A853] hover:shadow-[0_0_30px_rgba(232,130,42,0.35)] transition-all duration-300 disabled:opacity-50 group"
                    >
                      {formStatus === 'loading' ? (
                        <Loader size={22} className="text-[#0B0B0C]" />
                      ) : (
                        <>
                          Send Message
                          <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
