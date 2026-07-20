'use client';

import { useState, useEffect } from 'react';
import { insforge, Subscriber } from '@/lib/insforge';
import { Mail, Calendar, Search, Trash2, CheckCircle, AlertCircle } from 'lucide-react';
import { getNewsletterSubscribersAction, deleteSubscriberAdminAction } from '../actions';
import ConfirmationModal from './confirmation-modal';

export default function NewsletterTab({ searchQuery }: { searchQuery?: string }) {
 const [subscribers, setSubscribers] = useState<Subscriber[]>([]);
 const [loading, setLoading] = useState(true);

 // Delete UX similar to Inquiries
 const [deleteModalOpen, setDeleteModalOpen] = useState(false);
 const [idToDelete, setIdToDelete] = useState<string | null>(null);
 const [isDeleting, setIsDeleting] = useState(false);

 useEffect(() => {
 async function fetchSubscribers() {
 const res = await getNewsletterSubscribersAction();
 if (res.success && res.data) {
 setSubscribers(res.data as unknown as Subscriber[]);
 } else {
 console.error('Failed to fetch subscribers:', res.error);
 }
 setLoading(false);
 }
 fetchSubscribers();
 }, []);

 const promptDelete = (email: string) => {
 setIdToDelete(email);
 setDeleteModalOpen(true);
 };

 const handleConfirmDelete = async () => {
 if (!idToDelete) return;
 setIsDeleting(true);

 const result = await deleteSubscriberAdminAction(idToDelete);

 if (result.success) {
 setSubscribers(current => current.filter(sub => sub.email !== idToDelete));
 setDeleteModalOpen(false);
 setIdToDelete(null);
 } else {
 alert(result.error || 'Failed to remove subscriber');
 }
 setIsDeleting(false);
 };

 const filteredSubscribers = subscribers.filter(sub =>
 sub.email?.toLowerCase().includes(searchQuery?.toLowerCase() || '')
 );

 return (
 <div className="space-y-6 relative">
 {/* Subtle glow behind header */}
 <div className="absolute top-0 right-0 w-64 h-64 bg-[#F97316]/5 rounded-full blur-[80px] pointer-events-none" />
 
 <div className="flex flex-col sm:flex-row sm:justify-between items-center bg-white/5 backdrop-blur-md p-4 md:p-6 rounded-2xl border border-white/5 shadow-[0_8px_30px_rgb(0,0,0,0.2)]">
 <div>
 <h3 className="text-2xl md:text-3xl font-light text-white">Newsletter Leads</h3>
 <p className="text-xs md:text-sm text-gray-600 mt-1">View and manage your email subscribers.</p>
 </div>
 <div className="flex flex-col items-center sm:items-end sm:ml-auto mt-4 sm:mt-0">
 <div className="flex items-center justify-center w-12 h-12 rounded-full bg-[#F97316]/10 border-[#F97316]/20 mb-2">
 <p className="text-3xl font-bold text-[#F97316]">{subscribers.length}</p>
 </div>
 <p className="text-base md:text-lg text-gray-600 uppercase font-bold tracking-widest text-center">Total Subscribers</p>
 </div>
 </div>

 {/* Mobile View (Cards) */}
 <div className="md:hidden space-y-4">
 {loading ? (
 <div className="text-center py-10 text-white/20">Loading...</div>
 ) : filteredSubscribers.length === 0 ? (
 <div className="text-center py-10 text-white/20">No matching subscribers.</div>
 ) : (
 filteredSubscribers.map((sub: any) => (
 <div key={sub.id || sub.email} className="bg-white/5 backdrop-blur-md border border-white/5 rounded-2xl p-4 md:p-5 space-y-4 hover:border-[#F97316]/30 transition-colors shadow-lg">
 <div className="flex items-center gap-4">
 <div className="p-3 bg-gradient-to-br from-[#F97316]/20 to-[#F97316]/5 rounded-xl text-[#F97316] border-[#F97316]/20">
 <Mail size={18} />
 </div>
 <span className="text-white font-medium truncate flex-1 text-base md:text-lg">{sub.email}</span>
 <button
 onClick={() => promptDelete(sub.email)}
 className="p-3 md:p-2 text-gray-600 hover:text-red-400 hover:bg-red-500/10 rounded-xl transition-all transform hover:scale-110"
 >
 <Trash2 size={18} />
 </button>
 </div>
 <div className="flex justify-between items-center text-sm pl-3 pr-1 pt-2 border-t border-white/5">
 <div className="flex items-center gap-2 text-gray-500 font-mono text-xs">
 <Calendar size={14} className="text-white/30" />
 {new Date(sub.created_at).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' })}
 </div>
 <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] uppercase font-bold tracking-wider bg-green-500/10 text-green-400 -green-500/20">
 <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
 Active
 </span>
 </div>
 </div>
 ))
 )}
 </div>

 {/* Desktop View (Table) */}
 <div className="hidden md:block bg-white/5 backdrop-blur-md border border-white/5 rounded-2xl overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.2)]">
 <div className="overflow-x-auto">
 <table className="w-full text-left">
 <thead className="bg-[#0B0B0C]/40 text-[10px] uppercase font-bold tracking-widest text-gray-600 border-b border border-white/5 ">
 <tr>
 <th className="px-8 py-5">Email Address</th>
 <th className="px-8 py-5">Date Subscribed</th>
 <th className="px-8 py-5">Status</th>
 <th className="px-8 py-5 text-right">Actions</th>
 </tr>
 </thead>
 <tbody className="divide-y divide-white/5">
 {loading ? (
 <tr><td colSpan={4} className="px-8 py-10 text-center text-white/30 text-sm">Loading subscribers...</td></tr>
 ) : filteredSubscribers.length === 0 ? (
 <tr><td colSpan={4} className="px-8 py-10 text-center text-white/30 text-sm">No matching subscribers found.</td></tr>
 ) : (
 filteredSubscribers.map((sub: any) => (
 <tr key={sub.id || sub.email} className="hover:bg-white/[0.08] transition-colors group">
 <td className="px-8 py-5 text-white flex items-center gap-4">
 <div className="p-2.5 bg-gradient-to-br from-[#F97316]/20 to-[#F97316]/5 border-[#F97316]/20 rounded-xl text-[#F97316]">
 <Mail size={16} />
 </div>
 <span className="font-medium text-gray-200">{sub.email}</span>
 </td>
 <td className="px-8 py-5 text-gray-500 font-mono text-xs">
 <div className="flex items-center gap-2">
 <Calendar size={14} className="text-white/20" />
 {new Date(sub.created_at).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' })}
 </div>
 </td>
 <td className="px-8 py-5">
 <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] uppercase font-bold tracking-wider bg-green-500/10 text-green-400 -green-500/20">
 <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
 Active
 </span>
 </td>
 <td className="px-8 py-5 text-right">
 <button
 onClick={() => promptDelete(sub.email)}
 className="p-2 text-white/20 hover:text-red-400 hover:bg-red-500/10 rounded-xl transition-all transform hover:scale-110 opacity-0 group-hover:opacity-100 focus:opacity-100"
 title="Remove Subscriber"
 >
 <Trash2 size={18} />
 </button>
 </td>
 </tr>
 ))
 )}
 </tbody>
 </table>
 </div>
 </div>

 <ConfirmationModal
 isOpen={deleteModalOpen}
 onClose={() => setDeleteModalOpen(false)}
 onConfirm={handleConfirmDelete}
 title="Remove Subscriber?"
 message={`Are you sure you want to remove ${idToDelete} from the newsletter list? This action cannot be undone.`}
 confirmText="Remove"
 loading={isDeleting}
 isDanger={true}
 />
 </div>
 );
}
