import React, { useState } from 'react';
import { Calendar, Sparkles } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { JOURNAL_PHASES } from '../data/guideData';
import { PetalDivider } from './BotanicalIllustrations';

const JOURNAL_FLATLAY_URL = '/src/assets/images/journal_editorial_flatlay_1796565167863.jpg';

export function JournalShowcaseSection() {
  const prefersReducedMotion = useReducedMotion();
  const [selectedPhaseId, setSelectedPhaseId] = useState(JOURNAL_PHASES[0].id);

  const activePhase =
    JOURNAL_PHASES.find((phase) => phase.id === selectedPhaseId) ?? JOURNAL_PHASES[0];

  return (
    <section
      id="journal"
      className="relative overflow-hidden bg-gradient-to-b from-[#F8F3EC] via-[#F2E5DF]/70 to-[#F8F3EC] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <PetalDivider className="mb-12" />

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          {/* Left Column: Sunlit Handmade Journal Photography + Optional 21-Day Note */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 space-y-5"
          >
            <motion.div
              whileHover={prefersReducedMotion ? undefined : { y: -4 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden rounded-3xl border border-[#E9DCCD] bg-[#FBF8F3] shadow-[0_22px_48px_-24px_rgba(90,69,66,0.28)]"
            >
              <div className="relative h-64 sm:h-72 overflow-hidden">
                <motion.img
                  animate={prefersReducedMotion ? undefined : { scale: [1, 1.05, 1] }}
                  transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
                  src={JOURNAL_FLATLAY_URL}
                  alt="Carnet de réflexion ouvert dans une lumière douce du matin"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#382725]/50 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-[#F8F3EC]">
                  <span className="font-serif italic text-base">
                    Pages 34 à 64 · Compagnon de bord
                  </span>
                  <span className="rounded-full bg-[#7A2945] px-3 py-1 text-xs font-semibold">
                    30 jours
                  </span>
                </div>
              </div>
            </motion.div>

            <div className="rounded-3xl border border-[#E8C9CD] bg-gradient-to-br from-[#FBF5F6] to-[#F5E1E5] p-6">
              <div className="flex items-center gap-2.5 text-[#7A2945]">
                <Calendar className="h-5 w-5" />
                <h3 className="font-serif text-lg font-semibold text-[#382725]">
                  Démarche facultative de 21 jours
                </h3>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-[#5A4542]">
                Proposée au chapitre 5 comme un cadre souple et adaptable — jamais une obligation ni une épreuve de volonté. Tu ajustes chaque étape à ta réalité et à ta sécurité.
              </p>
            </div>
          </motion.div>

          {/* Right Column: Interactive 30-Day Journal Explorer */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <div className="flex items-center gap-2 text-xs font-medium tracking-[0.14em] text-[#7A2945] uppercase">
              <Sparkles className="h-4 w-4" />
              <span>Journal de réflexion de 30 jours</span>
            </div>
            <h2 className="mt-3 font-serif text-[clamp(1.75rem,3vw,2.45rem)] font-semibold leading-snug text-[#382725] text-balance">
              Un espace quotidien pour observer sans te mesurer
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#5A4542]">
              Explore les quatre grandes périodes du journal : des questions courtes pour revenir aux faits, identifier tes besoins du jour et poser une petite décision à ton rythme.
            </p>

            {/* Phase Selector Tabs */}
            <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {JOURNAL_PHASES.map((phase) => {
                const selected = phase.id === selectedPhaseId;
                return (
                  <motion.button
                    key={phase.id}
                    type="button"
                    whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                    whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
                    onClick={() => setSelectedPhaseId(phase.id)}
                    className={`rounded-2xl p-3 text-left transition-all ${
                      selected
                        ? 'bg-[#7A2945] text-[#F8F3EC] shadow-md'
                        : 'border border-[#E9DCCD] bg-[#FBF8F3] text-[#5A4542] hover:border-[#7A2945]/40'
                    }`}
                  >
                    <span className="block text-[11px] opacity-85">{phase.daysLabel}</span>
                    <span className="mt-0.5 block font-serif text-sm font-semibold">
                      {phase.title}
                    </span>
                  </motion.button>
                );
              })}
            </div>

            {/* Active Phase Sample Card */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activePhase.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, y: -10 }}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                className="mt-5 rounded-3xl border border-[#E9DCCD] bg-[#FBF8F3] p-6 sm:p-8 shadow-[0_18px_40px_-24px_rgba(90,69,66,0.22)]"
              >
                <div className="flex items-center justify-between text-xs text-[#7A2945]">
                  <span className="font-semibold uppercase tracking-wider">
                    {activePhase.sampleDay} · {activePhase.title}
                  </span>
                  <span className="tabular-nums">Page {activePhase.samplePage} sur 66</span>
                </div>

                <p className="mt-4 font-serif text-xl sm:text-2xl font-semibold text-[#382725]">
                  {activePhase.samplePrompt}
                </p>

                <div className="mt-5 space-y-3.5" aria-hidden="true">
                  <div className="h-px bg-[#E9DCCD]" />
                  <div className="h-px bg-[#E9DCCD]" />
                  <div className="h-px bg-[#E9DCCD]" />
                </div>

                <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-semibold text-[#7A2945]">
                  <p className="rounded-xl bg-[#F8F3EC] px-3.5 py-2.5 border border-[#E9DCCD]">
                    {activePhase.followUpOne}
                  </p>
                  <p className="rounded-xl bg-[#F8F3EC] px-3.5 py-2.5 border border-[#E9DCCD]">
                    {activePhase.followUpTwo}
                  </p>
                </div>

                <p className="mt-4 text-xs sm:text-sm italic text-[#5A4542]">
                  {activePhase.note}
                </p>
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
