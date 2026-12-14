import React from 'react';
import { motion } from 'framer-motion';
import { formations } from '../data/mock';

const Formations: React.FC = () => {
  return (
    <section id="formations" className="relative py-20 sm:py-28 bg-[#f7f4ef] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12 sm:mb-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="max-w-xl"
          >
            <p className="text-[#E2725B] text-xs tracking-[0.3em] uppercase mb-3">
              Rubrique formation
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-[#0a1f0e] leading-tight">
              Catalogue &amp;{' '}
              <span className="text-[#228B22]">fiches formation</span>
            </h2>
            <p className="mt-4 text-[#333]/65 text-sm sm:text-base leading-relaxed">
              Jusqu&apos;à dix fiches sur un modèle commun, calendriers PDF
              téléchargeables et parcours adaptés à chaque niveau.
            </p>
          </motion.div>

          <motion.a
            href="#contact"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 self-start lg:self-auto px-5 py-3 rounded-full border border-[#228B22]/30 text-[#228B22] text-sm font-medium hover:bg-[#228B22] hover:text-white transition-all"
          >
            Télécharger le calendrier PDF
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4">
              <path d="M12 3v12M7 10l5 5 5-5M5 21h14" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </motion.a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {formations.map((f, i) => (
            <motion.article
              key={f.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              whileHover={{ y: -8 }}
              className="group rounded-3xl overflow-hidden bg-white shadow-md hover:shadow-xl transition-shadow duration-500 border border-[#D2B48C]/20"
            >
              <div className="relative h-44 overflow-hidden">
                <img
                  src={f.image}
                  alt={f.titre}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute top-3 left-3">
                  <span className="px-2.5 py-1 rounded-full text-[11px] font-medium bg-white/95 text-[#0a1f0e] shadow">
                    {f.niveau}
                  </span>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a1f0e]/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
              <div className="p-5">
                <h3 className="font-medium text-[#0a1f0e] text-base leading-snug mb-3 group-hover:text-[#228B22] transition-colors">
                  {f.titre}
                </h3>
                <div className="flex items-center justify-between text-xs text-[#333]/55 mb-4">
                  <span>{f.duree}</span>
                  <span>{f.places} places</span>
                </div>
                <button
                  type="button"
                  className="w-full py-2.5 rounded-full text-sm font-medium text-[#228B22] border border-[#228B22]/25 group-hover:bg-[#228B22] group-hover:text-white transition-all duration-300"
                >
                  Voir la fiche
                </button>
              </div>
            </motion.article>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 sm:mt-16 rounded-3xl overflow-hidden relative"
        >
          <img
            src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=1600&q=80"
            alt="Atelier de formation May Horizon"
            className="w-full h-48 sm:h-64 object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0a1f0e]/90 via-[#0a1f0e]/70 to-[#228B22]/40 flex items-center">
            <div className="px-6 sm:px-10 max-w-lg">
              <p className="text-[#D2B48C] text-xs tracking-[0.25em] uppercase mb-2">
                Modèle commun
              </p>
              <h3 className="font-display text-xl sm:text-2xl text-white mb-2">
                Des fiches claires, un parcours fluide
              </h3>
              <p className="text-white/70 text-sm hidden sm:block">
                Objectifs, prérequis, durée et modalités : chaque formation suit
                le même gabarit pour une lecture rapide et accessible.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Formations;
