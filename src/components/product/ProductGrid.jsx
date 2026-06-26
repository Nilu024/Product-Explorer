import React, { useEffect, useCallback } from 'react';
import { useDispatch } from 'react-redux';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { setCurrentPage } from '../../features/filters/filtersSlice';
import ProductCard from './ProductCard';
import { getPaginationRange } from '../../utils/helpers';

/* ---- Pagination (desktop) ---- */
function Pagination({ currentPage, totalPages, totalProducts, perPage, onPageChange }) {
  const range = getPaginationRange(currentPage, totalPages);
  const start = (currentPage - 1) * perPage + 1;
  const end   = Math.min(currentPage * perPage, totalProducts);

  if (totalPages <= 1) return null;

  return (
    <nav className="flex flex-col items-center gap-3 pt-8" aria-label="Pagination">
      <span className="text-xs text-gray-400 dark:text-gray-500">
        Showing {start}–{end} of {totalProducts}
      </span>
      <div className="flex items-center gap-1.5 flex-wrap justify-center">
        <button
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className="h-9 px-4 rounded-xl border border-gray-200 dark:border-white/[0.08]
                     bg-white dark:bg-white/[0.04] text-sm font-medium
                     text-gray-600 dark:text-gray-300
                     hover:border-brand-400 hover:text-brand-600 dark:hover:text-brand-400
                     disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:border-gray-200
                     transition-all duration-150"
        >
          ← Prev
        </button>

        {range.map((item, i) =>
          item === '...' ? (
            <span key={`e${i}`} className="w-9 h-9 flex items-center justify-center text-gray-400 dark:text-gray-500">…</span>
          ) : (
            <button
              key={item}
              onClick={() => onPageChange(item)}
              aria-current={currentPage === item ? 'page' : undefined}
              className={`
                w-9 h-9 rounded-xl text-sm font-medium transition-all duration-150
                ${currentPage === item
                  ? 'text-white shadow-brand'
                  : 'border border-gray-200 dark:border-white/[0.08] bg-white dark:bg-white/[0.04] text-gray-600 dark:text-gray-300 hover:border-brand-400 hover:text-brand-600'}
              `}
              style={currentPage === item ? { background: 'linear-gradient(135deg, #5b6ef5, #7b5af5)' } : {}}
            >
              {item}
            </button>
          )
        )}

        <button
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          className="h-9 px-4 rounded-xl border border-gray-200 dark:border-white/[0.08]
                     bg-white dark:bg-white/[0.04] text-sm font-medium
                     text-gray-600 dark:text-gray-300
                     hover:border-brand-400 hover:text-brand-600 dark:hover:text-brand-400
                     disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:border-gray-200
                     transition-all duration-150"
        >
          Next →
        </button>
      </div>
    </nav>
  );
}

/* ---- Infinite scroll sentinel (mobile) ---- */
function InfiniteScrollSentinel({ onLoadMore, hasMore, isLoading }) {
  const { ref, inView } = useInView({ threshold: 0.1, rootMargin: '200px' });

  useEffect(() => {
    if (inView && hasMore && !isLoading) onLoadMore();
  }, [inView, hasMore, isLoading, onLoadMore]);

  return (
    <div ref={ref} className="flex justify-center py-6">
      {isLoading && (
        <div className="flex gap-1.5">
          {[0,1,2].map((i) => (
            <motion.div
              key={i}
              className="w-2 h-2 rounded-full bg-brand-400"
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 0.7, repeat: Infinity, delay: i * 0.15 }}
            />
          ))}
        </div>
      )}
      {!hasMore && !isLoading && (
        <p className="text-xs text-gray-400 dark:text-gray-500">You've seen everything ✨</p>
      )}
    </div>
  );
}

/* ---- ProductGrid ---- */
export default function ProductGrid({
  products,
  totalProducts,
  totalPages,
  currentPage,
  perPage,
  isMobile,
}) {
  const dispatch   = useDispatch();

  // Mobile: accumulate displayed products via local state
  const [mobileItems, setMobileItems] = React.useState([]);
  const [mobilePage,  setMobilePage]  = React.useState(1);

  // Reset when filtered set changes
  React.useEffect(() => {
    setMobileItems([]);
    setMobilePage(1);
  }, [totalProducts]);

  // On mobile, append next page worth of items
  React.useEffect(() => {
    if (!isMobile) return;
    const start = (mobilePage - 1) * perPage;
    const slice = products.slice(start, start + perPage);
    // Re-slice from all processed — but ProductGrid only gets current page for desktop
    // We pass ALL processed products from the page so mobile can slice itself
    setMobileItems((prev) => {
      if (mobilePage === 1) return slice;
      return [...prev, ...slice];
    });
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mobilePage, isMobile, totalProducts]);

  const handleLoadMore = useCallback(() => {
    if (mobilePage < totalPages) setMobilePage((p) => p + 1);
  }, [mobilePage, totalPages]);

  const handlePageChange = useCallback((page) => {
    dispatch(setCurrentPage(page));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [dispatch]);

  const displayItems = isMobile ? mobileItems : products;

  return (
    <div>
      <motion.div
        layout
        className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-5"
      >
        <AnimatePresence mode="popLayout">
          {displayItems.map((product, i) => (
            <motion.div
              key={product.id}
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3, delay: Math.min(i * 0.04, 0.3), ease: [0.16,1,0.3,1] }}
            >
              <ProductCard product={product} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Mobile: infinite scroll */}
      {isMobile && (
        <InfiniteScrollSentinel
          onLoadMore={handleLoadMore}
          hasMore={mobilePage < totalPages}
          isLoading={false}
        />
      )}

      {/* Desktop: pagination */}
      {!isMobile && (
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          totalProducts={totalProducts}
          perPage={perPage}
          onPageChange={handlePageChange}
        />
      )}
    </div>
  );
}
