import React, { useState, useCallback } from 'react';
import { Provider }             from 'react-redux';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster }              from 'react-hot-toast';
import { AnimatePresence, motion } from 'framer-motion';

import { store }                from './app/store';
import SplashScreen             from './components/splash/SplashScreen';
import Header                   from './components/layout/Header';
import CatalogPage              from './pages/CatalogPage';
import FavoritesPage            from './components/favorites/FavoritesPage';
import FeatureModal             from './components/ui/FeatureModal';

import './index.css';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000,
      gcTime:    30 * 60 * 1000,
      retry: 2,
      refetchOnWindowFocus: false,
    },
  },
});

// Check if user has already seen the splash this session
const HAS_SEEN_SPLASH = sessionStorage.getItem('pe_seen_splash') === '1';

function AppShell() {
  const [splashDone, setSplashDone] = useState(HAS_SEEN_SPLASH);
  const [activeView, setActiveView]  = useState('catalog');

  const handleSplashDone = useCallback(() => {
    sessionStorage.setItem('pe_seen_splash', '1');
    setSplashDone(true);
  }, []);

  const handleViewChange = useCallback((view) => setActiveView(view), []);

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 dark:bg-[#0f1117] transition-colors duration-300">
      {/* Splash — only on first session visit */}
      {!splashDone && <SplashScreen onDone={handleSplashDone} />}

      {/* App shell — rendered underneath splash */}
      <AnimatePresence>
        {splashDone && (
          <motion.div
            key="app"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
            className="flex flex-col min-h-screen"
          >
            <Header activeView={activeView} onViewChange={handleViewChange} />

            <main className="flex-1 max-w-screen-xl mx-auto w-full px-4 sm:px-6 py-6">
              <AnimatePresence mode="wait">
                {activeView === 'catalog' ? (
                  <motion.div
                    key="catalog"
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 12 }}
                    transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <CatalogPage />
                  </motion.div>
                ) : (
                  <motion.div
                    key="favorites"
                    initial={{ opacity: 0, x: 12 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -12 }}
                    transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <FavoritesPage onBrowse={() => setActiveView('catalog')} />
                  </motion.div>
                )}
              </AnimatePresence>
            </main>

            <footer className="border-t border-gray-200 dark:border-white/[0.06] py-4 text-center">
              <p className="text-xs text-gray-400 dark:text-gray-600">
                Data from{' '}
                <a
                  href="https://dummyjson.com"
                  target="_blank"
                  rel="noreferrer"
                  className="text-brand-500 hover:underline"
                >
                  DummyJSON
                </a>
                {' '}· Built with React, Redux Toolkit, TanStack Query & Framer Motion
              </p>
            </footer>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Global feature modal */}
      <FeatureModal />

      {/* Toast notifications */}
      <Toaster
        position="bottom-right"
        gutter={8}
        toastOptions={{
          duration: 2500,
          style: {
            background: 'transparent',
            padding: 0,
            boxShadow: 'none',
            border: 'none',
          },
        }}
      />
    </div>
  );
}

export default function App() {
  return (
    <Provider store={store}>
      <QueryClientProvider client={queryClient}>
        <AppShell />
      </QueryClientProvider>
    </Provider>
  );
}
