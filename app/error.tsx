'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { RefreshCw, Home, AlertTriangle } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Error({
 error,
 reset,
}: {
 error: Error & { digest?: string };
 reset: () => void;
}) {
 useEffect(() => {
 // Log the error to an error reporting service
 console.error(error);
 }, [error]);

 return (
 <div className="min-h-screen bg-[#0B0B0C] flex flex-col items-center justify-center p-4 text-center">
 <motion.div
 initial={{ opacity: 0, y: 20 }}
 animate={{ opacity: 1, y: 0 }}
 className="max-w-md w-full bg-white/5 border border-white/5 rounded-2xl p-8 backdrop-blur-xl shadow-2xl relative overflow-hidden"
 >
 {/* Background Glow */}
 <div className="absolute top-0 left-0 w-full h-[200px] bg-gradient-to-b from-[#F97316]/10 to-transparent pointer-events-none" />

 <div className="w-16 h-16 bg-red-500/10 rounded-full flex items-center justify-center mx-auto mb-6 border border-red-500/20">
 <AlertTriangle className="h-8 w-8 text-red-400" />
 </div>

 <h2 className="text-2xl font-bold text-white mb-2">Library Temporarily Closed</h2>
 <p className="text-gray-400 mb-8 text-sm leading-relaxed">
 We encountered an unexpected issue while retrieving our collection. Our librarians have been notified.
 </p>

 <div className="space-y-3">
 <button
 onClick={reset}
 className="w-full bg-[#F97316] hover:bg-[#EA580C] text-black font-bold py-3 rounded-lg flex items-center justify-center gap-2 transition-all hover:scale-[1.02]"
 >
 <RefreshCw size={18} />
 <span>Try Again</span>
 </button>

 <Link
 href="/"
 className="w-full bg-white/5 hover:bg-white/5 text-white font-medium py-3 rounded-lg flex items-center justify-center gap-2 transition-all border border-white/5 "
 >
 <Home size={18} />
 <span>Return Home</span>
 </Link>
 </div>

 {/* Error Code for Debugging */}
 {error.digest && (
 <div className="mt-8 pt-4 border-t border-white/5 ">
 <p className="text-xs text-white/20 font-mono">Reference: {error.digest}</p>
 </div>
 )}
 </motion.div>
 </div>
 );
}
