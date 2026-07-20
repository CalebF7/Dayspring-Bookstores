'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { RefreshCcw, LogOut, ShieldAlert } from 'lucide-react';
import { motion } from 'framer-motion';

export default function AdminError({
 error,
 reset,
}: {
 error: Error & { digest?: string };
 reset: () => void;
}) {
 const router = useRouter();

 useEffect(() => {
 console.error(error);
 }, [error]);

 return (
 <div className="min-h-screen bg-[#0B0B0C] flex flex-col items-center justify-center p-4">
 <div className="w-full max-w-lg bg-[#0B0B0C]/40 border border-red-500/20 rounded-xl overflow-hidden shadow-2xl relative">
 {/* System Status Indicator */}
 <div className="absolute top-0 left-0 w-full h-1 bg-red-500/50 animate-pulse" />

 <div className="p-8">
 <div className="flex items-start gap-4 mb-6">
 <div className="p-3 bg-red-500/10 rounded-lg border border-red-500/20">
 <ShieldAlert className="w-8 h-8 text-red-500" />
 </div>
 <div>
 <h2 className="text-xl font-bold text-white mb-1 uppercase tracking-wider">System Exception</h2>
 <p className="text-red-400/60 text-xs font-mono">Error Code: {error.digest || 'UNKNOWN_0x1'}</p>
 </div>
 </div>

 <div className="bg-[#0B0B0C]/50 p-4 rounded-lg border border-white/5 font-mono text-sm text-gray-400 mb-8 overflow-x-auto">
 {error.message || "An unexpected error occurred within the admin ecosystem."}
 </div>

 <div className="flex gap-4">
 <button
 onClick={reset}
 className="flex-1 bg-white/5 hover:bg-white/5 text-white font-medium py-3 rounded-lg flex items-center justify-center gap-2 border border-white/5 transition-colors"
 >
 <RefreshCcw size={16} />
 <span>Retry Process</span>
 </button>

 <button
 onClick={() => router.push('/admin/login')}
 className="flex-1 bg-red-500/10 hover:bg-red-500/20 text-red-400 font-medium py-3 rounded-lg flex items-center justify-center gap-2 border border-red-500/20 transition-colors"
 >
 <LogOut size={16} />
 <span>Force Logout</span>
 </button>
 </div>
 </div>
 </div>
 </div>
 );
}
