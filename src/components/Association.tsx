import React from 'react';
import { motion } from 'framer-motion';
import { stats } from '../data/mock';

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.12,
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
    },
  }),
};

const Association: React.FC = () => {
  return (
    <section id="association" className="relative py-20 sm:py-28 bg-[#f7f4ef] overflow-hidden">
      <div className="absolute top-0 right-0 w-1/2 h-full opacity-[0.07] pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_40%,#228B22,transparent_60%)]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="relative"
          >
            <motion.div
              custom={0}
              variants={fadeUp}
              className="relative rounded-3xl overflow-hidden shadow-2xl"
            >
              <img
                src="https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&w=1200&q=80"
                alt="Équipe May Horizon en action"
                className="w-full h-[320px] sm:h-[420px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a1f0e]/70 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5">
                <p className="text-white font-medium text-sm sm:text-base">
                  Une équipe engagée au service du collectif
                </p>
              </div>
            </motion.div>

            <motion.div
              custom={1}
              variants={fadeUp}
              className="absolute -bottom-6 -right-2 sm:right-6 sm:-bottom-8 w-[55%] rounded-2xl overflow-hidden shadow-xl border-4 border-[#f7f4ef]"
            >
              <img
                src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=600&q=80"
                alt="Rencontre associative"
                className="w-full h-36 sm:h-44 object-cover"
              />
            </motion.div>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="lg:pl-4 pt-10 lg:pt-0"
          >
            <motion.p
              custom={0}
              variants={fadeUp}
              className="text-[#E2725B] text-xs tracking-[0.3em] uppercase mb-3"
            >
              L&apos;association
            </motion.p>
            <motion.h2
              custom={1}
              variants={fadeUp}
              className="font-display text-3xl sm:text-4xl lg:text-5xl text-[#0a1f0e] leading-tight mb-6"
            >
              May Horizon, un engagement{' '}
              <span className="text-[#228B22]">humain et durable</span>
            </motion.h2>
            <motion.p
              custom={2}
              variants={fadeUp}
              className="text-[#333]/75 text-base sm:text-lg leading-relaxed mb-5"
            >
              Née d&apos;une volonté collective, May Horizon structure son action
              autour de six pages essentielles : l&apos;accueil, la présentation
              de l&apos;association, trois pôles d&apos;intervention et un espace
              contact. Notre charte graphique guide chaque interaction.
            </motion.p>
            <motion.p
              custom={3}
              variants={fadeUp}
              className="text-[#333]/65 text-sm sm:text-base leading-relaxed mb-8"
            >
              Formations, inclusion et ancrage territorial : nous construisons
              des parcours concrets, accessibles et conformes aux exigences
              RGPD, pour un numérique responsable au service de tous.
            </motion.p>

            <motion.div
              custom={4}
              variants={fadeUp}
              className="grid grid-cols-2 gap-4"
            >
              {stats.map((s) => (
                <div
                  key={s.label}
                  className="rounded-2xl bg-white p-4 sm:p-5 shadow-sm border border-[#D2B48C]/25 hover:shadow-md hover:-translate-y-1 transition-all duration-300"
                >
                  <p className="font-display text-2xl sm:text-3xl text-[#228B22]">
                    {s.value}
                  </p>
                  <p className="mt-1 text-xs sm:text-sm text-[#333]/60 leading-snug">
                    {s.label}
                  </p>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Association;
