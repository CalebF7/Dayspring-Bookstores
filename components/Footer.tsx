import Image from 'next/image';
import Link from 'next/link';

const quickLinks = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '#about' },
  { name: 'Shop', href: '#shop' },
  { name: 'Contact', href: '#contact' },
];

const contactInfo = [
  { label: 'Email', value: 'info@dayspringbookstores.com' },
  { label: 'Phone', value: '(555) 123-4567' },
  { label: 'Address', value: '123 Faith Street, SC 12345' },
];

const socials = [
  {
    label: 'Facebook',
    href: 'https://facebook.com',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    ),
  },
  {
    label: 'Instagram',
    href: 'https://instagram.com',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
      </svg>
    ),
  },
  {
    label: 'Twitter',
    href: 'https://twitter.com',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
      </svg>
    ),
  },
  {
    label: 'WhatsApp',
    href: 'https://whatsapp.com',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 21l1.65-3.8C3.55 15.63 3 13.62 3 11.5 3 6.81 6.81 3 11.5 3 16.19 3 20 6.81 20 11.5c0 4.69-3.81 8.5-8.5 8.5-2.12 0-4.13-.55-5.7-1.65L3 21z" />
      </svg>
    ),
  },
];

export default function Footer() {
  return (
    <footer className="relative bg-[#0B0B0C] overflow-hidden">
      <div className="editorial-rule" />

      <div className="container mx-auto px-4 sm:px-6 pt-14 sm:pt-16 pb-8 sm:pb-10 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 sm:gap-12 mb-12 sm:mb-14">
          {/* Col 1 — Brand */}
          <div>
            <div className="mb-5">
              <Image
                src="/new-logo.png"
                alt="Dayspring Logo"
                width={160}
                height={44}
                className="h-10 w-auto object-contain opacity-90"
              />
            </div>
            <p className="font-sans text-[#9E9A90] text-sm font-light leading-relaxed mb-5">
              Faith-driven books that illuminate paths, transform lives, and deepen your walk with God.
            </p>
            <p className="font-sans text-[11px] uppercase tracking-[0.22em] text-[#E8822A]/80 font-medium">
              Illuminating paths since 2011
            </p>
          </div>

          {/* Col 2 — Quick Links */}
          <div>
            <h4 className="font-sans font-semibold text-[#F4F1EA] text-xs uppercase tracking-[0.2em] mb-5">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="font-sans text-[#9E9A90] text-sm font-light hover:text-[#E8822A] transition-colors duration-200 inline-block"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3 — Contact */}
          <div>
            <h4 className="font-sans font-semibold text-[#F4F1EA] text-xs uppercase tracking-[0.2em] mb-5">
              Contact
            </h4>
            <ul className="space-y-3">
              {contactInfo.map((item) => (
                <li key={item.label}>
                  <span className="font-sans text-[10px] uppercase tracking-[0.16em] text-[#E8822A]/80 font-medium block mb-0.5">
                    {item.label}
                  </span>
                  <span className="font-sans text-[#9E9A90] text-sm font-light">
                    {item.value}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4 — Social */}
          <div>
            <h4 className="font-sans font-semibold text-[#F4F1EA] text-xs uppercase tracking-[0.2em] mb-5">
              Follow Us
            </h4>
            <div className="grid grid-cols-2 gap-3">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 p-3 rounded-xl bg-[#161618] border border-white/[0.07] text-[#9E9A90] hover:text-[#E8822A] hover:border-[#E8822A]/35 transition-colors duration-200 font-sans text-xs font-medium"
                >
                  {s.icon}
                  {s.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/[0.06] pt-7 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="font-sans text-[#9E9A90]/70 text-xs font-light">
            &copy; {new Date().getFullYear()} Dayspring Christian Bookstores. All Rights Reserved.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="font-sans text-[#9E9A90]/70 text-xs hover:text-[#E8822A] transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="font-sans text-[#9E9A90]/70 text-xs hover:text-[#E8822A] transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
