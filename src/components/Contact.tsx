import React from 'react';
import { motion } from 'framer-motion';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="relative py-20 sm:py-28 bg-[#0a1f0e] overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-[#228B22]/15 blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-[#D2B48C] text-xs tracking-[0.3em] uppercase mb-3">
              Contact
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-white leading-tight mb-5">
              Écrivons la suite{' '}
              <span className="text-[#87CEEB]">ensemble</span>
            </h2>
            <p className="text-white/60 text-sm sm:text-base leading-relaxed mb-8 max-w-md">
              Une question sur nos pôles, une inscription formation ou un
              partenariat ? Notre équipe vous répond rapidement.
            </p>

            <div className="space-y-4">
              {[
                { label: 'Adresse', value: '12 avenue des Horizons, 75011 Paris' },
                { label: 'Téléphone', value: '01 23 45 67 89' },
                { label: 'E-mail', value: 'contact@mayhorizon.fr' },
              ].map((item) => (
                <div
                  key={item.label}
                  className="flex gap-4 items-start rounded-2xl bg-white/[0.04] border border-white/10 p-4 hover:border-[#87CEEB]/40 transition-colors"
                >
                  <span className="mt-0.5 h-2.5 w-2.5 rounded-full bg-[#E2725B] shrink-0" />
                  <div>
                    <p className="text-[#D2B48C] text-xs uppercase tracking-wider mb-0.5">
                      {item.label}
                    </p>
                    <p className="text-white/85 text-sm sm:text-base">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="rounded-3xl bg-white p-6 sm:p-8 shadow-2xl"
          >
            <h3 className="font-display text-xl sm:text-2xl text-[#0a1f0e] mb-2">
              Formulaire de contact
            </h3>
            <p className="text-[#333]/55 text-sm mb-6">
              Démonstration visuelle — aucun envoi réel.
            </p>

            <div className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <label className="block">
                  <span className="text-xs text-[#333]/60 mb-1.5 block">Prénom</span>
                  <input
                    type="text"
                    placeholder="Camille"
                    readOnly
                    className="w-full rounded-xl border border-[#D2B48C]/40 bg-[#f7f4ef] px-4 py-3 text-sm text-[#0a1f0e] outline-none focus:border-[#228B22] transition-colors"
                  />
                </label>
                <label className="block">
                  <span className="text-xs text-[#333]/60 mb-1.5 block">Nom</span>
                  <input
                    type="text"
                    placeholder="Martin"
                    readOnly
                    className="w-full rounded-xl border border-[#D2B48C]/40 bg-[#f7f4ef] px-4 py-3 text-sm text-[#0a1f0e] outline-none focus:border-[#228B22] transition-colors"
                  />
                </label>
              </div>
              <label className="block">
                <span className="text-xs text-[#333]/60 mb-1.5 block">E-mail</span>
                <input
                  type="email"
                  placeholder="camille@exemple.fr"
                  readOnly
                  className="w-full rounded-xl border border-[#D2B48C]/40 bg-[#f7f4ef] px-4 py-3 text-sm text-[#0a1f0e] outline-none focus:border-[#228B22] transition-colors"
                />
              </label>
              <label className="block">
                <span className="text-xs text-[#333]/60 mb-1.5 block">Sujet</span>
                <select
                  disabled
                  className="w-full rounded-xl border border-[#D2B48C]/40 bg-[#f7f4ef] px-4 py-3 text-sm text-[#0a1f0e] outline-none"
                  defaultValue="formation"
                >
                  <option value="formation">Demande de formation</option>
                  <option value="pole">Question sur un pôle</option>
                  <option value="partenaire">Partenariat</option>
                </select>
              </label>
              <label className="block">
                <span className="text-xs text-[#333]/60 mb-1.5 block">Message</span>
                <textarea
                  rows={4}
                  placeholder="Votre message..."
                  readOnly
                  className="w-full rounded-xl border border-[#D2B48C]/40 bg-[#f7f4ef] px-4 py-3 text-sm text-[#0a1f0e] outline-none resize-none focus:border-[#228B22] transition-colors"
                />
              </label>
              <motion.button
                type="button"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-3.5 rounded-full bg-gradient-to-r from-[#228B22] to-[#1a6b1a] text-white font-medium shadow-lg shadow-[#228B22]/30 hover:shadow-xl transition-shadow"
              >
                Envoyer le message
              </motion.button>
              <p className="text-[11px] text-[#333]/45 text-center">
                Conformité RGPD · Mentions légales · Consentement cookies
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
