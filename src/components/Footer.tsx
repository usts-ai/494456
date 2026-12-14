import React from 'react';
import { motion } from 'framer-motion';

const socials = [
  {
    label: 'Facebook',
    path: 'M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z',
  },
  {
    label: 'Instagram',
    path: 'M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37zm1.5-4.87h.01M7 2h10a5 5 0 015 5v10a5 5 0 01-5 5H7a5 5 0 01-5-5V7a5 5 0 015-5z',
  },
  {
    label: 'LinkedIn',
    path: 'M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-4 0v7h-4v-7a6 6 0 016-6zM2 9h4v12H2zM4 6a2 2 0 100-4 2 2 0 000 4z',
  },
];

const Footer: React.FC = () => {
  return (
    <footer className="relative overflow-hidden bg-[#0a1f0e] text-white">
      <div className="absolute inset-0 opacity-30 pointer-events-none">
        <div className="absolute -top-24 -right-24 w-80 h-80 rounded-full bg-[#228B22] blur-3xl" />
        <div className="absolute -bottom-20 -left-16 w-72 h-72 rounded-full bg-[#87CEEB] blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-[#228B22] to-[#87CEEB] font-bold">
                MH
              </span>
              <span className="font-semibold text-lg tracking-wide">May Horizon</span>
            </div>
            <p className="text-white/60 text-sm leading-relaxed">
              Association engagée pour l&apos;inclusion, la formation et le
              développement des territoires. Ensemble, ouvrons de nouveaux
              horizons.
            </p>
          </div>

          <div>
            <h4 className="text-[#D2B48C] text-xs tracking-[0.25em] uppercase mb-4">
              Navigation
            </h4>
            <ul className="space-y-2 text-sm">
              {['Accueil', 'Association', 'Nos pôles', 'Formations', 'Contact'].map(
                (item) => (
                  <li key={item}>
                    <a
                      href={`#${item === 'Accueil' ? 'accueil' : item === 'Association' ? 'association' : item === 'Nos pôles' ? 'poles' : item === 'Formations' ? 'formations' : 'contact'}`}
                      className="text-white/70 hover:text-[#87CEEB] transition-colors inline-block hover:translate-x-1 duration-300"
                    >
                      {item}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>

          <div>
            <h4 className="text-[#D2B48C] text-xs tracking-[0.25em] uppercase mb-4">
              Informations
            </h4>
            <ul className="space-y-2 text-sm text-white/70">
              <li>
                <span className="hover:text-[#E2725B] transition-colors cursor-pointer">
                  Mentions légales
                </span>
              </li>
              <li>
                <span className="hover:text-[#E2725B] transition-colors cursor-pointer">
                  Politique de confidentialité
                </span>
              </li>
              <li>
                <span className="hover:text-[#E2725B] transition-colors cursor-pointer">
                  Cookies &amp; RGPD
                </span>
              </li>
              <li>
                <span className="hover:text-[#E2725B] transition-colors cursor-pointer">
                  Calendriers PDF
                </span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-[#D2B48C] text-xs tracking-[0.25em] uppercase mb-4">
              Suivez-nous
            </h4>
            <div className="flex gap-3">
              {socials.map((s) => (
                <motion.a
                  key={s.label}
                  href="#contact"
                  aria-label={s.label}
                  whileHover={{ y: -4, scale: 1.08 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 hover:border-[#87CEEB] hover:bg-[#87CEEB]/15 transition-colors"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-5 w-5 text-white/80"
                  >
                    <path d={s.path} />
                  </svg>
                </motion.a>
              ))}
            </div>
            <p className="mt-5 text-sm text-white/50">
              contact@mayhorizon.fr
              <br />
              01 23 45 67 89
            </p>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/40">
          <p>© {new Date().getFullYear()} May Horizon — Tous droits réservés</p>
          <p className="text-[#D2B48C]/70">Charte graphique May Horizon · Site vitrine</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
