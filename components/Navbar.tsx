'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ShoppingBag } from 'lucide-react';
import Image from 'next/image';

const navLinks = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '#about' },
  { name: 'Shop', href: '#shop' },
  { name: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('/');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      const sections = ['contact', 'shop', 'about'];
      let current = '/';
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 200) {
            current = `#${id}`;
            break;
          }
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <motion.nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? 'py-3 bg-[#0B0B0C]/85 backdrop-blur-2xl border-b border-white/[0.06] shadow-[0_4px_30px_rgba(0,0,0,0.5)]'
            : 'py-5 bg-transparent'
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="container mx-auto px-4 sm:px-6 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center group relative">
            {/* subtle radial shadow for legibility at top */}
            <div className="absolute -inset-3 rounded-xl bg-black/40 blur-xl opacity-0 group-hover:opacity-60 transition-opacity duration-500 pointer-events-none" />
            <Image
              src="/new-logo.png"
              alt="Dayspring Logo"
              width={200}
              height={56}
              priority
              className="h-11 md:h-14 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.02] relative z-10"
            />
          </Link>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => {
              const isActive =
                activeSection === link.href ||
                (link.href === '/' && activeSection === '/');

              return (
                <Link key={link.name} href={link.href} className="relative group py-2">
                  <span
                    className={`text-[13px] font-semibold uppercase tracking-[0.15em] transition-colors duration-300 font-jakarta ${
                      isActive
                        ? 'text-[#E8822A]'
                        : 'text-white/60 group-hover:text-white'
                    }`}
                  >
                    {link.name}
                  </span>
                  {/* Underline with amber glow */}
                  <span
                    className={`absolute -bottom-0.5 left-0 h-[2px] bg-[#E8822A] rounded-full transition-all duration-300 shadow-[0_0_6px_rgba(232,130,42,0.6)] ${
                      isActive ? 'w-full' : 'w-0 group-hover:w-full'
                    }`}
                  />
                </Link>
              );
            })}

            {/* Shop Now CTA */}
            <motion.a
              href="#shop"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#E8822A] text-[#0B0B0C] font-bold text-[13px] uppercase tracking-[0.12em] shadow-[0_0_20px_rgba(232,130,42,0.25)] hover:shadow-[0_0_30px_rgba(232,130,42,0.4)] transition-all duration-300 font-jakarta"
            >
              <ShoppingBag size={14} />
              Shop Now
            </motion.a>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden relative w-10 h-10 flex items-center justify-center rounded-lg text-white/80 hover:text-white hover:bg-white/10 transition-all"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <AnimatePresence mode="wait">
              {isMobileMenuOpen ? (
                <motion.div
                  key="close"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <X size={22} />
                </motion.div>
              ) : (
                <motion.div
                  key="menu"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <Menu size={22} />
                </motion.div>
              )}
            </AnimatePresence>
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu — full-screen immersive */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 z-30 bg-black/80 backdrop-blur-md md:hidden"
              onClick={() => setIsMobileMenuOpen(false)}
            />

            {/* Menu panel */}
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="fixed top-[68px] left-4 right-4 z-40 overflow-hidden md:hidden"
            >
              <div className="bg-[#141415]/98 backdrop-blur-2xl rounded-2xl border border-white/[0.08] shadow-[0_20px_60px_rgba(0,0,0,0.7)] overflow-hidden">
                {/* Decorative top amber line */}
                <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-[#E8822A] to-transparent opacity-60" />

                <div className="flex flex-col py-3">
                  {navLinks.map((link, index) => {
                    const isActive =
                      activeSection === link.href ||
                      (link.href === '/' && activeSection === '/');

                    return (
                      <motion.div
                        key={link.name}
                        initial={{ opacity: 0, x: -16 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3, delay: index * 0.06 }}
                      >
                        <Link
                          href={link.href}
                          onClick={() => setIsMobileMenuOpen(false)}
                          className={`flex items-center gap-3 px-6 py-4 font-jakarta text-[15px] font-semibold tracking-wide transition-all border-b border-white/[0.04] last:border-0 ${
                            isActive
                              ? 'text-[#E8822A] bg-[#E8822A]/[0.06]'
                              : 'text-white/80 hover:text-white hover:bg-white/[0.04]'
                          }`}
                        >
                          {isActive && (
                            <span className="w-1.5 h-1.5 rounded-full bg-[#E8822A] shadow-[0_0_6px_#E8822A]" />
                          )}
                          {link.name}
                        </Link>
                      </motion.div>
                    );
                  })}

                  {/* Mobile Shop CTA */}
                  <div className="px-6 py-4">
                    <a
                      href="#shop"
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="flex items-center justify-center gap-2 w-full py-3.5 rounded-xl bg-[#E8822A] text-[#0B0B0C] font-bold font-jakarta text-[14px] uppercase tracking-[0.12em] shadow-[0_0_20px_rgba(232,130,42,0.3)]"
                    >
                      <ShoppingBag size={16} />
                      Shop Our Collection
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
