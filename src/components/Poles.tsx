import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { poles } from '../data/mock';

const Poles: React.FC = () => {
  const [active, setActive] = useState(0);
  const current = poles[active];

  return (
    <section id="poles" className="relative py-20 sm:py-28 bg-[#0a1f0e] overflow-hidden">
      <div className="absolute inset-0 opacity-40 pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 rounded-full bg-[#228B22]/30 blur-3xl" />
        <div className="absolute bottom-10 right-10 w-80 h-80 rounded-full bg-[#87CEEB]/20 blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-2xl mx-auto mb-12 sm:mb-16"
        >
          <p className="text-[#D2B48C] text-xs tracking-[0.3em] uppercase mb-3">
            Nos trois pôles
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-white leading-tight">
            Une action structurée,{' '}
            <span className="text-[#87CEEB]">trois leviers</span>
          </h2>
          <p className="mt-4 text-white/60 text-sm sm:text-base">
            Explorez chaque pôle pour découvrir nos missions et nos projets sur
            le terrain.
          </p>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-8 sm:mb-10">
          {poles.map((p, i) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setActive(i)}
              className={`px-4 sm:px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                active === i
                  ? 'text-white shadow-lg scale-105'
                  : 'text-white/60 bg-white/5 hover:bg-white/10 hover:text-white'
              }`}
              style={
                active === i
                  ? { backgroundColor: p.accent, boxShadow: `0 10px 30px ${p.accent}40` }
                  : undefined
              }
            >
              {p.titre}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 30, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.98 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="grid lg:grid-cols-2 gap-6 lg:gap-10 items-stretch"
          >
            <div className="relative rounded-3xl overflow-hidden min-h-[260px] sm:min-h-[380px] group">
              <img
                src={current.image}
                alt={current.titre}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div
                className="absolute inset-0 opacity-60"
                style={{
                  background: `linear-gradient(135deg, ${current.accent}99, #0a1f0ecc)`,
                }}
              />
              <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
                <span
                  className="inline-block px-3 py-1 rounded-full text-xs font-medium text-white/90 mb-3"
                  style={{ backgroundColor: `${current.accent}cc` }}
                >
                  Pôle {active + 1} / 3
                </span>
                <h3 className="font-display text-2xl sm:text-3xl text-white">
                  {current.titre}
                </h3>
              </div>
            </div>

            <div className="flex flex-col justify-center rounded-3xl bg-white/[0.04] border border-white/10 p-6 sm:p-10 backdrop-blur-sm">
              <p
                className="text-sm tracking-wide uppercase mb-3"
                style={{ color: current.accent }}
              >
                {current.sousTitre}
              </p>
              <p className="text-white/75 text-base sm:text-lg leading-relaxed mb-8">
                {current.description}
              </p>
              <ul className="space-y-3 mb-8">
                {[
                  'Actions de terrain concrètes',
                  'Partenariats locaux durables',
                  'Suivi personnalisé des bénéficiaires',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-white/70 text-sm sm:text-base">
                    <span
                      className="mt-1.5 h-2 w-2 rounded-full shrink-0"
                      style={{ backgroundColor: current.accent }}
                    />
                    {item}
                  </li>
                ))}
              </ul>
              <a
                href="#contact"
                className="inline-flex self-start items-center gap-2 px-6 py-3 rounded-full text-sm font-medium text-white transition-all hover:-translate-y-0.5"
                style={{ backgroundColor: current.accent }}
              >
                En savoir plus
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="h-4 w-4"
                >
                  <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="mt-8 sm:mt-10 grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
          {poles.map((p, i) => (
            <motion.button
              key={p.id}
              type="button"
              onClick={() => setActive(i)}
              whileHover={{ y: -4 }}
              className={`text-left rounded-2xl p-4 sm:p-5 border transition-all duration-300 ${
                active === i
                  ? 'bg-white/10 border-white/25'
                  : 'bg-white/[0.03] border-white/10 hover:border-white/20'
              }`}
            >
              <div
                className="h-1 w-10 rounded-full mb-3"
                style={{ backgroundColor: p.accent }}
              />
              <p className="text-white font-medium text-sm sm:text-base">{p.titre}</p>
              <p className="mt-1 text-white/45 text-xs sm:text-sm line-clamp-2">
                {p.sousTitre}
              </p>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Poles;
