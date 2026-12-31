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

// Lazy-load the 3D WebGL bookshelf (no SSR)
const NewsletterBookshelf = dynamic(
  () =>
    import('@/components/ui/newsletter-bookshelf').then(
      (mod) => mod.NewsletterBookshelf
    ),
  {
    ssr: false,
    loading: () => (
      <div className="w-full h-[620px] rounded-2xl bg-[#161618] border border-white/[0.08] flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-10 h-10 rounded-full border-2 border-[#E8822A]/30 border-t-[#E8822A] animate-spin" />
          <span className="font-sans text-[11px] uppercase tracking-[0.22em] text-[#9E9A90]">
            Assembling 3D Bookshelf…
          </span>
        </div>
      </div>
    ),
  }
);

const categories = [
  { id: 'all', label: 'All' },
  { id: 'bible', label: 'Bibles' },
  { id: 'children', label: 'Children' },
  { id: 'adult', label: 'Adults' },
  { id: 'documentary', label: 'Documentary' },
  { id: 'devotional', label: 'Devotionals' },
];

type ViewMode = 'shelf' | 'grid';

function CardSkeleton() {
  return (
    <div className="rounded-2xl border border-white/[0.06] bg-[#161618] overflow-hidden flex flex-col h-[400px]">
      <Skeleton className="h-[65%] w-full bg-white/[0.04] rounded-none" />
      <div className="p-5 space-y-3 flex-1">
        <Skeleton className="h-3 w-20 bg-[#E8822A]/15" />
        <Skeleton className="h-5 w-3/4 bg-white/[0.06]" />
        <Skeleton className="h-3 w-full bg-white/[0.04]" />
      </div>
    </div>
  );
}

