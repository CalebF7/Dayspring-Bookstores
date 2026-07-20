
'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Facebook, Instagram, Twitter } from 'lucide-react';
import { sendContactMessage } from '@/app/actions';
import Loader from '@/components/ui/Loader';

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
            // Keep success for 5s then reset
            setTimeout(() => setFormStatus('idle'), 5000);
        }
    }

    return (
        <section id="contact" className="py-24 bg-black relative z-10">
            <div className="container mx-auto px-6">
                <div className="flex flex-col lg:flex-row gap-16">

                    {/* Contact Info */}
                    <div className="lg:w-1/3">
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            <h2 className="text-3xl font-bold text-white mb-6">Get In Touch</h2>
                            <p className="text-gray-400 mb-10 leading-relaxed">
                                Have a question or want to learn more? We&apos;d love to hear from you!
                            </p>

                            <div className="space-y-8">
                                <div className="flex items-start gap-4">
                                    <div className="p-3 rounded-lg bg-surface border border-white/5 text-amber">
                                        <MapPin size={20} />
                                    </div>
                                    <div>
                                        <strong className="block text-white mb-1">Visit Us</strong>
                                        <p className="text-gray-400 text-sm">123 Faith Street<br />Spiritual City, SC 12345</p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4">
                                    <div className="p-3 rounded-lg bg-surface border border-white/5 text-amber">
                                        <Phone size={20} />
                                    </div>
                                    <div>
                                        <strong className="block text-white mb-1">Call Us</strong>
                                        <p className="text-gray-400 text-sm">(555) 123-4567</p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4">
                                    <div className="p-3 rounded-lg bg-surface border border-white/5 text-amber">
                                        <Mail size={20} />
                                    </div>
                                    <div>
                                        <strong className="block text-white mb-1">Email Us</strong>
                                        <p className="text-gray-400 text-sm">info@dayspringbookstores.com</p>
                                    </div>
                                </div>
                            </div>

                            <div className="mt-12">
                                <h3 className="text-white font-semibold mb-6">Follow Us</h3>
                                <div className="flex gap-4">
                                    <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="p-4 md:p-3 rounded-full bg-surface border border-white/5 text-gray-400 hover:text-[#C5A059] hover:border-[#C5A059]/30 transition-all">
                                        <Facebook size={18} />
                                    </a>
                                    <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="p-4 md:p-3 rounded-full bg-surface border border-white/5 text-gray-400 hover:text-[#C5A059] hover:border-[#C5A059]/30 transition-all">
                                        <Instagram size={18} />
                                    </a>
                                    <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="p-4 md:p-3 rounded-full bg-surface border border-white/5 text-gray-400 hover:text-[#C5A059] hover:border-[#C5A059]/30 transition-all">
                                        <Twitter size={18} />
                                    </a>
                                    {/* WhatsApp */}
                                    <a href="https://whatsapp.com" target="_blank" rel="noopener noreferrer" className="p-4 md:p-3 rounded-full bg-surface border border-white/5 text-gray-400 hover:text-[#C5A059] hover:border-[#C5A059]/30 transition-all">
                                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                            <path d="M3 21l1.65-3.8C3.55 15.63 3 13.62 3 11.5 3 6.81 6.81 3 11.5 3 16.19 3 20 6.81 20 11.5c0 4.69-3.81 8.5-8.5 8.5-2.12 0-4.13-.55-5.7-1.65L3 21z" />
                                        </svg>
                                    </a>
                                </div>
                            </div>
                        </motion.div>
                    </div>

                    {/* Contact Form */}
                    <div className="lg:w-2/3">
                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="bg-[#141415]/80 backdrop-blur-sm border border-white/10 p-8 md:p-12 rounded-[2rem] shadow-2xl"
                        >
                            {formStatus === 'success' ? (
                                <div className="h-full flex flex-col items-center justify-center py-20 text-center">
                                    <div className="w-16 h-16 rounded-full bg-green-500/10 flex items-center justify-center text-green-500 mb-6 border border-green-500/20">
                                        <Mail size={32} />
                                    </div>
                                    <h3 className="text-2xl font-bold text-white mb-2">Message Sent!</h3>
                                    <p className="text-gray-400">We&apos;ll get back to you as soon as possible.</p>
                                </div>
                            ) : formStatus === 'error' ? (
                                <div className="h-full flex flex-col items-center justify-center py-20 text-center">
                                    <div className="w-16 h-16 rounded-full bg-red-500/10 flex items-center justify-center text-red-500 mb-6 border border-red-500/20">
                                        <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>
                                    </div>
                                    <h3 className="text-2xl font-bold text-white mb-2">Message Failed</h3>
                                    <p className="text-red-400 max-w-sm mt-2">{errorMessage}</p>
                                    <button onClick={() => setFormStatus('idle')} className="mt-6 px-6 py-2 bg-white/5 hover:bg-white/10 rounded-lg text-white font-medium transition-colors border border-white/10">Try Again</button>
                                </div>
                            ) : (
                                <form action={handleSubmit} className="space-y-6">
                                    <div className="grid md:grid-cols-2 gap-6">
                                        <div className="space-y-2">
                                            <label className="text-sm font-semibold text-gray-300 uppercase tracking-wide">Name</label>
                                            <input type="text" name="name" placeholder="Your Name" required className="w-full bg-white/[0.03] border border-white/10 rounded-xl p-4 text-white focus:border-[#F97316]/50 focus:bg-white/[0.05] focus:outline-none transition-all placeholder-gray-600 shadow-inner" />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-sm font-semibold text-gray-300 uppercase tracking-wide">Email</label>
                                            <input type="email" name="email" placeholder="Your Email" required className="w-full bg-white/[0.03] border border-white/10 rounded-xl p-4 text-white focus:border-[#F97316]/50 focus:bg-white/[0.05] focus:outline-none transition-all placeholder-gray-600 shadow-inner" />
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-sm font-semibold text-gray-300 uppercase tracking-wide">Message</label>
                                        <textarea name="message" rows={5} placeholder="How can we help you today?" required className="w-full bg-white/[0.03] border border-white/10 rounded-xl p-4 text-white focus:border-[#F97316]/50 focus:bg-white/[0.05] focus:outline-none transition-all placeholder-gray-600 shadow-inner resize-none"></textarea>
                                    </div>

                                    <button type="submit" disabled={formStatus === 'loading'} className="w-full h-14 flex items-center justify-center rounded-xl bg-[#F97316] text-[#0B0B0C] font-bold text-lg hover:bg-orange-500 hover:shadow-[0_0_20px_rgba(249,115,22,0.3)] transition-all duration-300 disabled:opacity-50 mt-4">
                                        {formStatus === 'loading' ? <Loader size={24} className="text-[#0B0B0C]" /> : 'Send Message'}
                                    </button>
                                </form>
                            )}
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
}
