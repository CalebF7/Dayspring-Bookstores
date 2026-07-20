'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { AlertCircle } from 'lucide-react';
import Loader from '@/components/ui/Loader';

interface ConfirmationModalProps {
 isOpen: boolean;
 onClose: () => void;
 onConfirm: () => void;
 title: string;
 message: string;
 confirmText?: string;
 loading?: boolean;
 isDanger?: boolean;
}

export default function ConfirmationModal({
 isOpen,
 onClose,
 onConfirm,
 title,
 message,
 confirmText = 'Confirm',
 loading = false,
 isDanger = true
}: ConfirmationModalProps) {
 return (
 <AnimatePresence>
 {isOpen && (
 <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-[#0B0B0C]/80 backdrop-blur-sm">
 <motion.div
 initial={{ opacity: 0, scale: 0.95 }}
 animate={{ opacity: 1, scale: 1 }}
 exit={{ opacity: 0, scale: 0.95 }}
 className="bg-[#1a1a1c] border border-white/5 w-full max-w-sm rounded-2xl p-6 shadow-2xl relative text-center"
 >
 <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 ${isDanger ? 'bg-red-500/10 -red-500/20' : 'bg-[#F97316]/10 border-[#F97316]/20'}`}>
 <AlertCircle className={`h-8 w-8 ${isDanger ? 'text-red-500' : 'text-[#F97316]'}`} />
 </div>
 <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
 <p className="text-gray-400 text-sm mb-6">{message}</p>

 <div className="flex gap-3">
 <button
 onClick={onClose}
 className="flex-1 py-3 bg-white/5 hover:bg-white/5 text-white rounded-lg transition-colors font-medium"
 >
 Cancel
 </button>
 <button
 onClick={onConfirm}
 disabled={loading}
 className={`flex-1 py-3 rounded-lg transition-colors font-medium flex items-center justify-center gap-2 disabled:opacity-50 ${isDanger
 ? 'bg-red-500 hover:bg-red-600 text-white'
 : 'bg-[#F97316] hover:bg-[#EA580C] text-black'
 }`}
 >
 {loading && <Loader size={16} />}
 {loading ? 'Processing...' : confirmText}
 </button>
 </div>
 </motion.div>
 </div>
 )}
 </AnimatePresence>
 );
}
