import { NavLink } from 'react-router-dom';
import { motion } from 'motion/react';
import { cn } from '@/src/lib/utils';

const navItems = [
  { path: '/', label: 'Home' },
  { path: '/about', label: 'About' },
  { path: '/work', label: 'Work' },
  { path: '/services', label: 'Services' },
  { path: '/contact', label: 'Contact' },
];

export function Navigation() {
  return (
    <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-2rem)] max-w-fit rounded-full backdrop-blur-[24px] saturate-[180%] border border-white/60 bg-white/40 shadow-[0_8px_32px_rgba(0,0,0,0.04)] transition-all duration-300">
      <div className="px-4 md:px-6 h-14 flex items-center justify-between gap-4 md:gap-8 overflow-x-auto no-scrollbar">
        <div className="font-display font-medium text-[15px] md:text-[17px] text-apple-text-primary tracking-tight whitespace-nowrap pl-2">
          ADULOJU MICHAEL
        </div>
        <div className="flex gap-1 relative pr-2">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                cn(
                  'relative px-3 py-1.5 text-[15px] transition-colors duration-200 ease-[cubic-bezier(0.25,0.46,0.45,0.94)]',
                  isActive ? 'text-apple-text-primary' : 'text-apple-text-secondary hover:text-apple-text-primary'
                )
              }
            >
              {({ isActive }) => (
                <>
                  <span className="relative z-10">{item.label}</span>
                  {isActive && (
                    <motion.div
                      layoutId="active-nav-underline"
                      className="absolute bottom-0 left-3 right-3 h-[1.5px] bg-apple-silver"
                      initial={false}
                      transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                    />
                  )}
                  {/* Subtle frosted pill on hover for desktop (achieved via CSS hover state mostly, but we can do it via a div) */}
                  <div className="absolute inset-0 rounded-full opacity-0 hover:opacity-100 bg-white/50 backdrop-blur-[4px] -z-10 transition-opacity duration-200"></div>
                </>
              )}
            </NavLink>
          ))}
        </div>
      </div>
    </nav>
  );
}
