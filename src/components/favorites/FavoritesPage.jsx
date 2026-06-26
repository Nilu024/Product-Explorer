import React, { useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Trash2, ShoppingBag } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { fetchAllProducts, PRODUCTS_QUERY_KEY } from '../../services/productService';
import { selectFavoriteIds, clearAllFavorites, selectFavoriteCount } from '../../features/favorites/favoritesSlice';
import ProductCard from '../product/ProductCard';

export default function FavoritesPage({ onBrowse }) {
  const dispatch   = useDispatch();
  const favIds     = useSelector(selectFavoriteIds);
  const favCount   = useSelector(selectFavoriteCount);

  const { data: allProducts = [] } = useQuery({
    queryKey: PRODUCTS_QUERY_KEY,
    queryFn:  fetchAllProducts,
    staleTime: 5 * 60 * 1000,
  });

  const favorites = useMemo(
    () => allProducts.filter((p) => favIds.has(p.id)),
    [allProducts, favIds]
  );

  if (favCount === 0) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col items-center justify-center py-24 gap-5 text-center"
      >
        <div className="w-20 h-20 rounded-3xl flex items-center justify-center
                        bg-rose-50 dark:bg-rose-950/30 border border-rose-100 dark:border-rose-900/30">
          <Heart className="w-9 h-9 text-rose-400" strokeWidth={1.5} />
        </div>
        <div>
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-1">No favorites yet</h2>
          <p className="text-gray-500 dark:text-gray-400 text-sm max-w-xs">
            Tap the heart on any product to save it here for later.
          </p>
        </div>
        <button
          onClick={onBrowse}
          className="flex items-center gap-2 h-11 px-6 rounded-xl text-sm font-semibold text-white
                     transition-all hover:opacity-90 active:scale-[0.98]"
          style={{ background: 'linear-gradient(135deg, #5b6ef5, #7b5af5)' }}
        >
          <ShoppingBag className="w-4 h-4" />
          Browse Products
        </button>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      {/* Page header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
            <Heart className="w-5 h-5 text-rose-500 fill-rose-500" />
            Saved Favorites
          </h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">
            {favCount} item{favCount !== 1 ? 's' : ''} saved
          </p>
        </div>

        <button
          onClick={() => dispatch(clearAllFavorites())}
          className="flex items-center gap-1.5 h-9 px-4 rounded-xl text-sm font-medium
                     text-red-500 dark:text-red-400
                     bg-red-50 dark:bg-red-950/30 border border-red-100 dark:border-red-900/30
                     hover:bg-red-100 dark:hover:bg-red-950/50 transition-colors"
        >
          <Trash2 className="w-3.5 h-3.5" />
          Clear all
        </button>
      </div>

      {/* Grid */}
      <motion.div
        layout
        className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-5"
      >
        <AnimatePresence mode="popLayout">
          {favorites.map((product, i) => (
            <motion.div
              key={product.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.85, transition: { duration: 0.2 } }}
              transition={{ delay: i * 0.05, duration: 0.35, ease: [0.16,1,0.3,1] }}
            >
              <ProductCard product={product} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
}
