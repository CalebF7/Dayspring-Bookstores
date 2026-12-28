'use client';

import { useState, useEffect } from 'react';
import { supabase, Book, BOOK_COVERS_BUCKET, getStorageKeyFromUrl } from '@/lib/supabase';
import { Plus, Search, Edit2, Trash2, X, Upload, Save, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import Loader from '@/components/ui/Loader';

import ConfirmationModal from './confirmation-modal';
import { uploadBookCoverAction } from '../actions';

export default function InventoryTab({ searchQuery }: { searchQuery?: string }) {
    const [books, setBooks] = useState<Book[]>([]);
    const [loading, setLoading] = useState(true);
    const [isEditing, setIsEditing] = useState(false);
    const [selectedBook, setSelectedBook] = useState<Partial<Book>>({});
    const [modalOpen, setModalOpen] = useState(false);
    const [uploading, setUploading] = useState(false);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState<string | null>(null);

    // Delete UX states
    const [deleteModalOpen, setDeleteModalOpen] = useState(false);
    const [bookToDelete, setBookToDelete] = useState<string | null>(null);
    const [deletingId, setDeletingId] = useState<string | null>(null);
    const [originalImageUrl, setOriginalImageUrl] = useState<string | null>(null);

    useEffect(() => {
        fetchBooks();
    }, []);

    async function fetchBooks() {
        try {
            const { data, error } = await supabase.from('books').select('*');
            if (data) setBooks(data as Book[]);
        } finally {
            setLoading(false);
        }
    }

    const filteredBooks = books.filter(book =>
        (book.title?.toLowerCase().includes(searchQuery?.toLowerCase() || '')) ||
        (book.category?.toLowerCase().includes(searchQuery?.toLowerCase() || ''))
    );

    function handleDeleteClick(id: string) {
        setBookToDelete(id);
        setDeleteModalOpen(true);
    }

    async function confirmDelete() {
        if (!bookToDelete) return;

        setDeletingId(bookToDelete);
        try {
            // 1. Delete associated image from storage
            const book = books.find(b => b.id === bookToDelete);
            if (book?.image) {
                const key = getStorageKeyFromUrl(book.image);
                if (key) {
                    await supabase.storage.from(BOOK_COVERS_BUCKET).remove([key]);
                }
            }

            // 2. Delete database record
            const { error } = await supabase.from('books').delete().eq('id', bookToDelete);
            if (!error) {
                setBooks(prev => prev.filter(b => b.id !== bookToDelete));
                setDeleteModalOpen(false);
            } else {
                setError('Failed to delete book');
            }
        } finally {
            setDeletingId(null);
            setBookToDelete(null);
        }
    }

    async function handleSave() {
        if (!selectedBook.title || !selectedBook.category || saving || uploading) return;
        setSaving(true);
        setError(null);
        try {
            if (selectedBook.id) {
                // Update
                // 1. Cleanup old image if it was replaced
                if (originalImageUrl && originalImageUrl !== selectedBook.image) {
                    const key = getStorageKeyFromUrl(originalImageUrl);
                    if (key) {
                        await supabase.storage.from(BOOK_COVERS_BUCKET).remove([key]);
                    }
                }

                const { data, error } = await supabase.from('books').update(selectedBook).eq('id', selectedBook.id).select();
                if (!error && data) {
                    setOriginalImageUrl(selectedBook.image || null);
                    // Update locally for instant results
                    setBooks(prev => prev.map(b => b.id === selectedBook.id ? (data[0] as Book) : b));
                    setModalOpen(false);
                } else if (error) {
                    setError(error.message);
                }
            } else {
                // Create
                const { data, error: err } = await supabase.from('books').insert(selectedBook).select();
                if (!err && data) {
                    // Add locally for instant results
                    setBooks(prev => [data[0] as Book, ...prev]);
                    setModalOpen(false);
                } else if (err) {
                    setError(err.message);
                }
            }
        } finally {
            setSaving(false);
        }
    }

    async function handleImageUpload(e: React.ChangeEvent<HTMLInputElement>) {
        if (!e.target.files || e.target.files.length === 0) return;

        setUploading(true);
        const file = e.target.files[0];
        const fileExt = file.name.split('.').pop();
        const fileName = `${Math.random()}.${fileExt}`;
        const filePath = `${fileName}`;

        try {
            // Compress and convert to Base64 to bypass size limits and broken storage
            const reader = new FileReader();
            reader.onload = (e) => {
                const img = new (window as any).Image();
                img.onload = () => {
                    // Create canvas for resizing
                    const canvas = document.createElement('canvas');
                    const MAX_WIDTH = 800; // Professional web size
                    let width = img.width;
                    let height = img.height;

                    if (width > MAX_WIDTH) {
                        height *= MAX_WIDTH / width;
                        width = MAX_WIDTH;
                    }

                    canvas.width = width;
                    canvas.height = height;
                    const ctx = canvas.getContext('2d');
                    ctx?.drawImage(img, 0, 0, width, height);

                    // Convert to compressed JPEG (0.7 quality is perfect for web)
                    const compressedBase64 = canvas.toDataURL('image/jpeg', 0.7);
                    console.log('Image compressed and converted successfully');
                    setSelectedBook(prev => ({ ...prev, image: compressedBase64 }));
                    setUploading(false);
                };
                img.src = e.target?.result as string;
            };
            reader.onerror = () => {
                setError('Failed to process image file');
                setUploading(false);
            };
            reader.readAsDataURL(file);
            return;
        } catch (err: any) {
            console.error('Compression error:', err);
            setError('Failed to process image: ' + err.message);
            setUploading(false);
        }
    }

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row gap-4 sm:items-center justify-between bg-[#141415]/80 backdrop-blur-sm p-4 sm:p-5 rounded-2xl border border-white/10 shadow-sm">
                <div>
                    <h3 className="text-lg md:text-xl font-semibold text-white tracking-tight">Book Inventory</h3>
                    <p className="text-xs md:text-sm text-gray-500 mt-0.5">Manage your entire catalog from here.</p>
                </div>
                <button
                    onClick={() => {
                        setSelectedBook({});
                        setIsEditing(false);
                        setOriginalImageUrl(null);
                        setError(null);
                        setModalOpen(true);
                    }}
                    className="bg-[#F97316] text-black px-5 py-2.5 rounded-full font-bold flex items-center justify-center gap-2 hover:bg-[#ea580c] transition-all hover:scale-105 hover:shadow-[0_0_20px_rgba(249,115,22,0.4)] shadow-[0_0_15px_rgba(249,115,22,0.25)] text-sm w-full sm:w-auto"
                >
                    <Plus size={16} /> <span>Add Book</span>
                </button>
            </div>

            {loading ? (
                <div className="text-center py-20 flex justify-center"><Loader size={24} className="text-[#F97316]" /></div>
            ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
                    {filteredBooks.map(book => (
                        <motion.div
                            layout
                            key={book.id}
                            className="bg-[#141415]/80 border border-white/10 rounded-xl sm:rounded-2xl overflow-hidden group hover:border-[#F97316]/40 hover:shadow-[0_12px_40px_rgba(0,0,0,0.6)] transition-all duration-300 relative flex flex-col"
                        >
                            {/* Book cover image — strict aspect ratio, always object-cover */}
                            <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#0d0d0e] flex-shrink-0">
                                {book.image ? (
                                    <img
                                        src={book.image}
                                        alt={book.title}
                                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                    />
                                ) : (
                                    <div className="flex items-center justify-center h-full text-white/20 text-xs text-center px-4">No Cover</div>
                                )}
                                {/* Subtle bottom gradient for text legibility */}
                                <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#141415] to-transparent" />

                                {/* Action buttons — top-right corner, always visible */}
                                <div className="absolute top-1.5 right-1.5 flex gap-1 z-20">
                                    <button
                                        onClick={() => {
                                            setSelectedBook(book);
                                            setIsEditing(true);
                                            setOriginalImageUrl(book.image || null);
                                            setError(null);
                                            setModalOpen(true);
                                        }}
                                        className="p-1.5 bg-[#0B0B0C]/90 backdrop-blur-sm text-white rounded-full hover:bg-[#F97316] hover:text-black transition-all border border-white/10 shadow-lg"
                                    >
                                        <Edit2 size={12} />
                                    </button>
                                    <button
                                        onClick={() => handleDeleteClick(book.id)}
                                        className="p-1.5 bg-[#0B0B0C]/90 backdrop-blur-sm text-red-400 rounded-full hover:bg-red-500 hover:text-white transition-all border border-white/10 shadow-lg"
                                    >
                                        <Trash2 size={12} />
                                    </button>
                                </div>
                            </div>

                            {/* Card text area */}
                            <div className="p-3 sm:p-4 flex flex-col gap-1">
                                <div className="text-[9px] sm:text-[10px] text-[#F97316] font-bold uppercase tracking-[0.12em]">{book.category}</div>
                                <h4 className="font-bold text-xs sm:text-sm text-white leading-snug line-clamp-2">{book.title}</h4>
                            </div>
                        </motion.div>
                    ))}
                </div>
            )}

            {/* Edit/Create Modal */}
            <AnimatePresence>
                {modalOpen && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0B0B0C]/80 backdrop-blur-sm">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            className="bg-[#1a1a1c] border border-white/5 w-full max-w-lg rounded-2xl p-4 sm:p-6 shadow-2xl relative"
                        >
                            <button
                                onClick={() => setModalOpen(false)}
                                className="absolute top-4 right-4 text-gray-600 hover:text-white"
                            >
                                <X size={20} />
                            </button>

                            <h2 className="text-xl md:text-2xl font-light text-white mb-6">
                                {selectedBook.id ? 'Edit Book' : 'New Collection Item'}
                            </h2>

                            {error && (
                                <motion.div
                                    initial={{ opacity: 0, y: -10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="mb-6 p-4 bg-red-500/10 -red-500/20 rounded-xl flex items-center gap-3 text-red-400 text-sm"
                                >
                                    <AlertCircle className="w-5 h-5 shrink-0" />
                                    <p>{error}</p>
                                    <button onClick={() => setError(null)} className="ml-auto text-red-400/50 hover:text-red-400">
                                        <X size={16} />
                                    </button>
                                </motion.div>
                            )}

                            <div className="space-y-4">
                                <div>
                                    <label className="block text-xs uppercase font-bold tracking-wider text-[#F97316] mb-2">Title</label>
                                    <input
                                        type="text"
                                        value={selectedBook.title || ''}
                                        onChange={e => setSelectedBook({ ...selectedBook, title: e.target.value })}
                                        className="w-full bg-[#0B0B0C]/40 border border-white/5 rounded-lg p-3 text-white focus:border-[#F97316] focus:ring-1 focus:ring-[#F97316] focus:outline-none transition-all"
                                    />
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-xs uppercase font-bold tracking-wider text-[#F97316] mb-2">Category</label>
                                        <select
                                            value={selectedBook.category || ''}
                                            onChange={e => setSelectedBook({ ...selectedBook, category: e.target.value })}
                                            className="w-full bg-[#0B0B0C]/40 border border-white/5 rounded-lg p-3 text-white focus:border-[#F97316] focus:ring-1 focus:ring-[#F97316] focus:outline-none appearance-none transition-all"
                                        >
                                            <option value="">Select...</option>
                                            <option value="bible">Bible</option>
                                            <option value="children">Children</option>
                                            <option value="devotional">Devotional</option>
                                            <option value="adult">Adult</option>
                                            <option value="documentary">Documentary</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block text-xs uppercase font-bold tracking-wider text-[#F97316] mb-2">Cover Image</label>
                                        <div className="relative">
                                            <input
                                                type="file"
                                                accept="image/*"
                                                onChange={handleImageUpload}
                                                className="hidden"
                                                id="cover-upload"
                                            />
                                            <label
                                                htmlFor="cover-upload"
                                                className="w-full flex items-center justify-center gap-2 bg-white/5 border border-white/5 rounded-lg p-3 text-sm text-gray-400 cursor-pointer hover:bg-white/5 hover:text-white transition-colors"
                                            >
                                                {uploading ? <Loader size={16} className="text-gray-400" /> : <Upload className="w-4 h-4" />}
                                                {uploading ? 'Uploading...' : 'Upload File'}
                                            </label>
                                        </div>
                                    </div>
                                </div>

                                {selectedBook.image && (
                                    <div className="h-20 w-full relative bg-[#0B0B0C]/20 rounded-lg overflow-center flex items-center justify-center overflow-hidden border border-white/5 ">
                                        <img src={selectedBook.image} alt="Preview" className="h-full object-contain" />
                                    </div>
                                )}

                                <div>
                                    <label className="block text-xs uppercase font-bold tracking-wider text-[#F97316] mb-2">Description</label>
                                    <textarea
                                        rows={4}
                                        value={selectedBook.description || ''}
                                        onChange={e => setSelectedBook({ ...selectedBook, description: e.target.value })}
                                        className="w-full bg-[#0B0B0C]/40 border border-white/5 rounded-lg p-3 text-white focus:border-[#F97316] focus:ring-1 focus:ring-[#F97316] focus:outline-none transition-all"
                                    />
                                </div>

                                <button
                                    onClick={handleSave}
                                    disabled={!selectedBook.title || !selectedBook.category || uploading || saving}
                                    className="w-full bg-[#F97316] text-black font-bold py-4 rounded-lg hover:bg-[#ea580c] transition-all hover:scale-[1.02] active:scale-[0.98] shadow-[0_0_15px_rgba(249,115,22,0.3)] flex items-center justify-center gap-2 disabled:opacity-50 disabled:hover:scale-100"
                                >
                                    {saving ? <Loader size={18} className="text-black" /> : <Save size={18} />}
                                    {saving ? 'Saving...' : 'Save Changes'}
                                </button>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>

            {/* Delete Confirmation Modal */}
            <ConfirmationModal
                isOpen={deleteModalOpen}
                onClose={() => setDeleteModalOpen(false)}
                onConfirm={confirmDelete}
                title="Delete Book?"
                message="Are you sure you want to delete this book? This action cannot be undone."
                confirmText="Delete"
                loading={!!deletingId}
                isDanger={true}
            />
        </div>
    );
}
