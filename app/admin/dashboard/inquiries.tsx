'use client';

import { useState, useEffect } from 'react';
import { insforge } from '@/lib/insforge';
import { MessageSquare, CheckCircle, Circle, Mail, User, Clock, Trash2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { getContactMessagesAction, deleteMessageAction, toggleMessageReadStatusAction } from '../actions';
import ConfirmationModal from './confirmation-modal';

export default function InquiriesTab({ searchQuery }: { searchQuery?: string }) {
 const [messages, setMessages] = useState<any[]>([]);
 const [loading, setLoading] = useState(true);

 // Delete UX
 const [deleteModalOpen, setDeleteModalOpen] = useState(false);
 const [idToDelete, setIdToDelete] = useState<string | null>(null);
 const [deleting, setDeleting] = useState(false);

 useEffect(() => {
 fetchMessages();
 }, []);

 async function fetchMessages() {
 const res = await getContactMessagesAction();
 if (res.success && res.data) {
 setMessages(res.data);
 } else {
 console.error('Failed to load messages:', res.error);
 }
 setLoading(false);
 }

 const filteredMessages = messages.filter(msg =>
 (msg.name?.toLowerCase().includes(searchQuery?.toLowerCase() || '')) ||
 (msg.email?.toLowerCase().includes(searchQuery?.toLowerCase() || '')) ||
 (msg.message?.toLowerCase().includes(searchQuery?.toLowerCase() || ''))
 );

 async function toggleReadStatus(id: string, currentStatus: boolean) {
 // Optimistic update
 setMessages(msgs => msgs.map(m => m.id === id ? { ...m, is_read: !currentStatus } : m));

 const res = await toggleMessageReadStatusAction(id, currentStatus);
 if (!res.success) {
 // Revert on failure
 setMessages(msgs => msgs.map(m => m.id === id ? { ...m, is_read: currentStatus } : m));
 alert(`Failed to update message status: ${res.error || 'Unknown error'}`);
 }
 }

 function confirmDelete(id: string) {
 setIdToDelete(id);
 setDeleteModalOpen(true);
 }

 async function handleDelete() {
 if (!idToDelete) return;
 setDeleting(true);

 // Optimistic update (remove from UI immediately, or wait? Let's wait for success or do optimistic)
 // Optimistic makes UI snappier.
 setMessages(msgs => msgs.filter(m => m.id !== idToDelete));

 const res = await deleteMessageAction(idToDelete);

 if (!res.success) {
 // Revert or fetch
 fetchMessages();
 alert('Failed to delete message');
 }

 setDeleting(false);
 setDeleteModalOpen(false);
 setIdToDelete(null);
 }

 return (
 <div className="space-y-6 relative">
 <div className="absolute top-0 right-1/4 w-64 h-64 bg-[#F97316]/5 rounded-full blur-[80px] pointer-events-none" />

 <div className="flex justify-between items-center bg-white/5 backdrop-blur-md p-4 md:p-6 rounded-2xl border border-white/5 shadow-[0_8px_30px_rgb(0,0,0,0.2)]">
 <div>
 <h3 className="text-xl md:text-2xl font-light text-white">Contact Inquiries</h3>
 <p className="text-xs md:text-sm text-gray-600 mt-1">Manage messages from the contact form.</p>
 </div>
 </div>

 <div className="grid gap-4">
 {loading ? (
 <div className="text-center py-20 text-white/20">Loading messages...</div>
 ) : filteredMessages.length === 0 ? (
 <div className="text-center py-20 text-white/20">No matching inquiries.</div>
 ) : (
 <AnimatePresence>
 {filteredMessages.map((msg) => (
 <motion.div
 layout
 initial={{ opacity: 0, scale: 0.95 }}
 animate={{ opacity: 1, scale: 1 }}
 exit={{ opacity: 0, scale: 0.95 }}
 key={msg.id}
 className={`p-4 md:p-6 rounded-2xl backdrop-blur-sm transition-all duration-300 w-full overflow-hidden ${msg.is_read
 ? 'bg-white/[0.02] border border-white/5 opacity-70 hover:opacity-100 hover:bg-white/[0.04]'
 : 'bg-white/5 border border-white/5 hover:border-[#F97316]/40 hover:shadow-[0_8px_30px_rgba(249,115,22,0.05)]'
 }`}
 >
 <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-4 md:mb-5">
 <div className="flex items-center gap-4">
 <div className={`p-3 shrink-0 rounded-xl transition-colors ${msg.is_read ? 'bg-white/5 text-gray-600 border border-white/5 ' : 'bg-[#F97316]/10 text-[#F97316] border-[#F97316]/20 group-hover:bg-[#F97316]/20'}`}>
 <User size={20} />
 </div>
 <div className="min-w-0 flex-1">
 <h4 className="text-white font-semibold text-base md:text-lg truncate tracking-wide">{msg.name}</h4>
 <div className="flex items-center gap-2 text-xs md:text-sm text-gray-500 truncate font-mono mt-0.5">
 <Mail size={14} className="shrink-0" /> <span className="truncate">{msg.email}</span>
 </div>
 </div>
 </div>
 
 <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-white/5 md:border-none md:pt-0">
 <div className="flex items-center gap-2 text-[10px] md:text-xs text-gray-600 font-mono bg-[#0B0B0C]/20 px-3 py-1.5 rounded-full border border-white/5 ">
 <Clock size={12} className="text-white/20" />
 {new Date(msg.created_at).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' })}
 </div>
 
 <div className="flex items-center gap-2">
 <button
 onClick={() => toggleReadStatus(msg.id, msg.is_read)}
 className={`flex items-center gap-2 px-3 py-3 md:py-2 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-all ${msg.is_read
 ? 'border border-white/5 text-gray-600 hover:text-white hover:bg-white/5 '
 : 'bg-[#F97316] text-black border-[#F97316] hover:bg-[#ea580c]'
 }`}
 >
 {msg.is_read ? (
 <><CheckCircle size={14} /> <span className="hidden xs:inline">Unread</span></>
 ) : (
 <><Circle size={14} /> <span className="hidden xs:inline">Read</span><span className="xs:hidden">Read</span></>
 )}
 </button>
 
 <button
 onClick={() => confirmDelete(msg.id)}
 className="p-3 md:p-2 rounded-lg border border-white/5 text-gray-600 hover:bg-red-500/10 hover:text-red-400 transition-all"
 title="Delete Inquiry"
 >
 <Trash2 size={18} />
 </button>
 </div>
 </div>
 </div>
 <div className="md:pl-[4.5rem] max-w-full overflow-hidden">
 <div className="relative max-w-full">
 <MessageSquare size={16} className="absolute top-4 left-4 text-white/10" />
 <p className="text-gray-300 leading-relaxed text-[13px] md:text-sm bg-[#0B0B0C]/40 pl-10 pr-4 py-4 rounded-xl border border-white/5 shadow-inner break-words max-w-full overflow-hidden line-clamp-4 md:line-clamp-none">
 {msg.message}
 </p>
 </div>
 </div>
 </motion.div>
 ))}
 </AnimatePresence>
 )}
 </div>

 <ConfirmationModal
 isOpen={deleteModalOpen}
 onClose={() => setDeleteModalOpen(false)}
 onConfirm={handleDelete}
 title="Delete Inquiry?"
 message="Are you sure you want to delete this inquiry? This action cannot be undone."
 loading={deleting}
 isDanger={true}
 />
 </div>
 );
}
