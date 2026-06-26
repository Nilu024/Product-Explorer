import React from 'react';
import { motion } from 'framer-motion';

function SkeletonCard({ delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay }}
      className="bg-white dark:bg-white/[0.03] border border-gray-100 dark:border-white/[0.05] rounded-2xl overflow-hidden"
    >
      <div
        className="w-full h-48 animate-shimmer"
        style={{
          background: 'linear-gradient(90deg, #f3f4f6 25%, #e5e7eb 50%, #f3f4f6 75%)',
          backgroundSize: '200% 100%',
        }}
      />
      <div className="p-4 space-y-3">
        <div className="w-16 h-4 rounded-full animate-shimmer"
          style={{ background: 'linear-gradient(90deg, #f3f4f6 25%, #e5e7eb 50%, #f3f4f6 75%)', backgroundSize: '200% 100%' }} />
        <div className="w-4/5 h-5 rounded-lg animate-shimmer"
          style={{ background: 'linear-gradient(90deg, #f3f4f6 25%, #e5e7eb 50%, #f3f4f6 75%)', backgroundSize: '200% 100%' }} />
        <div className="w-3/5 h-4 rounded-lg animate-shimmer"
          style={{ background: 'linear-gradient(90deg, #f3f4f6 25%, #e5e7eb 50%, #f3f4f6 75%)', backgroundSize: '200% 100%' }} />
        <div className="flex justify-between pt-1">
          <div className="w-16 h-6 rounded-lg animate-shimmer"
            style={{ background: 'linear-gradient(90deg, #f3f4f6 25%, #e5e7eb 50%, #f3f4f6 75%)', backgroundSize: '200% 100%' }} />
          <div className="w-20 h-6 rounded-lg animate-shimmer"
            style={{ background: 'linear-gradient(90deg, #f3f4f6 25%, #e5e7eb 50%, #f3f4f6 75%)', backgroundSize: '200% 100%' }} />
        </div>
      </div>
    </motion.div>
  );
}

export default function ProductGridSkeleton({ count = 10 }) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-5">
      {Array.from({ length: count }, (_, i) => (
        <SkeletonCard key={i} delay={i * 0.04} />
      ))}
    </div>
  );
}
