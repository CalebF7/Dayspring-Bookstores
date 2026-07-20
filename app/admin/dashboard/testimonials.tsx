'use client';

import { useState, useEffect } from 'react';
import { insforge, Testimonial } from '@/lib/insforge';
import { Plus, Edit2, Trash2, X, Save, Quote } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Loader from '@/components/ui/Loader';

import ConfirmationModal from './confirmation-modal';

export default function TestimonialsTab({ searchQuery }: { searchQuery?: string }) {
 const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
 const [loading, setLoading] = useState(true);
 const [selected, setSelected] = useState<Partial<Testimonial>>({ rating: 5 });
 const [modalOpen, setModalOpen] = useState(false);
 const [saving, setSaving] = useState(false);

 // Delete UX
 const [deleteModalOpen, setDeleteModalOpen] = useState(false);
 const [idToDelete, setIdToDelete] = useState<string | null>(null);
 const [deleting, setDeleting] = useState(false);

 useEffect(() => {
 fetchTestimonials();
 }, []);

 async function fetchTestimonials() {
 const { data } = await insforge.database.from('testimonials').select('*').order('created_at', { ascending: false });
 if (data) setTestimonials(data as Testimonial[]);
 setLoading(false);
 }

 const filteredTestimonials = testimonials.filter(t =>
 (t.text?.toLowerCase().includes(searchQuery?.toLowerCase() || '')) ||
 (t.author?.toLowerCase().includes(searchQuery?.toLowerCase() || '')) ||
 (t.role?.toLowerCase().includes(searchQuery?.toLowerCase() || ''))
 );

 function confirmDelete(id: string) {
 setIdToDelete(id);
 setDeleteModalOpen(true);
 }

 async function handleDelete() {
 if (!idToDelete) return;
 setDeleting(true);
 try {
 await insforge.database.from('testimonials').delete().eq('id', idToDelete);
 fetchTestimonials();
 setDeleteModalOpen(false);
 } finally {
 setDeleting(false);
 setIdToDelete(null);
 }
 }

 async function handleSave() {
 if (!selected.text || !selected.author || saving) return;
 setSaving(true);
 try {
 if (selected.id) {
 const { data, error } = await insforge.database.from('testimonials').update(selected).eq('id', selected.id).select();
 if (!error && data) {
 setTestimonials(prev => prev.map(t => t.id === selected.id ? (data[0] as Testimonial) : t));
 setModalOpen(false);
 }
 } else {
 const { data, error } = await insforge.database.from('testimonials').insert(selected).select();
 if (!error && data) {
 setTestimonials(prev => [data[0] as Testimonial, ...prev]);
 setModalOpen(false);
 }
 }
 } finally {
 setSaving(false);
 }
 }

 return (
 <div className="space-y-6">
 <div className="flex justify-between items-center bg-white/5 p-4 rounded-xl border border-white/5 ">
 <div>
 <h3 className="text-xl md:text-2xl font-light text-white">Testimonials</h3>
 <p className="text-xs md:text-sm text-gray-600">Manage customer reviews and feedback.</p>
 </div>
 <button
 onClick={() => { setSelected({ rating: 5 }); setModalOpen(true); }}
 className="bg-[#C5A059] text-black p-3 md:px-4 md:py-2 rounded-lg font-semibold flex items-center gap-2 hover:bg-[#b08d4b] transition-colors"
 >
 <Plus size={18} /> <span className="hidden md:inline">Add Review</span>
 </button>
 </div>

 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
 {loading ? (
 <div className="col-span-full py-20 flex justify-center"><Loader size={24} className="text-[#C5A059]" /></div>
 ) : (
 filteredTestimonials.map(t => (
 <motion.div
 layout
 key={t.id}
 className="bg-white/5 border border-white/5 p-5 md:p-6 rounded-xl relative group hover:-[#C5A059]/30 transition-all"
 >
 <Quote className="text-[#C5A059]/20 w-8 h-8 mb-4" />
 <p className="text-gray-300 italic mb-6 line-clamp-4 leading-relaxed text-[13px] md:text-sm">"{t.text}"</p>

 <div className="flex justify-between items-end mt-4">
 <div>
 <h4 className="text-white font-bold text-sm">{t.author}</h4>
 <p className="text-[#C5A059] text-xs uppercase tracking-wider">{t.role}</p>
 <div className="flex gap-1 mt-1">
 {[...Array(5)].map((_, i) => (
 <svg key={i} className={`w-3 h-3 ${i < (t.rating || 5) ? 'text-[#C5A059]' : 'text-white/20'}`} fill="currentColor" viewBox="0 0 20 20">
 <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
 </svg>
 ))}
 </div>
 </div>
 <div className="flex gap-2 opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity">
 <button onClick={() => { setSelected(t); setModalOpen(true); }} className="p-3 md:p-2 bg-white/5 text-white hover:bg-[#C5A059] hover:text-black rounded-lg transition-colors">
 <Edit2 size={14} />
 </button>
 <button onClick={() => confirmDelete(t.id)} className="p-3 md:p-2 bg-red-500/10 text-red-400 hover:bg-red-500 hover:text-white rounded-lg transition-colors">
 <Trash2 size={14} />
 </button>
 </div>
 </div>
 </motion.div>
 ))
 )}
 </div>

 <AnimatePresence>
 {modalOpen && (
 <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0B0B0C]/80 backdrop-blur-sm">
 <motion.div
 initial={{ opacity: 0, scale: 0.95 }}
 animate={{ opacity: 1, scale: 1 }}
 exit={{ opacity: 0, scale: 0.95 }}
 className="bg-[#1a1a1c] border border-white/5 w-full max-w-lg rounded-2xl p-4 sm:p-6 shadow-2xl relative"
 >
 <button onClick={() => setModalOpen(false)} className="absolute top-4 right-4 text-gray-600 hover:text-white"><X size={20} /></button>
 <h2 className="text-xl md:text-2xl font-light text-white mb-6">{selected.id ? 'Edit Testimonial' : 'New Testimonial'}</h2>

 <div className="space-y-4">
 <div>
 <label className="block text-xs uppercase text-[#C5A059] mb-1">Quote</label>
 <textarea
 rows={4}
 value={selected.text || ''}
 onChange={e => setSelected({ ...selected, text: e.target.value })}
 className="w-full bg-[#0B0B0C]/20 border border-white/5 rounded-lg p-3 text-white focus:-[#C5A059] focus:outline-none"
 />
 </div>
 <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
 <div>
 <label className="block text-xs uppercase text-[#C5A059] mb-1">Author Name</label>
 <input
 type="text"
 value={selected.author || ''}
 onChange={e => setSelected({ ...selected, author: e.target.value })}
 className="w-full bg-[#0B0B0C]/20 border border-white/5 rounded-lg p-3 text-white focus:-[#C5A059] focus:outline-none"
 />
 </div>
 <div>
 <label className="block text-xs uppercase text-[#C5A059] mb-1">Role / Title</label>
 <input
 type="text"
 value={selected.role || ''}
 onChange={e => setSelected({ ...selected, role: e.target.value })}
 className="w-full bg-[#0B0B0C]/20 border border-white/5 rounded-lg p-3 text-white focus:border-[#C5A059] focus:outline-none"
 />
 </div>
 <div>
 <label className="block text-xs uppercase text-[#C5A059] mb-1">Rating (1-5)</label>
 <select
 value={selected.rating || 5}
 onChange={e => setSelected({ ...selected, rating: parseInt(e.target.value) })}
 className="w-full bg-[#0B0B0C]/20 border border-white/5 rounded-lg p-3 text-white focus:border-[#C5A059] focus:outline-none appearance-none"
 >
 <option value={5} className="bg-[#1a1a1c]">5 Stars</option>
 <option value={4} className="bg-[#1a1a1c]">4 Stars</option>
 <option value={3} className="bg-[#1a1a1c]">3 Stars</option>
 <option value={2} className="bg-[#1a1a1c]">2 Stars</option>
 <option value={1} className="bg-[#1a1a1c]">1 Star</option>
 </select>
 </div>
 </div>
 <button 
 onClick={handleSave} 
 disabled={!selected.text || !selected.author || saving}
 className="w-full bg-[#C5A059] text-black font-bold py-4 rounded-lg hover:bg-[#b08d4b] transition-all flex items-center justify-center gap-2 disabled:opacity-50"
 >
 {saving ? <Loader size={18} className="text-black" /> : <Save size={18} />}
 {saving ? 'Saving...' : 'Save Testimonial'}
 </button>
 </div>
 </motion.div>
 </div>
 )}
 </AnimatePresence>

 <ConfirmationModal
 isOpen={deleteModalOpen}
 onClose={() => setDeleteModalOpen(false)}
 onConfirm={handleDelete}
 title="Delete Testimonial?"
 message="Are you sure you want to delete this testimonial?"
 loading={deleting}
 isDanger={true}
 />
 </div>
 );
}
