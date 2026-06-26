import React, { useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Check, SlidersHorizontal, RotateCcw } from 'lucide-react';
import { toTitleCase } from '../../utils/helpers';
import {
  toggleCategory,
  clearCategories,
  setSortOption,
  closeSidebar,
  resetFilters,
  selectSelectedCategories,
  selectSortOption,
  selectSidebarOpen,
} from '../../features/filters/filtersSlice';

const SORT_OPTIONS = [
  { value: 'default',    label: 'Relevance' },
  { value: 'price_asc',  label: 'Price: Low → High' },
  { value: 'price_desc', label: 'Price: High → Low' },
  { value: 'rating_desc',label: 'Rating: High → Low' },
  { value: 'name_asc',   label: 'Name: A → Z' },
];

function FilterContent({ categories }) {
  const dispatch   = useDispatch();
  const selected   = useSelector(selectSelectedCategories);
  const sortOption = useSelector(selectSortOption);

  const handleCategoryToggle = useCallback((cat) => dispatch(toggleCategory(cat)), [dispatch]);
  const handleSortChange     = useCallback((v)   => dispatch(setSortOption(v)),    [dispatch]);
  const handleReset          = useCallback(()    => dispatch(resetFilters()),       [dispatch]);

  const hasActiveFilters = selected.length > 0 || sortOption !== 'default';

  return (
    <div className="flex flex-col gap-6 h-full overflow-y-auto hide-scrollbar pb-4">
      {/* Header row */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-gray-900 dark:text-white font-semibold">
          <SlidersHorizontal className="w-4 h-4 text-brand-500" />
          Filters
        </div>
        {hasActiveFilters && (
          <button
            onClick={handleReset}
            className="flex items-center gap-1 text-xs text-brand-500 hover:text-brand-600 font-medium transition-colors"
          >
            <RotateCcw className="w-3 h-3" />
            Reset
          </button>
        )}
      </div>

      {/* Sort */}
      <section>
        <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-400 dark:text-gray-500 mb-3">
          Sort by
        </h3>
        <div className="flex flex-col gap-1">
          {SORT_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              onClick={() => handleSortChange(opt.value)}
              className={`
                flex items-center justify-between w-full px-3 py-2 rounded-lg text-sm font-medium
                transition-all duration-150 text-left
                ${sortOption === opt.value
                  ? 'bg-brand-50 dark:bg-brand-950/60 text-brand-600 dark:text-brand-400'
                  : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-white/[0.05]'}
              `}
            >
              {opt.label}
              {sortOption === opt.value && (
                <Check className="w-3.5 h-3.5 flex-shrink-0" />
              )}
            </button>
          ))}
        </div>
      </section>

      {/* Divider */}
      <div className="border-t border-gray-200 dark:border-white/[0.06]" />

      {/* Categories */}
      <section>
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-400 dark:text-gray-500">
            Category
          </h3>
          {selected.length > 0 && (
            <button
              onClick={() => dispatch(clearCategories())}
              className="text-xs text-gray-400 hover:text-brand-500 transition-colors"
            >
              Clear ({selected.length})
            </button>
          )}
        </div>

        <div className="flex flex-col gap-0.5">
          {categories.map((cat) => {
            const isSelected = selected.includes(cat);
            return (
              <button
                key={cat}
                onClick={() => handleCategoryToggle(cat)}
                className={`
                  flex items-center gap-3 w-full px-3 py-2.5 rounded-lg text-sm
                  transition-all duration-150 text-left group
                  ${isSelected
                    ? 'bg-brand-50 dark:bg-brand-950/50 text-brand-700 dark:text-brand-300'
                    : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-white/[0.04]'}
                `}
              >
                {/* Custom checkbox */}
                <span
                  className={`
                    w-4 h-4 rounded flex-shrink-0 flex items-center justify-center border transition-all
                    ${isSelected
                      ? 'bg-brand-500 border-brand-500'
                      : 'border-gray-300 dark:border-gray-600 group-hover:border-brand-400'}
                  `}
                >
                  {isSelected && <Check className="w-2.5 h-2.5 text-white" strokeWidth={3} />}
                </span>
                <span className="truncate font-medium">{toTitleCase(cat)}</span>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}

/* Desktop sidebar — always visible on lg+ */
export function DesktopFilterSidebar({ categories }) {
  return (
    <aside className="hidden lg:block w-56 flex-shrink-0 sticky top-20 self-start">
      <div className="bg-white dark:bg-white/[0.03] border border-gray-200 dark:border-white/[0.06] rounded-2xl p-5">
        <FilterContent categories={categories} />
      </div>
    </aside>
  );
}

/* Mobile slide-over sheet */
export function MobileFilterSheet({ categories }) {
  const dispatch  = useDispatch();
  const isOpen    = useSelector(selectSidebarOpen);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm lg:hidden"
            onClick={() => dispatch(closeSidebar())}
          />

          {/* Sheet */}
          <motion.div
            key="sheet"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 300 }}
            className="fixed right-0 top-0 bottom-0 z-50 w-72 bg-white dark:bg-[#161820] shadow-2xl lg:hidden flex flex-col"
          >
            <div className="flex items-center justify-between p-5 border-b border-gray-200 dark:border-white/[0.06]">
              <span className="font-semibold text-gray-900 dark:text-white">Filters</span>
              <button
                onClick={() => dispatch(closeSidebar())}
                className="w-8 h-8 flex items-center justify-center rounded-lg text-gray-500 hover:bg-gray-100 dark:hover:bg-white/[0.06] transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-5">
              <FilterContent categories={categories} />
            </div>
            <div className="p-4 border-t border-gray-200 dark:border-white/[0.06]">
              <button
                onClick={() => dispatch(closeSidebar())}
                className="w-full h-11 rounded-xl text-sm font-semibold text-white transition-all"
                style={{ background: 'linear-gradient(135deg, #5b6ef5, #7b5af5)' }}
              >
                Apply Filters
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
