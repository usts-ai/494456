import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { navLinks } from '../data/mock';

const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const goTo = (href: string) => {
    setOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-[#0f2a14]/95 backdrop-blur-md shadow-lg py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        <button
          type="button"
          onClick={() => goTo('#accueil')}
          className="flex items-center gap-3 group"
        >
          <span className="relative flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-[#228B22] to-[#87CEEB] text-white font-bold text-lg shadow-md group-hover:scale-105 transition-transform">
            MH
          </span>
          <span className="text-left">
            <span className="block text-white font-semibold tracking-wide text-base sm:text-lg leading-tight">
              May Horizon
            </span>
            <span className="block text-[#D2B48C] text-[10px] sm:text-xs tracking-[0.2em] uppercase">
              Association
            </span>
          </span>
        </button>

        <nav className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => (
            <button
              key={link.href}
              type="button"
              onClick={() => goTo(link.href)}
              className="relative px-4 py-2 text-sm text-white/90 hover:text-white transition-colors group"
            >
              {link.label}
              <span className="absolute left-4 right-4 bottom-1 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-[#228B22] to-[#E2725B] transition-transform duration-300 group-hover:scale-x-100" />
            </button>
          ))}
          <button
            type="button"
            onClick={() => goTo('#contact')}
            className="ml-3 px-5 py-2.5 rounded-full text-sm font-medium text-white bg-[#E2725B] hover:bg-[#d45f48] shadow-lg shadow-[#E2725B]/30 transition-all hover:-translate-y-0.5"
          >
            Nous rejoindre
          </button>
        </nav>

        <button
          type="button"
          aria-label="Menu"
          onClick={() => setOpen((v) => !v)}
          className="lg:hidden flex flex-col gap-1.5 p-2"
        >
          <span
            className={`block h-0.5 w-6 bg-white transition-all duration-300 ${
              open ? 'translate-y-2 rotate-45' : ''
            }`}
          />
          <span
            className={`block h-0.5 w-6 bg-white transition-all duration-300 ${
              open ? 'opacity-0' : ''
            }`}
          />
          <span
            className={`block h-0.5 w-6 bg-white transition-all duration-300 ${
              open ? '-translate-y-2 -rotate-45' : ''
            }`}
          />
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden overflow-hidden bg-[#0f2a14]/98 backdrop-blur-md border-t border-white/10"
          >
            <div className="px-4 py-6 flex flex-col gap-2">
              {navLinks.map((link, i) => (
                <motion.button
                  key={link.href}
                  type="button"
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: i * 0.06 }}
                  onClick={() => goTo(link.href)}
                  className="text-left px-4 py-3 rounded-xl text-white/90 hover:bg-white/10 hover:text-white transition-colors"
                >
                  {link.label}
                </motion.button>
              ))}
              <button
                type="button"
                onClick={() => goTo('#contact')}
                className="mt-2 mx-4 py-3 rounded-full text-sm font-medium text-white bg-[#E2725B]"
              >
                Nous rejoindre
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Header;
