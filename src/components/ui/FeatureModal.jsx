import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Sparkles, Clock, Info, ShoppingCart } from 'lucide-react';
import { closeModal, selectModal } from '../../features/modal/modalSlice';

const META = {
  details: {
    icon:  Info,
    color: '#5b6ef5',
    title: 'More Details',
    desc:  'Deep-dive product pages with full spec sheets, image galleries, reviews, and comparison tools.',
  },
  order: {
    icon:  ShoppingCart,
    color: '#10b981',
    title: 'Buy Now',
    desc:  'One-click checkout with saved addresses, multiple payment methods, and real-time order tracking.',
  },
};

export default function FeatureModal() {
  const dispatch = useDispatch();
  const { open, type, productName } = useSelector(selectModal);
  const meta = META[type] || META.details;
  const Icon = meta.icon;

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            key="modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-end sm:items-center justify-center p-4"
            onClick={() => dispatch(closeModal())}
          />

          {/* Dialog */}
          <motion.div
            key="modal-panel"
            initial={{ opacity: 0, scale: 0.88, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 16 }}
            transition={{ type: 'spring', damping: 24, stiffness: 320 }}
            className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4 pointer-events-none"
          >
            <div
              className="pointer-events-auto w-full max-w-md bg-white dark:bg-[#161820] rounded-2xl shadow-2xl
                         border border-gray-100 dark:border-white/[0.08] overflow-hidden"
            >
              {/* Top accent bar */}
              <div className="h-1 w-full" style={{ background: `linear-gradient(90deg, ${meta.color}, #a78bfa)` }} />

              {/* Content */}
              <div className="p-6">
                {/* Close */}
                <button
                  onClick={() => dispatch(closeModal())}
                  className="absolute top-5 right-5 w-8 h-8 flex items-center justify-center rounded-lg
                             text-gray-400 hover:text-gray-600 dark:hover:text-gray-200
                             hover:bg-gray-100 dark:hover:bg-white/[0.06] transition-colors"
                  aria-label="Close"
                >
                  <X className="w-4 h-4" />
                </button>

                {/* Icon */}
                <motion.div
                  initial={{ scale: 0.5, rotate: -10 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ delay: 0.1, type: 'spring', damping: 14 }}
                  className="w-14 h-14 rounded-2xl flex items-center justify-center mb-4"
                  style={{ background: `linear-gradient(135deg, ${meta.color}20, ${meta.color}10)`, border: `1px solid ${meta.color}30` }}
                >
                  <Icon className="w-7 h-7" style={{ color: meta.color }} />
                </motion.div>

                <div className="flex items-center gap-2 mb-1">
                  <h2 className="text-xl font-bold text-gray-900 dark:text-white">{meta.title}</h2>
                  <span className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400 text-xs font-semibold border border-amber-200 dark:border-amber-800/50">
                    <Clock className="w-3 h-3" />
                    Coming Soon
                  </span>
                </div>

                {productName && (
                  <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">
                    for <span className="font-medium text-gray-700 dark:text-gray-200">"{productName}"</span>
                  </p>
                )}

                <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed mb-6">
                  {meta.desc}
                  <br /><br />
                  This feature is currently in development and will be available in the next release. Stay tuned!
                </p>

                {/* CTA */}
                <div className="flex gap-3">
                  <button
                    onClick={() => dispatch(closeModal())}
                    className="flex-1 h-11 rounded-xl text-sm font-semibold text-white transition-all hover:opacity-90 active:scale-[0.98]"
                    style={{ background: `linear-gradient(135deg, ${meta.color}, #7b5af5)` }}
                  >
                    Got it
                  </button>
                </div>
              </div>

              {/* Bottom sparkle decoration */}
              <div className="flex items-center justify-center gap-1 pb-3 text-xs text-gray-300 dark:text-gray-600">
                <Sparkles className="w-3 h-3" />
                <span>We're building something great</span>
                <Sparkles className="w-3 h-3" />
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
