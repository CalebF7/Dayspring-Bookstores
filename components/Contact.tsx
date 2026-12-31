'use client';

import { useState } from 'react';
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
    <section id="contact" className="py-20 sm:py-28 bg-[#0B0B0C] relative z-10 overflow-hidden border-t border-white/[0.06]">
      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        {/* Section header */}
        <div className="mb-12 sm:mb-16">
          <div className="flex items-center gap-3 mb-4">
            <span className="font-sans text-[11px] font-medium uppercase tracking-[0.24em] text-[#E8822A]">
              05 &mdash; Reach Out
            </span>
            <span className="h-px flex-1 max-w-[64px] bg-[#E8822A]/30" />
          </div>
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-semibold text-[#F4F1EA]">
            We&apos;re Here For You
          </h2>
        </div>

        <div className="flex flex-col lg:flex-row gap-10 lg:gap-16">
          {/* Contact Info */}
          <div className="lg:w-[38%]">
            <p className="font-sans text-[#9E9A90] mb-8 leading-relaxed font-light text-sm sm:text-base">
              Have a question or want to learn more? Our team would love to hear from you.
            </p>

            <div className="space-y-4">
              {contactItems.map((item) => (
                <div
                  key={item.label}
                  className="flex items-start gap-4 p-5 rounded-2xl border border-white/[0.07] bg-[#161618] hover:border-[#E8822A]/30 transition-colors duration-200"
                >
                  <div className="w-10 h-10 rounded-lg bg-[#0B0B0C] border border-white/[0.08] text-[#E8822A] flex items-center justify-center flex-shrink-0">
                    <item.icon size={17} />
                  </div>
                  <div>
                    <strong className="block font-sans text-[#F4F1EA] font-medium text-sm mb-1">
                      {item.label}
                    </strong>
                    <p className="text-[#9E9A90] text-sm font-light leading-relaxed whitespace-pre-line font-sans">
                      {item.value}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Social links */}
            <div className="mt-10">
              <h4 className="font-sans text-[#F4F1EA] font-medium text-xs mb-4 uppercase tracking-[0.18em]">
                Follow Us
              </h4>
              <div className="flex gap-3">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="w-10 h-10 rounded-full bg-[#161618] border border-white/[0.08] text-[#9E9A90] hover:text-[#E8822A] hover:border-[#E8822A]/40 flex items-center justify-center transition-colors duration-200"
                  >
                    <s.icon size={16} />
                  </a>
                ))}
                <a
                  href="https://whatsapp.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  className="w-10 h-10 rounded-full bg-[#161618] border border-white/[0.08] text-[#9E9A90] hover:text-[#E8822A] hover:border-[#E8822A]/40 flex items-center justify-center transition-colors duration-200"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3 21l1.65-3.8C3.55 15.63 3 13.62 3 11.5 3 6.81 6.81 3 11.5 3 16.19 3 20 6.81 20 11.5c0 4.69-3.81 8.5-8.5 8.5-2.12 0-4.13-.55-5.7-1.65L3 21z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:w-[62%]">
            <div className="bg-[#161618] border border-white/[0.08] p-6 sm:p-10 md:p-12 rounded-2xl sm:rounded-3xl">
              {formStatus === 'success' ? (
                <div className="h-full flex flex-col items-center justify-center py-16 text-center">
                  <div className="w-14 h-14 rounded-full bg-green-500/10 border border-green-500/20 flex items-center justify-center text-green-400 mb-5">
                    <Mail size={26} />
                  </div>
                  <h3 className="font-display text-3xl font-semibold text-[#F4F1EA] mb-2">
                    Message Sent!
                  </h3>
                  <p className="text-[#9E9A90] font-sans font-light text-sm">
                    We&apos;ll get back to you as soon as possible.
                  </p>
                </div>
              ) : formStatus === 'error' ? (
                <div className="h-full flex flex-col items-center justify-center py-16 text-center">
                  <div className="w-14 h-14 rounded-full bg-red-500/10 flex items-center justify-center text-red-400 mb-5 border border-red-500/20">
                    <svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" />
                    </svg>
                  </div>
                  <h3 className="font-display text-2xl font-semibold text-[#F4F1EA] mb-2">
                    Message Failed
                  </h3>
                  <p className="text-red-400 max-w-sm mt-1 font-sans text-sm font-light">
                    {errorMessage}
                  </p>
                  <button
                    onClick={() => setFormStatus('idle')}
                    className="mt-6 px-6 py-2.5 bg-[#0B0B0C] hover:bg-white/[0.06] rounded-full text-[#F4F1EA] text-xs font-medium uppercase tracking-[0.12em] font-sans transition-colors border border-white/10"
                  >
                    Try Again
                  </button>
                </div>
              ) : (
                <form action={handleSubmit} className="space-y-5">
                  <div className="grid md:grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <label className="block font-sans text-[11px] font-medium text-[#9E9A90] uppercase tracking-[0.18em]">
                        Name
                      </label>
                      <input
                        type="text"
                        name="name"
                        placeholder="Your Name"
                        required
                        className="w-full bg-[#0B0B0C] border border-white/[0.1] rounded-xl p-4 text-[#F4F1EA] font-sans text-sm placeholder-[#9E9A90]/40 focus:outline-none focus:border-[#E8822A]/60 transition-colors"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="block font-sans text-[11px] font-medium text-[#9E9A90] uppercase tracking-[0.18em]">
                        Email
                      </label>
                      <input
                        type="email"
                        name="email"
                        placeholder="Your Email"
                        required
                        className="w-full bg-[#0B0B0C] border border-white/[0.1] rounded-xl p-4 text-[#F4F1EA] font-sans text-sm placeholder-[#9E9A90]/40 focus:outline-none focus:border-[#E8822A]/60 transition-colors"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="block font-sans text-[11px] font-medium text-[#9E9A90] uppercase tracking-[0.18em]">
                      Message
                    </label>
                    <textarea
                      name="message"
                      rows={5}
                      placeholder="How can we help you today?"
                      required
                      className="w-full bg-[#0B0B0C] border border-white/[0.1] rounded-xl p-4 text-[#F4F1EA] font-sans text-sm placeholder-[#9E9A90]/40 focus:outline-none focus:border-[#E8822A]/60 transition-colors resize-none"
                    />
                  </div>

                  <div className="flex justify-end pt-2">
                    <button
                      type="submit"
                      disabled={formStatus === 'loading'}
                      className="inline-flex items-center gap-2.5 px-8 py-3.5 rounded-full bg-[#E8822A] hover:bg-[#D4A853] text-[#0B0B0C] font-semibold font-sans text-xs uppercase tracking-[0.12em] transition-all duration-200 disabled:opacity-50 active:scale-[0.98] group"
                    >
                      {formStatus === 'loading' ? (
                        <Loader size={18} className="text-[#0B0B0C]" />
                      ) : (
                        <>
                          Send Message
                          <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
