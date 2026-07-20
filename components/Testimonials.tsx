'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { insforge, Testimonial } from '@/lib/insforge';
import Loader from '@/components/ui/Loader';
import { User } from 'lucide-react';

export default function Testimonials() {
 const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
 const [loading, setLoading] = useState(true);

 useEffect(() => {
 async function fetchTestimonials() {
 try {
 const { data, error } = await insforge.database.from('testimonials').select('*');
 if (error) {
 console.error('Error fetching testimonials:', error);
 } else if (data) {
 setTestimonials(data as Testimonial[]);
 }
 } catch (err) {
 console.error('Unexpected error fetching testimonials:', err);
 } finally {
 setLoading(false);
 }
 }
 fetchTestimonials();
 }, []);

 // Create a base set of testimonials that is long enough for smooth scrolling
 let baseSet = [...testimonials];
 if (testimonials.length > 0) {
 while (baseSet.length < 6) {
 baseSet = [...baseSet, ...testimonials];
 }
 }

 // Duplicate the base set for seamless infinite scroll
 // We use animate-scroll-reverse for Left-to-Right movement as requested
 const displayTestimonials = [...baseSet, ...baseSet];

 return (
 <section className="py-24 bg-black relative z-10 overflow-hidden">
 <div className="container mx-auto px-6 mb-16 text-center">
 <motion.div
 initial={{ opacity: 0, y: 20 }}
 whileInView={{ opacity: 1, y: 0 }}
 viewport={{ once: true }}
 >
 <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">What Our Readers Say</h2>
 <div className="h-1 w-20 bg-amber mx-auto rounded-full" />
 </motion.div>
 </div>

 {loading ? (
 <Loader className="h-48" />
 ) : testimonials.length > 0 ? (
 <div className="relative w-full overflow-hidden group">
 {/* Gradients for smooth fade on edges */}
 <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-background to-transparent z-10" />
 <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-background to-transparent z-10" />

 <div
 className="flex gap-8 w-max animate-scroll hover:[animation-play-state:paused]"
 >
 {displayTestimonials.map((t, index) => (
  <div
  key={index}
  className="w-[350px] md:w-[450px] bg-[#141415]/80 backdrop-blur-sm border border-white/10 p-8 rounded-2xl relative hover:bg-white/[0.05] hover:border-[#F97316]/30 transition-all duration-300 flex-shrink-0"
  >
  <div className="flex gap-1 mb-6">
  {[...Array(5)].map((_, i) => (
  <svg key={i} className={`w-4 h-4 ${i < (t.rating || 5) ? 'text-[#F97316]' : 'text-white/20'}`} fill="currentColor" viewBox="0 0 20 20">
  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
  </svg>
  ))}
  </div>
  <p className="text-gray-300 mb-8 relative z-10 leading-relaxed italic text-base">
  "{t.text}"
  </p>
  <div className="flex items-center gap-4">
  <div className="w-12 h-12 rounded-full bg-white/10 border border-white/5 flex items-center justify-center text-white/50">
  <User size={24} />
  </div>
  <div>
  <strong className="block text-white font-bold">{t.author}</strong>
  <span className="text-xs text-[#F97316] uppercase tracking-[0.1em] font-semibold">{t.role}</span>
  </div>
  </div>
  </div>
 ))}
 </div>
 </div>
 ) : (
 <div className="text-center text-gray-600">
 <p>No testimonials available at the moment.</p>
 </div>
 )}
 </section>
 );
}