function BookCard({ book, index }: { book: Book; index: number }) {
  const categoryLabel =
    categories.find((c) => c.id === book.category)?.label || book.category;

  return (
    <motion.div
      layout
      key={`${book.id}-${index}`}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 8 }}
      transition={{ duration: 0.3, delay: index * 0.04, ease: 'easeOut' }}
      className="flex-none w-[82vw] md:w-auto snap-center group relative bg-[#161618] border border-white/[0.07] rounded-2xl overflow-hidden hover:border-[#E8822A]/40 transition-all duration-300 flex flex-col hover:-translate-y-1"
    >
      {/* Cover image */}
      <div className="aspect-[3/4] overflow-hidden relative bg-[#0B0B0C]">
        {book.image ? (
          <Image
            src={book.image}
            alt={book.title}
            fill
            priority={index < 4}
            sizes="(max-width: 768px) 82vw, (max-width: 1200px) 50vw, 25vw"
            className="object-cover group-hover:scale-[1.03] transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center gap-3 text-white/15">
            <BookOpenIcon size={36} className="opacity-40" />
            <span className="font-sans text-xs text-[#9E9A90]">No cover</span>
          </div>
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-[#161618] via-transparent to-transparent" />

        {/* Category pill */}
        <div className="absolute top-3.5 left-3.5">
          <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.18em] text-[#E8822A] bg-[#0B0B0C]/85 backdrop-blur-sm border border-[#E8822A]/25 px-3 py-1 rounded-full">
            {categoryLabel}
          </span>
        </div>
      </div>

      {/* Info */}
      <div className="p-5 flex flex-col flex-1 justify-between">
        <div>
          <h3 className="font-display text-xl font-semibold text-[#F4F1EA] mb-1 leading-tight group-hover:text-[#E8822A] transition-colors duration-200 line-clamp-2">
            {book.title}
          </h3>
          {book.author && (
            <p className="font-sans text-[11px] text-[#9E9A90] font-medium mb-2.5 uppercase tracking-[0.1em]">
              {book.author}
            </p>
          )}
          <p className="text-[#F4F1EA]/55 text-sm font-light leading-relaxed line-clamp-2 font-sans">
            {book.description}
          </p>
        </div>

        <div className="mt-4 pt-3 border-t border-white/[0.05] flex items-center justify-between text-[#E8822A] font-sans text-xs font-medium uppercase tracking-[0.14em]">
          <span>Explore Title</span>
          <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
        </div>
      </div>
    </motion.div>
  );
}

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
    <section id="shop" className="py-20 sm:py-28 bg-[#0B0B0C] relative z-10 border-t border-white/[0.06]">
      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        {/* Section header */}
        <div className="flex flex-col items-center mb-12 sm:mb-14 text-center">
          <div className="flex items-center gap-3 mb-4">
            <span className="h-px w-6 bg-[#E8822A]/40" />
            <span className="font-sans text-[11px] font-medium uppercase tracking-[0.24em] text-[#E8822A]">
              02 &mdash; Library
            </span>
            <span className="h-px w-6 bg-[#E8822A]/40" />
          </div>

          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-semibold text-[#F4F1EA] mb-4">
            Our Collection
          </h2>
          <p className="font-sans text-[#9E9A90] font-light text-sm sm:text-base max-w-xl mx-auto mb-8 sm:mb-10 leading-relaxed">
            Explore our carefully curated selection of spiritual resources, designed to inspire,
            comfort, and guide you on your journey.
          </p>

          {/* Controls row */}
          <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-5 w-full justify-center">
            <div className="flex flex-wrap justify-center gap-2">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setActiveCategory(category.id)}
                  className={`px-4 sm:px-5 py-2 rounded-full font-sans text-xs font-medium tracking-[0.1em] uppercase transition-all duration-200 border ${
                    activeCategory === category.id
                      ? 'bg-[#E8822A] text-[#0B0B0C] border-[#E8822A] font-semibold'
                      : 'bg-[#161618] text-[#9E9A90] border-white/[0.08] hover:border-white/20 hover:text-[#F4F1EA]'
                  }`}
                >
                  {category.label}
                </button>
              ))}
            </div>

            {/* View toggle */}
            <div className="flex items-center gap-1 p-1 rounded-full bg-[#161618] border border-white/[0.08]">
              <button
                onClick={() => setViewMode('shelf')}
                title="3D Bookshelf View"
                className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full font-sans text-xs font-medium uppercase tracking-[0.1em] transition-colors ${
                  viewMode === 'shelf'
                    ? 'bg-[#E8822A] text-[#0B0B0C] font-semibold'
                    : 'text-[#9E9A90] hover:text-[#F4F1EA]'
                }`}
              >
                <Layers size={13} />
                <span>3D Shelf</span>
              </button>
              <button
                onClick={() => setViewMode('grid')}
                title="Grid View"
                className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full font-sans text-xs font-medium uppercase tracking-[0.1em] transition-colors ${
                  viewMode === 'grid'
                    ? 'bg-[#E8822A] text-[#0B0B0C] font-semibold'
                    : 'text-[#9E9A90] hover:text-[#F4F1EA]'
                }`}
              >
                <LayoutGrid size={13} />
                <span>Grid</span>
              </button>
            </div>
          </div>
        </div>

        {/* Shelf View */}
        <AnimatePresence mode="wait">
          {viewMode === 'shelf' && !loading && !error && bookshelfItems.length > 0 && (
            <motion.div
              key="shelf-view"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35 }}
              className="relative"
            >
              <NewsletterBookshelf
                items={bookshelfItems}
                height={shelfHeight}
                brand="Dayspring"
              />

              <div className="flex items-center justify-center mt-5 text-center px-4">
                <span className="font-sans text-[11px] text-[#9E9A90] uppercase tracking-[0.18em]">
                  Drag horizontally to navigate &middot; Hover to lift &middot; Click to inspect in 3D
                </span>
              </div>
            </motion.div>
          )}

          {/* Grid View */}
          {(viewMode === 'grid' || loading) && (
            <motion.div
              key="grid-view"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3 }}
              className="flex flex-col"
            >
              {loading ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {[...Array(8)].map((_, i) => (
                    <CardSkeleton key={i} />
                  ))}
                </div>
              ) : error ? (
                <div className="col-span-full w-full text-center py-16 px-4 bg-[#161618] rounded-2xl border border-white/[0.06]">
                  <BookOpenIcon size={34} className="text-[#E8822A]/50 mx-auto mb-4" />
                  <h3 className="font-display text-2xl text-[#F4F1EA] mb-2">
                    Currently updating our catalog
                  </h3>
                  <p className="font-sans text-[#9E9A90] font-light text-sm">
                    Please check back later to explore our collection.
                  </p>
                </div>
              ) : books.length === 0 ? (
                <div className="col-span-full w-full text-center py-12 font-sans text-[#9E9A90]">
                  No books found in this category.
                </div>
              ) : (
                <>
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

                  {hasMore && books.length > 0 && (
                    <div className="mt-12 flex justify-center">
                      <button
                        onClick={handleLoadMore}
                        disabled={loadingMore}
                        className="flex items-center gap-2.5 px-7 py-3.5 rounded-full border border-[#E8822A]/35 text-[#E8822A] font-sans font-semibold text-xs uppercase tracking-[0.14em] hover:bg-[#E8822A] hover:text-[#0B0B0C] transition-all duration-200 disabled:opacity-40"
                      >
                        {loadingMore ? (
                          <>
                            <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                            Loading…
                          </>
                        ) : (
                          <>
                            Load More Books
                            <ChevronRight size={15} />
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

        {viewMode === 'shelf' && !loading && (error || bookshelfItems.length === 0) && (
          <div className="text-center py-16 font-sans text-[#9E9A90]">
            {error ? 'Could not load books.' : 'No books in this category.'}
          </div>
        )}
      </div>
    </section>
  );
}
