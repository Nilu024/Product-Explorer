import React, { useState, useCallback, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Star, Info, Package, Zap } from 'lucide-react';
import toast from 'react-hot-toast';
import { toggleFavorite, selectIsFavorite } from '../../features/favorites/favoritesSlice';
import { openModal } from '../../features/modal/modalSlice';
import { formatPrice, toTitleCase } from '../../utils/helpers';

function StarRating({ rating }) {
  return (
    <div className="flex items-center gap-1">
      <div className="flex gap-0.5">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`w-3 h-3 ${
              star <= Math.round(rating)
                ? 'text-amber-400 fill-amber-400'
                : 'text-gray-300 dark:text-gray-600'
            }`}
          />
        ))}
      </div>
      <span className="text-xs text-gray-500 dark:text-gray-400 font-medium">{rating.toFixed(1)}</span>
    </div>
  );
}

export default function ProductCard({ product }) {
  const dispatch    = useDispatch();
  const isFav       = useSelector(selectIsFavorite(product.id));
  const [imgLoaded, setImgLoaded]   = useState(false);
  const [imgError,  setImgError]    = useState(false);
  const [hearts,    setHearts]      = useState([]); // floating hearts
  const heartRef    = useRef(0);

  const handleFavorite = useCallback((e) => {
    e.stopPropagation();
    const isAdding = !isFav;
    dispatch(toggleFavorite({ id: product.id, name: product.title }));

    if (isAdding) {
      // Spawn floating heart
      const id = ++heartRef.current;
      setHearts((h) => [...h, id]);
      setTimeout(() => setHearts((h) => h.filter((x) => x !== id)), 800);

      toast.custom((t) => (
        <motion.div
          initial={{ opacity: 0, y: 12, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -8, scale: 0.95 }}
          className={`
            flex items-center gap-3 px-4 py-3 rounded-xl shadow-toast
            bg-white dark:bg-[#1e2030] border border-gray-100 dark:border-white/[0.08]
            text-sm font-medium text-gray-800 dark:text-gray-100
            ${t.visible ? 'pointer-events-auto' : 'pointer-events-none'}
          `}
        >
          <span className="text-lg">❤️</span>
          <span>Added <strong className="text-gray-900 dark:text-white">{product.title.slice(0, 20)}{product.title.length > 20 ? '…' : ''}</strong> to Favorites</span>
        </motion.div>
      ), { duration: 2500, position: 'bottom-right' });
    }
  }, [dispatch, isFav, product]);

  const handleDetails = useCallback((e) => {
    e.stopPropagation();
    dispatch(openModal({ type: 'details', productName: product.title }));
  }, [dispatch, product.title]);

  const handleOrder = useCallback((e) => {
    e.stopPropagation();
    dispatch(openModal({ type: 'order', productName: product.title }));
  }, [dispatch, product.title]);

  const hasDiscount = product.discountPercentage > 0;

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className="group relative flex flex-col rounded-2xl overflow-hidden
                 bg-white dark:bg-white/[0.03]
                 border border-gray-100 dark:border-white/[0.07]
                 shadow-card hover:shadow-card-hover
                 hover:-translate-y-1
                 transition-all duration-300"
    >
      {/* Image area */}
      <div className="relative overflow-hidden bg-gray-50 dark:bg-white/[0.03]" style={{ aspectRatio: '4/3' }}>
        {/* Image zoom on hover via CSS group */}
        {!imgError ? (
          <>
            {!imgLoaded && (
              <div
                className="absolute inset-0 animate-shimmer"
                style={{
                  background: 'linear-gradient(90deg, #f3f4f6 25%, #e5e7eb 50%, #f3f4f6 75%)',
                  backgroundSize: '200% 100%',
                }}
              />
            )}
            <img
              src={product.thumbnail}
              alt={product.title}
              onLoad={() => setImgLoaded(true)}
              onError={() => setImgError(true)}
              loading="lazy"
              className={`
                w-full h-full object-contain p-3
                transition-all duration-500 ease-out
                group-hover:scale-105
                ${imgLoaded ? 'opacity-100' : 'opacity-0'}
              `}
            />
          </>
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <Package className="w-12 h-12 text-gray-300 dark:text-gray-600" />
          </div>
        )}

        {/* Glassmorphism overlay with action buttons — shows on hover */}
        <motion.div
          className="absolute inset-0 flex flex-col justify-end p-3 gap-2
                     opacity-0 group-hover:opacity-100 transition-opacity duration-200"
          style={{
            background: 'linear-gradient(to top, rgba(0,0,0,0.55) 0%, transparent 60%)',
          }}
        >
          {/* Quick action row */}
          <div className="flex gap-2">
            <button
              onClick={handleDetails}
              className="flex items-center justify-center gap-1.5 flex-1 h-9 px-3 rounded-xl text-xs font-semibold
                         bg-white/90 backdrop-blur-sm text-gray-900 hover:bg-white transition-colors"
            >
              <Info className="w-3 h-3" />
              Details
            </button>
            <button
              onClick={handleOrder}
              className="flex items-center justify-center gap-1.5 flex-1 h-9 px-3 rounded-xl text-xs font-semibold
                         text-white transition-colors"
              style={{ background: 'linear-gradient(135deg, #5b6ef5, #7b5af5)' }}
            >
              <Zap className="w-3 h-3" />
              Buy Now
            </button>
          </div>
        </motion.div>

        {/* Discount badge */}
        {hasDiscount && (
          <div className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-full text-[10px] font-bold text-white"
               style={{ background: 'linear-gradient(135deg, #ef4444, #f97316)' }}>
            -{Math.round(product.discountPercentage)}%
          </div>
        )}

        {/* Favourite button */}
        <div className="absolute top-2.5 right-2.5">
          <motion.button
            onClick={handleFavorite}
            whileTap={{ scale: 0.85 }}
            className={`
              w-8 h-8 rounded-full flex items-center justify-center
              backdrop-blur-md transition-all duration-200
              ${isFav
                ? 'bg-rose-500 text-white shadow-lg'
                : 'bg-white/80 dark:bg-black/40 text-gray-500 dark:text-gray-300 hover:bg-rose-50 hover:text-rose-500'}
            `}
            aria-label={isFav ? 'Remove from favorites' : 'Add to favorites'}
          >
            <Heart
              className={`w-3.5 h-3.5 transition-all ${isFav ? 'fill-white animate-heart-pop' : ''}`}
            />
          </motion.button>

          {/* Floating hearts */}
          <AnimatePresence>
            {hearts.map((id) => (
              <motion.div
                key={id}
                className="absolute top-0 right-0 pointer-events-none text-rose-500 text-base"
                initial={{ opacity: 1, y: 0, scale: 1 }}
                animate={{ opacity: 0, y: -42, scale: 0.5 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.7, ease: 'easeOut' }}
              >
                ❤️
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Card body */}
      <div className="flex flex-col gap-2 p-4 flex-1">
        {/* Category tag */}
        <span className="inline-flex w-fit px-2.5 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider
                         bg-brand-50 dark:bg-brand-950/50 text-brand-600 dark:text-brand-400">
          {toTitleCase(product.category)}
        </span>

        {/* Title */}
        <h3 className="font-semibold text-sm leading-snug text-gray-900 dark:text-white
                       line-clamp-2 flex-1 min-h-[2.6em]">
          {product.title}
        </h3>

        {/* Rating */}
        <StarRating rating={product.rating} />

        {/* Price row */}
        <div className="flex items-end justify-between mt-auto pt-1">
          <div className="flex flex-col">
            <span className="text-lg font-bold font-mono text-gray-900 dark:text-white leading-none">
              {formatPrice(product.price)}
            </span>
            {hasDiscount && (
              <span className="text-xs text-gray-400 line-through mt-0.5">
                {formatPrice(product.price / (1 - product.discountPercentage / 100))}
              </span>
            )}
          </div>

          {/* Stock indicator */}
          {product.stock <= 5 && product.stock > 0 && (
            <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full
                             bg-orange-50 dark:bg-orange-950/40 text-orange-600 dark:text-orange-400
                             border border-orange-200 dark:border-orange-800/40">
              {product.stock} left
            </span>
          )}
        </div>
      </div>
    </motion.article>
  );
}
