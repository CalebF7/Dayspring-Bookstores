'use client';

import { useState, useEffect, useRef, useMemo } from 'react';
import dynamic from 'next/dynamic';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { Book } from '@/lib/supabase';
import { Skeleton } from '@/components/ui/skeleton';
import { getBooksAction } from '@/app/actions';
import type { NewsletterBookshelfItem } from '@/components/ui/newsletter-bookshelf';
import { LayoutGrid, BookOpen as BookOpenIcon, ChevronRight, Layers } from 'lucide-react';

// ── Lazy-load the official Componentry 3D WebGL bookshelf (no SSR) ────────────
const NewsletterBookshelf = dynamic(
  () =>
    import('@/components/ui/newsletter-bookshelf').then(
      (mod) => mod.NewsletterBookshelf
    ),
  {
    ssr: false,
    loading: () => (
      <div className="w-full h-[620px] rounded-3xl bg-[#0c0c0e] border border-white/10 flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 rounded-full border-2 border-[#E8822A]/30 border-t-[#E8822A] animate-spin" />
          <span className="font-jakarta text-[11px] uppercase tracking-[0.25em] text-white/40">
            Assembling 3D Bookshelf…
          </span>
        </div>
      </div>
    ),
  }
);

// ── Category tabs ────────────────────────────────────────────────────────────
const categories = [
  { id: 'all', label: 'All' },
  { id: 'bible', label: 'Bibles' },
  { id: 'children', label: 'Children' },
  { id: 'adult', label: 'Adults' },
  { id: 'documentary', label: 'Documentary' },
  { id: 'devotional', label: 'Devotionals' },
];

type ViewMode = 'shelf' | 'grid';

// ── Skeleton card ────────────────────────────────────────────────────────────
function CardSkeleton() {
  return (
    <div className="rounded-2xl border border-white/[0.05] bg-[#141415] overflow-hidden flex flex-col h-[400px]">
      <Skeleton className="h-[65%] w-full bg-white/5 rounded-none" />
      <div className="p-5 space-y-3 flex-1">
        <Skeleton className="h-3 w-20 bg-[#E8822A]/15" />
        <Skeleton className="h-5 w-3/4 bg-white/5" />
        <Skeleton className="h-3 w-full bg-white/5" />
      </div>
    </div>
  );
}

