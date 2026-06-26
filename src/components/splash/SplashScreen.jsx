import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, Sparkles } from 'lucide-react';

export default function SplashScreen({ onDone }) {
  const [phase, setPhase] = useState(0);
  // phase 0 = icon fades in
  // phase 1 = text fades in + ring pulses
  // phase 2 = whole screen fades out

  useEffect(() => {
    const t1 = setTimeout(() => setPhase(1), 600);
    const t2 = setTimeout(() => setPhase(2), 2200);
    const t3 = setTimeout(onDone, 2900);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
  }, [onDone]);

  return (
    <AnimatePresence>
      {phase < 2 && (
        <motion.div
          key="splash"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.04 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center
                     bg-[#0d0e1a] overflow-hidden"
        >
          {/* Ambient background orbs */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <motion.div
              className="absolute w-[600px] h-[600px] rounded-full opacity-20"
              style={{
                background: 'radial-gradient(circle, #5b6ef5 0%, transparent 70%)',
                top: '50%', left: '50%',
                transform: 'translate(-50%, -50%)',
              }}
              animate={{ scale: [1, 1.15, 1] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            />
            <motion.div
              className="absolute w-[300px] h-[300px] rounded-full opacity-15"
              style={{
                background: 'radial-gradient(circle, #a78bfa 0%, transparent 70%)',
                top: '35%', left: '55%',
              }}
              animate={{ scale: [1.1, 0.9, 1.1], x: [0, 20, 0], y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            />
          </div>

          {/* Logo lockup */}
          <div className="relative flex flex-col items-center gap-6">
            {/* Pulsing ring */}
            <motion.div
              className="absolute w-32 h-32 rounded-full border border-brand-500/30"
              animate={phase >= 1 ? { scale: [1, 1.6], opacity: [0.5, 0] } : {}}
              transition={{ duration: 1.5, repeat: Infinity, ease: 'easeOut' }}
            />
            <motion.div
              className="absolute w-32 h-32 rounded-full border border-brand-400/20"
              animate={phase >= 1 ? { scale: [1, 2], opacity: [0.3, 0] } : {}}
              transition={{ duration: 1.5, repeat: Infinity, ease: 'easeOut', delay: 0.3 }}
            />

            {/* Icon container */}
            <motion.div
              className="relative w-24 h-24 rounded-3xl flex items-center justify-center"
              style={{
                background: 'linear-gradient(135deg, #5b6ef5 0%, #7b5af5 100%)',
                boxShadow: '0 0 60px rgba(91,110,245,0.5), 0 0 120px rgba(91,110,245,0.2)',
              }}
              initial={{ opacity: 0, scale: 0.5, rotate: -10 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              <ShoppingBag className="w-11 h-11 text-white" strokeWidth={1.5} />

              {/* Sparkle decoration */}
              <motion.div
                className="absolute -top-2 -right-2"
                initial={{ opacity: 0, scale: 0 }}
                animate={phase >= 1 ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.2, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              >
                <Sparkles className="w-5 h-5 text-yellow-300" />
              </motion.div>
            </motion.div>

            {/* Brand text */}
            <motion.div
              className="flex flex-col items-center gap-1"
              initial={{ opacity: 0, y: 12 }}
              animate={phase >= 1 ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            >
              <h1
                className="text-3xl font-bold tracking-tight text-white"
                style={{ fontFamily: 'Inter, sans-serif' }}
              >
                Product
                <span
                  className="ml-2"
                  style={{
                    background: 'linear-gradient(135deg, #7b96ff, #a78bfa)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                  }}
                >
                  Explorer
                </span>
              </h1>
              <motion.p
                className="text-gray-400 text-sm tracking-widest uppercase font-medium"
                initial={{ opacity: 0 }}
                animate={phase >= 1 ? { opacity: 1 } : {}}
                transition={{ delay: 0.2, duration: 0.4 }}
              >
                Discover · Compare · Shop
              </motion.p>
            </motion.div>

            {/* Loading dots */}
            <motion.div
              className="flex gap-1.5 mt-2"
              initial={{ opacity: 0 }}
              animate={phase >= 1 ? { opacity: 1 } : {}}
              transition={{ delay: 0.4 }}
            >
              {[0, 1, 2].map((i) => (
                <motion.div
                  key={i}
                  className="w-1.5 h-1.5 rounded-full bg-brand-400"
                  animate={{ opacity: [0.3, 1, 0.3], y: [0, -4, 0] }}
                  transition={{ duration: 0.9, repeat: Infinity, delay: i * 0.15 }}
                />
              ))}
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
