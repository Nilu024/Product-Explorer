import React, { useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X } from 'lucide-react';
import { setSearchQuery, selectSearchQuery } from '../../features/filters/filtersSlice';

export default function SearchBar() {
  const dispatch = useDispatch();
  const value    = useSelector(selectSearchQuery);

  const handleChange = useCallback((e) => dispatch(setSearchQuery(e.target.value)), [dispatch]);
  const handleClear  = useCallback(()  => dispatch(setSearchQuery('')), [dispatch]);

  return (
    <div className="relative flex-1 min-w-0">
      <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
      <input
        type="search"
        value={value}
        onChange={handleChange}
        placeholder="Search products…"
        className="
          w-full h-11 pl-10 pr-10 rounded-xl border border-gray-200 dark:border-white/[0.08]
          bg-white dark:bg-white/[0.04] text-gray-900 dark:text-white
          placeholder:text-gray-400 dark:placeholder:text-gray-500
          text-sm font-medium
          focus:outline-none focus:ring-2 focus:ring-brand-500/50 focus:border-brand-400 dark:focus:border-brand-500
          transition-all duration-200
        "
        autoComplete="off"
        spellCheck={false}
        aria-label="Search products"
      />
      <AnimatePresence>
        {value && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.15 }}
            onClick={handleClear}
            className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 flex items-center justify-center
                       rounded-full bg-gray-200 dark:bg-white/10 text-gray-500 dark:text-gray-400
                       hover:bg-gray-300 dark:hover:bg-white/20 transition-colors"
            aria-label="Clear search"
            type="button"
          >
            <X className="w-3 h-3" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