// ── Book card (grid mode) ────────────────────────────────────────────────────
function BookCard({ book, index }: { book: Book; index: number }) {
  const categoryLabel =
    categories.find((c) => c.id === book.category)?.label || book.category;

  return (
    <motion.div
      layout
      key={`${book.id}-${index}`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 10 }}
      transition={{ duration: 0.35, delay: index * 0.04, ease: 'easeOut' }}
      className="flex-none w-[82vw] md:w-auto snap-center group relative bg-[#141415] border border-white/[0.07] rounded-2xl overflow-hidden hover:border-[#E8822A]/35 transition-all duration-500 flex flex-col book-card-glow"
      whileHover={{ y: -6 }}
    >
      {/* Cover image */}
      <div className="aspect-[3/4] overflow-hidden relative bg-gradient-to-br from-white/[0.03] to-transparent">
        {/* Warm ambient glow behind cover */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(232,130,42,0.06)_0%,_transparent_70%)]" />

        {book.image ? (
          <Image
            src={book.image}
            alt={book.title}
            fill
            priority={index < 4}
            sizes="(max-width: 768px) 82vw, (max-width: 1200px) 50vw, 25vw"
            className="object-cover group-hover:scale-105 transition-transform duration-700"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center gap-3 text-white/10">
            <BookOpenIcon size={40} className="opacity-30" />
            <span className="font-jakarta text-xs opacity-50">No cover</span>
          </div>
        )}

        {/* Bottom fade-to-card */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#141415] via-[#141415]/10 to-transparent" />

        {/* Category pill floating on image */}
        <div className="absolute top-4 left-4">
          <span className="font-jakarta text-[10px] font-bold uppercase tracking-[0.2em] text-[#E8822A] bg-[#141415]/80 backdrop-blur-sm border border-[#E8822A]/25 px-3 py-1 rounded-full">
            {categoryLabel}
          </span>
        </div>
      </div>

      {/* Info */}
      <div className="p-5 flex flex-col flex-1 justify-between">
        <div>
          <h3 className="font-display text-[1.15rem] font-bold text-white mb-1.5 leading-tight group-hover:text-[#E8822A] transition-colors duration-300 line-clamp-2">
            {book.title}
          </h3>
          {book.author && (
            <p className="font-jakarta text-[11px] text-[#F4F1EA]/35 font-light mb-2 uppercase tracking-[0.1em]">
              {book.author}
            </p>
          )}
          <p className="text-[#F4F1EA]/40 text-sm font-light leading-relaxed line-clamp-2 font-jakarta">
            {book.description}
          </p>
        </div>

        {/* View details link */}
        <div className="mt-4 overflow-hidden">
          <div className="flex items-center gap-2 text-[#E8822A] font-jakarta text-xs font-semibold uppercase tracking-[0.15em] opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
            View Details
            <ChevronRight size={13} />
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// ── Main component ───────────────────────────────────────────────────────────
interface BookGridProps {
  initialBooks: Book[];
  initialError?: boolean;
}

export default function BookGrid({ initialBooks, initialError = false }: BookGridProps) {
  const [activeCategory, setActiveCategory] = useState('all');
  const [books, setBooks] = useState<Book[]>(initialBooks);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(initialError);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(initialBooks.length === 8);
  const [loadingMore, setLoadingMore] = useState(false);
  const [viewMode, setViewMode] = useState<ViewMode>('shelf');
  const [shelfHeight, setShelfHeight] = useState(620);
  const isFirstRender = useRef(true);

  useEffect(() => {
    const handleResize = () => {
      setShelfHeight(window.innerWidth < 640 ? 480 : 620);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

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
      setBooks((prev) => [...prev, ...res.data]);
      setPage(nextPage);
      setHasMore(res.data.length === 8);
    } else {
      setHasMore(false);
    }
    setLoadingMore(false);
  };

  // Convert books into official Componentry NewsletterBookshelfItem[]
  const bookshelfItems: NewsletterBookshelfItem[] = useMemo(() => {
    if (!books || books.length === 0) return [];
    return books.map((book, index) => {
      const categoryLabel =
        categories.find((c) => c.id === book.category)?.label || book.category;
      return {
        id: book.id || `book-${index}`,
        title: book.title || 'Untitled Book',
        date: (book.author || categoryLabel || 'Dayspring').toUpperCase(),
        subtitle: book.description || 'A timeless volume from Dayspring Bookstores.',
        href: '#',
      };
    });
  }, [books]);

  return (
    <section id="shop" className="py-16 sm:py-24 bg-black relative z-10">
      {/* Subtle top glow */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[200px] pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse, rgba(232,130,42,0.06) 0%, transparent 70%)',
        }}
      />

      <div className="container mx-auto px-4 sm:px-6 relative z-10">

        {/* ── Section header ── */}
        <div className="flex flex-col items-center mb-10 sm:mb-14 text-center">
          <span className="inline-block font-jakarta text-[11px] font-semibold uppercase tracking-[0.28em] text-[#E8822A] mb-4 sm:mb-5 opacity-80">
            ✦ &nbsp;Library
          </span>
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-4 sm:mb-5">
            Our Collection
          </h2>
          <p className="font-jakarta text-[#F4F1EA]/45 font-light text-sm sm:text-base max-w-xl mx-auto mb-8 sm:mb-10 leading-relaxed">
            Explore our carefully curated selection of spiritual resources, designed to inspire,
            comfort, and guide you on your journey.
          </p>

          {/* ── Controls row: category tabs + view toggle ── */}
          <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-5 w-full justify-center">
            {/* Category tabs */}
            <div className="flex flex-wrap justify-center gap-1.5 sm:gap-2">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setActiveCategory(category.id)}
                  className={`px-4 sm:px-5 py-2 rounded-full font-jakarta text-[11px] sm:text-[12px] font-semibold tracking-[0.1em] uppercase transition-all duration-300 border ${
                    activeCategory === category.id
                      ? 'bg-[#E8822A] text-[#0B0B0C] border-[#E8822A] shadow-[0_0_20px_rgba(232,130,42,0.3)]'
                      : 'bg-white/[0.03] text-[#F4F1EA]/50 border-white/[0.08] hover:bg-white/[0.07] hover:text-white'
                  }`}
                >
                  {category.label}
                </button>
              ))}
            </div>

            {/* View toggle */}
            <div className="flex items-center gap-1 p-1 rounded-xl bg-white/[0.04] border border-white/[0.07]">
              <button
                onClick={() => setViewMode('shelf')}
                title="3D Bookshelf View"
                className={`flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 rounded-lg font-jakarta text-[11px] sm:text-[12px] font-semibold uppercase tracking-[0.1em] transition-all duration-250 ${
                  viewMode === 'shelf'
                    ? 'bg-[#E8822A] text-[#0B0B0C] shadow-[0_0_12px_rgba(232,130,42,0.2)]'
                    : 'text-[#F4F1EA]/40 hover:text-white'
                }`}
              >
                <Layers size={14} />
                <span>3D Shelf</span>
              </button>
              <button
                onClick={() => setViewMode('grid')}
                title="Grid View"
                className={`flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 rounded-lg font-jakarta text-[11px] sm:text-[12px] font-semibold uppercase tracking-[0.1em] transition-all duration-250 ${
                  viewMode === 'grid'
                    ? 'bg-[#E8822A] text-[#0B0B0C] shadow-[0_0_12px_rgba(232,130,42,0.2)]'
                    : 'text-[#F4F1EA]/40 hover:text-white'
                }`}
              >
                <LayoutGrid size={14} />
                <span>Grid</span>
              </button>
            </div>
          </div>
        </div>

        {/* ── SHELF VIEW (Componentry 3D Bookshelf) ── */}
        <AnimatePresence mode="wait">
          {viewMode === 'shelf' && !loading && !error && bookshelfItems.length > 0 && (
            <motion.div
              key="shelf-view"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.5 }}
              className="relative"
            >
              <NewsletterBookshelf
                items={bookshelfItems}
                height={shelfHeight}
                brand="Dayspring"
              />

              {/* Shelf-mode hint */}
              <div className="flex items-center justify-center gap-4 mt-5 text-center px-4">
                <span className="font-jakarta text-[10px] sm:text-[11px] text-white/30 uppercase tracking-[0.18em]">
                  Drag horizontally to navigate · Hover to lift · Click to inspect in 3D
                </span>
              </div>
            </motion.div>
          )}

          {/* ── GRID VIEW ── */}
          {(viewMode === 'grid' || loading) && (
            <motion.div
              key="grid-view"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.4 }}
              className="flex flex-col"
            >
              {loading ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {[...Array(8)].map((_, i) => (
                    <CardSkeleton key={i} />
                  ))}
                </div>
              ) : error ? (
                <div className="col-span-full w-full text-center py-16 px-4 bg-white/[0.03] rounded-2xl border border-white/[0.05]">
                  <BookOpenIcon size={36} className="text-[#E8822A]/40 mx-auto mb-4" />
                  <h3 className="font-display text-xl text-[#E8822A] mb-2">
                    Currently updating our catalog
                  </h3>
                  <p className="font-jakarta text-[#F4F1EA]/40 font-light">
                    Please check back later to explore our collection.
                  </p>
                </div>
              ) : books.length === 0 ? (
                <div className="col-span-full w-full text-center py-12 font-jakarta text-[#F4F1EA]/30">
                  No books found in this category.
                </div>
              ) : (
                <>
                  {/* Mobile: horizontal scroll / Desktop: grid */}
                  <div className="flex overflow-x-auto snap-x snap-mandatory -mx-4 px-4 sm:-mx-6 sm:px-6 pb-6 gap-4 sm:gap-5 md:grid md:grid-cols-2 md:gap-6 md:pb-0 md:px-0 md:mx-0 lg:grid-cols-4 no-scrollbar">
                    <AnimatePresence mode="popLayout">
                      {books.map((book, index) => (
                        <BookCard
                          key={`${book.id}-${index}`}
                          book={book}
                          index={index}
                        />
                      ))}
                    </AnimatePresence>
                  </div>

                  {/* Load more */}
                  {hasMore && books.length > 0 && (
                    <div className="mt-12 flex justify-center">
                      <button
                        onClick={handleLoadMore}
                        disabled={loadingMore}
                        className="flex items-center gap-3 px-8 py-3.5 rounded-full border border-[#E8822A]/25 text-[#E8822A] font-jakarta font-semibold text-sm uppercase tracking-[0.15em] hover:bg-[#E8822A]/08 hover:border-[#E8822A]/50 transition-all duration-300 disabled:opacity-40"
                      >
                        {loadingMore ? (
                          <>
                            <div className="w-4 h-4 border-2 border-[#E8822A] border-t-transparent rounded-full animate-spin" />
                            Loading…
                          </>
                        ) : (
                          <>
                            Load More Books
                            <ChevronRight size={16} />
                          </>
                        )}
                      </button>
                    </div>
                  )}
                </>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Empty-shelf fallback */}
        {viewMode === 'shelf' && !loading && (error || bookshelfItems.length === 0) && (
          <div className="text-center py-16 font-jakarta text-[#F4F1EA]/30">
            {error ? 'Could not load books.' : 'No books in this category.'}
          </div>
        )}
      </div>
    </section>
  );
}
