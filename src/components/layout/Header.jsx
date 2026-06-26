import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { ShoppingBag, Moon, Sun, Heart, SlidersHorizontal } from 'lucide-react';
import { toggleTheme, selectIsDark } from '../../features/theme/themeSlice';
import { selectFavoriteCount } from '../../features/favorites/favoritesSlice';
import { toggleSidebar } from '../../features/filters/filtersSlice';

export default function Header({ activeView, onViewChange }) {
  const dispatch      = useDispatch();
  const isDark        = useSelector(selectIsDark);
  const favCount      = useSelector(selectFavoriteCount);

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-white/80 dark:bg-[#0f1117]/80 backdrop-blur-xl border-b border-gray-200/60 dark:border-white/[0.06]" />

      <div className="relative max-w-screen-xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        {/* Brand */}
        <motion.div
          className="flex items-center gap-2.5 cursor-pointer select-none"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => onViewChange('catalog')}
        >
          <div
            className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0"
            style={{ background: 'linear-gradient(135deg, #5b6ef5, #7b5af5)' }}
          >
            <ShoppingBag className="w-4 h-4 text-white" strokeWidth={2} />
          </div>
          <span className="font-bold text-lg text-gray-900 dark:text-white tracking-tight hidden sm:block">
            Product<span className="text-brand-500">Explorer</span>
          </span>
        </motion.div>

        {/* Nav tabs */}
        <nav className="flex items-center gap-1 bg-gray-100/80 dark:bg-white/[0.06] rounded-xl p-1">
          {[
            { key: 'catalog',   label: 'Catalog' },
            { key: 'favorites', label: 'Favorites', badge: favCount },
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => onViewChange(tab.key)}
              className={`
                relative px-4 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 flex items-center gap-1.5
                ${activeView === tab.key
                  ? 'bg-white dark:bg-white/10 text-gray-900 dark:text-white shadow-sm'
                  : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200'}
              `}
            >
              {tab.key === 'favorites' && <Heart className="w-3.5 h-3.5" />}
              {tab.label}
              {tab.badge > 0 && (
                <motion.span
                  key={tab.badge}
                  initial={{ scale: 0.5 }}
                  animate={{ scale: 1 }}
                  className="inline-flex items-center justify-center w-4 h-4 text-[10px] font-bold rounded-full bg-brand-500 text-white"
                >
                  {tab.badge > 99 ? '99+' : tab.badge}
                </motion.span>
              )}
            </button>
          ))}
        </nav>

        {/* Right actions */}
        <div className="flex items-center gap-2">
          {/* Mobile filter trigger (only visible on small screens) */}
          <motion.button
            whileTap={{ scale: 0.92 }}
            onClick={() => dispatch(toggleSidebar())}
            className="lg:hidden w-9 h-9 flex items-center justify-center rounded-xl
                       bg-gray-100 dark:bg-white/[0.06] text-gray-600 dark:text-gray-300
                       hover:bg-gray-200 dark:hover:bg-white/10 transition-colors"
            aria-label="Open filters"
          >
            <SlidersHorizontal className="w-4 h-4" />
          </motion.button>

          {/* Theme toggle */}
          <motion.button
            whileTap={{ scale: 0.92 }}
            onClick={() => dispatch(toggleTheme())}
            className="w-9 h-9 flex items-center justify-center rounded-xl
                       bg-gray-100 dark:bg-white/[0.06] text-gray-600 dark:text-gray-300
                       hover:bg-gray-200 dark:hover:bg-white/10 transition-colors"
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            <AnimatedThemeIcon isDark={isDark} />
          </motion.button>
        </div>
      </div>
    </header>
  );
}

function AnimatedThemeIcon({ isDark }) {
  return (
    <motion.div
      key={isDark ? 'moon' : 'sun'}
      initial={{ rotate: -30, opacity: 0 }}
      animate={{ rotate: 0, opacity: 1 }}
      exit={{ rotate: 30, opacity: 0 }}
      transition={{ duration: 0.2 }}
    >
      {isDark
        ? <Sun className="w-4 h-4" />
        : <Moon className="w-4 h-4" />}
    </motion.div>
  );
}
