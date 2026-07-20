'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { Book } from '@/lib/insforge';
import { Skeleton } from '@/components/ui/skeleton';
import { getBooksAction } from '@/app/actions';

const categories = [
 { id: 'all', label: 'All' },
 { id: 'bible', label: 'Bibles' },
 { id: 'children', label: 'Children' },
 { id: 'adult', label: 'Adults' },
 { id: 'documentary', label: 'Documentary' },
 { id: 'devotional', label: 'Devotionals' },
];

interface BookGridProps {
 initialBooks: Book[];
 initialError?: boolean;
}

export default function BookGrid({ initialBooks, initialError = false }: BookGridProps) {
 const [activeCategory, setActiveCategory] = useState('all');
 const [books, setBooks] = useState<Book[]>(initialBooks);
 const [loading, setLoading] = useState(false);
 const [error, setError] = useState(initialError);
 
 // Pagination states
 const [page, setPage] = useState(1);
 const [hasMore, setHasMore] = useState(initialBooks.length === 8);
 const [loadingMore, setLoadingMore] = useState(false);
 
 // Skip initial fetch since we have initialBooks
 const isFirstRender = useRef(true);

 useEffect(() => {
 if (isFirstRender.current) {
 isFirstRender.current = false;
 return;
 }

 async function fetchCategory() {
 setLoading(true);
 setError(false);
 const res = await getBooksAction(1, 8, activeCategory);
 if (res.success) {
 setBooks(res.data);
 setPage(1);
 setHasMore(res.data.length === 8);
 } else {
 setError(true);
 setBooks([]);
 }
 setLoading(false);
 }

 fetchCategory();
 }, [activeCategory]);

 const handleLoadMore = async () => {
 if (loadingMore || !hasMore) return;
 setLoadingMore(true);
 const nextPage = page + 1;
 const res = await getBooksAction(nextPage, 8, activeCategory);
 
 if (res.success) {
 setBooks(prev => [...prev, ...res.data]);
 setPage(nextPage);
 setHasMore(res.data.length === 8);
 } else {
 // Just fail gracefully without breaking the existing list
 setHasMore(false);
 }
 setLoadingMore(false);
 };

 return (
 <section id="shop" className="py-20 bg-black relative z-10">
 <div className="container mx-auto px-6">
 <div className="flex flex-col items-center mb-16 text-center">
 <span className="text-[#F97316] font-semibold tracking-[0.2em] uppercase text-xs mb-3">Library</span>
 <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Our Collection</h2>
 <p className="text-gray-400 text-lg max-w-2xl mx-auto mb-10 leading-relaxed">
 Explore our carefully curated selection of spiritual resources, designed to inspire, comfort, and guide you on your journey.
 </p>

 <div className="flex flex-wrap justify-center gap-3">
 {categories.map((category) => (
 <button
 key={category.id}
 onClick={() => setActiveCategory(category.id)}
 className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 border ${
 activeCategory === category.id
 ? 'bg-[#F97316] text-[#0B0B0C] border-[#F97316] shadow-[0_0_20px_rgba(249,115,22,0.3)]'
 : 'bg-white/[0.03] text-gray-300 border-white/10 hover:bg-white/[0.08] hover:text-white'
 }`}
 >
 {category.label}
 </button>
 ))}
 </div>
 </div>

 {loading ? (
 <div className="flex overflow-x-auto snap-x snap-mandatory -mx-6 px-6 pb-8 gap-4 md:grid md:grid-cols-2 md:gap-8 md:pb-0 md:px-0 md:mx-0 lg:grid-cols-4 no-scrollbar">
 {[...Array(8)].map((_, i) => (
 <div key={i} className="flex-none w-[85vw] md:w-auto h-[400px] rounded-xl border border-white/5 bg-surface overflow-hidden flex flex-col">
 <Skeleton className="h-[70%] w-full bg-white/5 rounded-none" />
 <div className="p-5 space-y-3 flex-1">
 <Skeleton className="h-3 w-20 bg-amber/20" />
 <Skeleton className="h-6 w-3/4 bg-white/5 " />
 <Skeleton className="h-4 w-full bg-white/5 " />
 </div>
 </div>
 ))}
 </div>
 ) : (
 <div className="flex flex-col">
 <motion.div
 layout
 className="flex overflow-x-auto snap-x snap-mandatory -mx-6 px-6 pb-8 gap-4 md:grid md:grid-cols-2 md:gap-8 md:pb-0 md:px-0 md:mx-0 lg:grid-cols-4 no-scrollbar"
 >
 <AnimatePresence mode="popLayout">
 {books.map((book, index) => (
 <motion.div
 layout
 key={`${book.id}-${index}`}
 initial={{ opacity: 0, scale: 0.95 }}
 animate={{ opacity: 1, scale: 1 }}
 exit={{ opacity: 0, scale: 0.95 }}
 whileHover={{ y: -8 }}
 transition={{ duration: 0.4, ease: "easeOut" }}
 className="flex-none w-[85vw] md:w-auto snap-center group relative bg-[#141415]/80 backdrop-blur-sm border border-white/10 rounded-[2rem] overflow-hidden hover:border-[#F97316]/40 hover:shadow-[0_20px_40px_-10px_rgba(249,115,22,0.15)] transition-all duration-500 flex flex-col"
 >
 <div className="aspect-[4/5] overflow-hidden relative bg-gradient-to-br from-white/[0.05] to-transparent">
 <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-white/10 via-transparent to-transparent opacity-50"></div>
 {book.image ? (
 <Image
 src={book.image}
 alt={book.title}
 fill
 priority={index < 4}
 sizes="(max-width: 768px) 85vw, (max-width: 1200px) 50vw, 25vw"
 className="object-contain p-8 group-hover:scale-105 transition-transform duration-700 drop-shadow-2xl"
 />
 ) : (
 <div className="w-full h-full bg-white/5 flex items-center justify-center text-white/20">No Image</div>
 )}
 <div className="absolute inset-0 bg-gradient-to-t from-[#141415] via-[#141415]/20 to-transparent" />
 </div>

 <div className="p-6 md:p-8 relative flex flex-col justify-end flex-1">
 <div className="text-xs text-[#F97316] mb-3 uppercase tracking-[0.2em] font-bold">
 {categories.find(c => c.id === book.category)?.label || book.category}
 </div>
 <h3 className="text-xl font-bold text-white mb-3 leading-tight group-hover:text-[#F97316] transition-colors duration-300">
 {book.title}
 </h3>
 <p className="text-gray-400 leading-relaxed line-clamp-2 text-sm">
 {book.description}
 </p>
 </div>
 </motion.div>
 ))}
 </AnimatePresence>
 {!loading && !error && books.length === 0 && (
 <div className="col-span-full w-full text-center text-gray-600 py-12">
 No books found in this category.
 </div>
 )}
 {!loading && error && (
 <div className="col-span-full w-full text-center py-16 px-4 bg-white/5 rounded-2xl border border-white/5 mt-4 mx-2 md:mx-0">
 <h3 className="text-xl font-medium text-amber mb-2">We are currently updating our catalog</h3>
 <p className="text-gray-400">Please check back later to explore our amazing collection of books.</p>
 </div>
 )}
 </motion.div>
 
 {hasMore && books.length > 0 && (
 <div className="mt-12 flex justify-center">
 <button
 onClick={handleLoadMore}
 disabled={loadingMore}
 className="px-8 py-3 rounded-full border border-amber/30 text-amber font-medium hover:bg-amber/10 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
 >
 {loadingMore ? (
 <>
 <div className="w-4 h-4 border-2 border-amber border-t-transparent rounded-full animate-spin"></div>
 Loading...
 </>
 ) : (
 'Load More Books'
 )}
 </button>
 </div>
 )}
 </div>
 )}
 </div>
 </section>
 );
}

