import { Outlet } from 'react-router-dom';
import { Navigation } from './Navigation';
import { motion, AnimatePresence } from 'motion/react';
import { useLocation } from 'react-router-dom';

export function Layout() {
  const location = useLocation();

  return (
    <div className="min-h-screen text-apple-text-primary selection:bg-apple-silver/30">
      <Navigation />
      <AnimatePresence mode="wait">
        <motion.main
          key={location.pathname}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="pt-24 pb-8"
        >
          <Outlet />
        </motion.main>
      </AnimatePresence>
    </div>
  );
}
