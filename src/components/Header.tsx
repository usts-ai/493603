import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { navLinks } from '../data/mockData';

interface HeaderProps {
  active: string;
  onNavigate: (id: string) => void;
}

const Header: React.FC<HeaderProps> = ({ active, onNavigate }) => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-[#0F1A14]/90 backdrop-blur-xl shadow-[0_8px_40px_rgba(15,26,20,0.25)]'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          <button
            type="button"
            onClick={() => onNavigate('vue')}
            className="flex items-center gap-3 group"
          >
            <span className="relative flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-[#4A90E2] to-[#355E3B] text-white font-display font-bold text-sm overflow-hidden">
              <span className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-[#D2B48C] to-[#4A90E2]" />
              <span className="relative">NX</span>
            </span>
            <div className="text-left">
              <p className="font-display text-white text-base md:text-lg tracking-tight leading-none">
                Nexus <span className="text-[#D2B48C]">Estate</span>
              </p>
              <p className="text-[10px] uppercase tracking-[0.22em] text-[#7D7D7D] mt-1 hidden sm:block">
                SaaS immobilier · Dubaï
              </p>
            </div>
          </button>

          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => onNavigate(link.id)}
                className="relative px-4 py-2 text-sm text-[#E8E4DC] hover:text-white transition-colors"
              >
                {active === link.id && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-full bg-white/10 border border-white/10"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{link.label}</span>
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              type="button"
              className="hidden sm:inline-flex items-center gap-2 rounded-full bg-[#4A90E2] hover:bg-[#3A7BC8] text-white text-sm px-4 py-2 transition-colors"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#98FF98] animate-pulse" />
              Démo live
            </motion.button>

            <button
              type="button"
              aria-label="Menu"
              onClick={() => setOpen((v) => !v)}
              className="lg:hidden flex flex-col gap-1.5 p-2"
            >
              <span className={`block h-0.5 w-6 bg-white transition-transform ${open ? 'translate-y-2 rotate-45' : ''}`} />
              <span className={`block h-0.5 w-6 bg-white transition-opacity ${open ? 'opacity-0' : ''}`} />
              <span className={`block h-0.5 w-6 bg-white transition-transform ${open ? '-translate-y-2 -rotate-45' : ''}`} />
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="lg:hidden overflow-hidden bg-[#0F1A14]/98 border-t border-white/10"
          >
            <div className="px-4 py-4 flex flex-col gap-1">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => {
                    onNavigate(link.id);
                    setOpen(false);
                  }}
                  className={`text-left px-4 py-3 rounded-xl text-sm transition-colors ${
                    active === link.id
                      ? 'bg-[#4A90E2]/20 text-white'
                      : 'text-[#D2B48C] hover:bg-white/5'
                  }`}
                >
                  {link.label}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Header;
