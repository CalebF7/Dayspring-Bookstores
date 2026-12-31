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
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'py-3 bg-[#0B0B0C]/85 backdrop-blur-xl border-b border-white/[0.06]'
            : 'py-5 bg-gradient-to-b from-[#0B0B0C]/80 to-transparent'
        }`}
      >
        <div className="container mx-auto px-4 sm:px-6 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center group">
            <Image
              src="/new-logo.png"
              alt="Dayspring Logo"
              width={200}
              height={56}
              priority
              className="h-10 md:h-12 w-auto object-contain transition-opacity duration-300 group-hover:opacity-90"
            />
          </Link>

          {/* Desktop Links */}
          <nav className="hidden md:flex items-center gap-8" aria-label="Primary Navigation">
            {navLinks.map((link) => {
              const isActive =
                activeSection === link.href ||
                (link.href === '/' && activeSection === '/');

              return (
                <Link key={link.name} href={link.href} className="relative group py-2">
                  <span
                    className={`text-xs font-medium uppercase tracking-[0.16em] transition-colors duration-200 font-sans ${
                      isActive
                        ? 'text-[#E8822A]'
                        : 'text-[#F4F1EA]/70 group-hover:text-[#F4F1EA]'
                    }`}
                  >
                    {link.name}
                  </span>
                  <span
                    className={`absolute bottom-0 left-0 h-px bg-[#E8822A] transition-all duration-300 ${
                      isActive ? 'w-full' : 'w-0 group-hover:w-full'
                    }`}
                  />
                </Link>
              );
            })}

            {/* Shop Now CTA */}
            <a
              href="#shop"
              className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#E8822A] hover:bg-[#D4A853] text-[#0B0B0C] font-semibold text-xs uppercase tracking-[0.12em] transition-all duration-200 active:scale-[0.98] font-sans"
            >
              <ShoppingBag size={14} />
              Shop Now
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden relative w-10 h-10 flex items-center justify-center rounded-lg text-[#F4F1EA]/80 hover:text-[#F4F1EA] hover:bg-white/[0.06] transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-30 bg-black/75 backdrop-blur-sm md:hidden"
              onClick={() => setIsMobileMenuOpen(false)}
            />

            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="fixed top-[68px] left-4 right-4 z-40 overflow-hidden md:hidden"
            >
              <div className="bg-[#161618] rounded-2xl border border-white/[0.08] shadow-2xl overflow-hidden">
                <div className="flex flex-col py-2">
                  {navLinks.map((link) => {
                    const isActive =
                      activeSection === link.href ||
                      (link.href === '/' && activeSection === '/');

                    return (
                      <Link
                        key={link.name}
                        href={link.href}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className={`flex items-center justify-between px-6 py-4 font-sans text-sm font-medium tracking-wide transition-colors border-b border-white/[0.05] last:border-0 ${
                          isActive
                            ? 'text-[#E8822A] bg-[#E8822A]/[0.06]'
                            : 'text-[#F4F1EA]/80 hover:text-[#F4F1EA] hover:bg-white/[0.04]'
                        }`}
                      >
                        {link.name}
                        {isActive && (
                          <span className="w-1.5 h-1.5 rounded-full bg-[#E8822A]" />
                        )}
                      </Link>
                    );
                  })}

                  <div className="px-6 py-4">
                    <a
                      href="#shop"
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="flex items-center justify-center gap-2 w-full py-3.5 rounded-full bg-[#E8822A] hover:bg-[#D4A853] text-[#0B0B0C] font-semibold font-sans text-xs uppercase tracking-[0.14em] transition-colors"
                    >
                      <ShoppingBag size={15} />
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
