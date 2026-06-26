import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { PackageX, RefreshCw } from 'lucide-react';
import { useProcessedProducts, PRODUCTS_PER_PAGE } from '../hooks/useProcessedProducts';
import { DesktopFilterSidebar, MobileFilterSheet } from '../components/filters/FilterSidebar';
import SearchBar from '../components/ui/SearchBar';
import ProductGrid from '../components/product/ProductGrid';
import ProductGridSkeleton from '../components/ui/ProductGridSkeleton';
import { selectSearchQuery, selectSelectedCategories, resetFilters } from '../features/filters/filtersSlice';

function ResultsBar({ total, query, categories }) {
  return (
    <div className="flex items-center justify-between gap-4 min-h-[1.5rem]">
      <motion.p
        key={`${total}-${query}-${categories.join(',')}`}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="text-sm text-gray-500 dark:text-gray-400"
      >
        {total > 0
          ? <><span className="font-semibold text-gray-900 dark:text-white">{total}</span> product{total !== 1 ? 's' : ''}</>
          : null}
      </motion.p>
    </div>
  );
}

function EmptyState({ query, categories, onReset }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col items-center py-20 gap-4 text-center"
    >
      <div className="w-16 h-16 rounded-2xl bg-gray-100 dark:bg-white/[0.05] flex items-center justify-center">
        <PackageX className="w-8 h-8 text-gray-400" />
      </div>
      <div>
        <h3 className="font-semibold text-gray-900 dark:text-white mb-1">No products found</h3>
        <p className="text-sm text-gray-500 dark:text-gray-400">
          {query ? `No results for "${query}"` : 'Try adjusting the filters'}
        </p>
      </div>
      <button
        onClick={onReset}
        className="flex items-center gap-1.5 h-9 px-4 rounded-xl text-sm font-medium
                   bg-gray-100 dark:bg-white/[0.06] text-gray-700 dark:text-gray-300
                   hover:bg-gray-200 dark:hover:bg-white/10 transition-colors"
      >
        <RefreshCw className="w-3.5 h-3.5" />
        Clear filters
      </button>
    </motion.div>
  );
}

export default function CatalogPage() {
  const dispatch   = useDispatch();
  const query      = useSelector(selectSearchQuery);
  const categories = useSelector(selectSelectedCategories);
  const [isMobile, setIsMobile] = useState(() => window.innerWidth < 768);

  useEffect(() => {
    const handler = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', handler);
    return () => window.removeEventListener('resize', handler);
  }, []);

  const {
    paginated,
    processed,
    totalProducts,
    totalPages,
    currentPage,
    categories: allCategories,
    isLoading,
    isError,
    error,
    refetch,
  } = useProcessedProducts();

  // For mobile infinite scroll, pass ALL processed products so ProductGrid can slice
  const gridProducts = isMobile ? processed : paginated;

  if (isError) {
    return (
      <div className="flex flex-col items-center py-20 gap-4 text-center">
        <div className="w-16 h-16 rounded-2xl bg-red-50 dark:bg-red-950/30 flex items-center justify-center">
          <PackageX className="w-8 h-8 text-red-400" />
        </div>
        <div>
          <h3 className="font-semibold text-gray-900 dark:text-white mb-1">Unable to load products</h3>
          <p className="text-sm text-gray-500 dark:text-gray-400">{error?.message || 'Please try again.'}</p>
        </div>
        <button
          onClick={() => refetch()}
          className="flex items-center gap-1.5 h-9 px-4 rounded-xl text-sm font-semibold text-white"
          style={{ background: 'linear-gradient(135deg, #5b6ef5, #7b5af5)' }}
        >
          <RefreshCw className="w-3.5 h-3.5" />
          Try again
        </button>
      </div>
    );
  }

  return (
    <div className="flex gap-6">
      {/* Desktop sidebar */}
      <DesktopFilterSidebar categories={allCategories} />

      {/* Main content */}
      <div className="flex-1 min-w-0 space-y-4">
        {/* Search + results row */}
        <div className="flex items-center gap-3">
          <SearchBar />
        </div>

        <ResultsBar total={totalProducts} query={query} categories={categories} />

        {isLoading ? (
          <ProductGridSkeleton count={10} />
        ) : totalProducts === 0 ? (
          <EmptyState
            query={query}
            categories={categories}
            onReset={() => dispatch(resetFilters())}
          />
        ) : (
          <ProductGrid
            products={gridProducts}
            totalProducts={totalProducts}
            totalPages={totalPages}
            currentPage={currentPage}
            perPage={PRODUCTS_PER_PAGE}
            isMobile={isMobile}
          />
        )}
      </div>

      {/* Mobile filter sheet */}
      <MobileFilterSheet categories={allCategories} />
    </div>
  );
}
