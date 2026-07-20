
'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { BookOpen, Headphones, Heart } from 'lucide-react';
import { AboutContent } from '@/lib/insforge';

const features = [
 { icon: BookOpen, title: 'Wide Selection', description: 'Thousands of titles across all categories' },
 { icon: Headphones, title: 'Good Customer Service', description: 'Dedicated support for all your needs' },
 { icon: Heart, title: 'Curated Quality', description: 'Hand-picked books that inspire and uplift' },
];

const DEFAULT_IMAGE = 'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&q=80&w=800';
const DEFAULT_CAPTION = 'Your Journey Starts Here';

interface AboutProps {
 initialContent?: AboutContent | null;
}

export default function About({ initialContent }: AboutProps) {
 const displayImage = initialContent?.imageUrl || DEFAULT_IMAGE;
 const displayCaption = initialContent?.caption || DEFAULT_CAPTION;

 return (
  <section id="about" className="py-24 bg-surface/30 relative overflow-hidden">
    <div className="container mx-auto px-6">
      <div className="flex flex-col-reverse lg:flex-row items-center justify-between gap-16 lg:gap-20">
        
        {/* Text Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8 }}
          className="w-full lg:w-1/2"
        >
          <div className="mb-10">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              Welcome to <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F97316] to-orange-400">
                Dayspring
              </span>
            </h2>
            <p className="text-xl md:text-2xl text-white/90 mb-6 font-light leading-relaxed">
              Your trusted source for faith-based literature and spiritual resources.
            </p>
            <p className="text-gray-400 leading-relaxed text-lg">
              For over 15 years, Dayspring Bookstores has been illuminating paths and inspiring hearts through carefully curated collections of Bibles, devotionals, children&apos;s books, and spiritual guides. We believe that every book we offer has the power to transform lives and deepen faith.
            </p>
          </div>

          <div className="grid gap-8">
            {features.map((feature, index) => (
              <div key={index} className="flex items-start gap-5 group">
                <div className="p-4 rounded-xl bg-[#F97316]/10 text-[#F97316] border border-[#F97316]/20 group-hover:bg-[#F97316]/20 transition-colors duration-300">
                  <feature.icon size={28} />
                </div>
                <div>
                  <h3 className="text-white text-lg font-bold mb-1 tracking-wide">{feature.title}</h3>
                  <p className="text-gray-400 text-base leading-relaxed">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Image Content */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8 }}
          className="w-full lg:w-1/2 relative"
        >
          <div className="aspect-[4/3] md:aspect-[4/5] lg:aspect-square rounded-[2rem] overflow-hidden relative border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.5)] group">
            <Image
              src={displayImage}
              alt="About Dayspring"
              fill
              className="object-cover transition-transform duration-1000 group-hover:scale-105 opacity-90"
            />
            {/* Dark gradient overlay for text readability */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent"></div>

            <div className="absolute bottom-8 left-8 right-8">
              <div className="bg-black/40 backdrop-blur-md border border-white/10 p-6 md:p-8 rounded-2xl shadow-xl transform translate-y-2 group-hover:translate-y-0 transition-all duration-500">
                <p className="text-white font-medium text-lg md:text-xl italic leading-relaxed">
                  &quot;{displayCaption}&quot;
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
