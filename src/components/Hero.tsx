import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const Hero: React.FC = () => {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, 180]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);

  return (
    <section
      id="accueil"
      ref={ref}
      className="relative min-h-[100svh] flex items-end sm:items-center overflow-hidden"
    >
      <motion.div style={{ scale }} className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?auto=format&fit=crop&w=2000&q=80"
          alt="Solidarité et engagement collectif"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a1f0e]/70 via-[#0a1f0e]/55 to-[#0a1f0e]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a1f0e]/80 via-transparent to-[#228B22]/20" />
      </motion.div>

      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          animate={{ y: [0, -20, 0], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-1/4 right-[10%] w-40 h-40 sm:w-64 sm:h-64 rounded-full bg-[#87CEEB]/20 blur-3xl"
        />
        <motion.div
          animate={{ y: [0, 30, 0], opacity: [0.2, 0.4, 0.2] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute bottom-1/3 left-[5%] w-48 h-48 sm:w-80 sm:h-80 rounded-full bg-[#E2725B]/15 blur-3xl"
        />
      </div>

      <motion.div
        style={{ y, opacity }}
        className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24 pt-32 sm:pb-20 sm:pt-28"
      >
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.7 }}
          className="text-[#D2B48C] text-xs sm:text-sm tracking-[0.35em] uppercase mb-5"
        >
          Association · Inclusion · Formation
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-4xl sm:text-6xl lg:text-7xl xl:text-8xl text-white leading-[1.05] max-w-4xl"
        >
          Ouvrir des{' '}
          <span className="relative inline-block">
            <span className="relative z-10 bg-gradient-to-r from-[#87CEEB] via-[#D2B48C] to-[#E2725B] bg-clip-text text-transparent">
              horizons
            </span>
            <motion.span
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 1, duration: 0.8 }}
              className="absolute -bottom-1 left-0 right-0 h-1 sm:h-1.5 origin-left bg-gradient-to-r from-[#228B22] to-[#E2725B] rounded-full"
            />
          </span>
          <br />
          pour chacun
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55, duration: 0.7 }}
          className="mt-6 sm:mt-8 max-w-xl text-white/75 text-base sm:text-lg leading-relaxed"
        >
          May Horizon accompagne les personnes et les territoires à travers trois
          pôles d&apos;action et un catalogue de formations accessibles à tous.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.7 }}
          className="mt-8 sm:mt-10 flex flex-col sm:flex-row gap-3 sm:gap-4"
        >
          <a
            href="#poles"
            className="inline-flex items-center justify-center px-7 py-3.5 rounded-full bg-[#228B22] text-white font-medium shadow-xl shadow-[#228B22]/35 hover:bg-[#1a6b1a] hover:-translate-y-0.5 transition-all"
          >
            Découvrir nos pôles
          </a>
          <a
            href="#formations"
            className="inline-flex items-center justify-center px-7 py-3.5 rounded-full border border-white/30 text-white font-medium backdrop-blur-sm hover:bg-white/10 hover:border-[#87CEEB] transition-all"
          >
            Voir les formations
          </a>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 hidden sm:flex flex-col items-center gap-2"
      >
        <span className="text-white/40 text-[10px] tracking-[0.3em] uppercase">
          Défiler
        </span>
        <motion.span
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.6, repeat: Infinity }}
          className="block w-px h-8 bg-gradient-to-b from-[#87CEEB] to-transparent"
        />
      </motion.div>
    </section>
  );
};

export default Hero;
