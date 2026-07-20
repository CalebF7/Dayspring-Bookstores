export default function Footer() {
 return (
  <footer className="pt-16 pb-8 bg-[#0B0B0C] relative">
  <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
  <div className="container mx-auto px-6 text-center">
  <div className="mb-6 flex items-center justify-center gap-2">
  <span className="text-[#F97316] font-bold text-xl tracking-wide">Dayspring</span>
  </div>
  <div className="flex flex-col md:flex-row items-center justify-center gap-4 text-gray-500 text-sm">
  <p>&copy; {new Date().getFullYear()} Dayspring Christian Bookstores.</p>
  <span className="hidden md:inline text-white/10">|</span>
  <p>All Rights Reserved.</p>
  </div>
  <p className="mt-4 text-xs text-gray-600 uppercase tracking-widest font-semibold">Illuminating paths since 2011.</p>
  </div>
  </footer>
 );
}
