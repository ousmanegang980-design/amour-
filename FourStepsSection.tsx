import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { CHAPTERS, FOUR_STEPS } from '../data/guideData';
import { PetalDivider, RosePetal } from './BotanicalIllustrations';

const STEP_ILLUSTRATIONS: Record<string, { src: string; alt: string }> = {
  comprendre: {
    src: '/src/assets/images/step_comprendre_art_1796582944609.jpg',
    alt: 'Illustration aquarelle d’une fenêtre ouverte vers la lumière du matin et des pétales de rose',
  },
  distance: {
    src: '/src/assets/images/step_distance_art_1796582945167.jpg',
    alt: 'Illustration aquarelle d’un sentier calme bordé de fleurs vers un horizon apaisé',
  },
  reconstruire: {
    src: '/src/assets/images/step_reconstruire_art_1796582945983.jpg',
    alt: 'Illustration aquarelle d’un vase artisanal portant de jeunes rameaux d’olivier et des roses',
  },
  proteger: {
    src: '/src/assets/images/step_proteger_art_1796582945295.jpg',
    alt: 'Illustration aquarelle d’une couronne lumineuse de roses et d’eucalyptus protégeant la clarté',
  },
};

export function FourStepsSection() {
  const prefersReducedMotion = useReducedMotion();
  const [selectedStepId, setSelectedStepId] = useState<string>(FOUR_STEPS[0].id);

  const activeStep = FOUR_STEPS.find((s) => s.id === selectedStepId) ?? FOUR_STEPS[0];
  const activeChapters = CHAPTERS.filter((c) => c.stepId === activeStep.id);

  return (
    <section id="etapes" className="relative bg-[#F8F3EC] py-16 sm:py-24 overflow-hidden">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <PetalDivider className="mb-12" />

        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="text-xs font-medium tracking-[0.14em] text-[#7A2945] uppercase">
            La structure du guide
          </p>
          <h2 className="mt-3 font-serif text-[clamp(1.75rem,3vw,2.5rem)] font-semibold text-[#382725] text-balance">
            Les quatre étapes pour reprendre tes repères
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#5A4542]">
            Un cheminement progressif en douze chapitres, pensé pour être lu à ton rythme sans pression.
          </p>
        </motion.div>

        {/* 4 Animated Illustrated Pillar Cards */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {FOUR_STEPS.map((step, idx) => {
            const isSelected = step.id === selectedStepId;
            const art = STEP_ILLUSTRATIONS[step.id];
            return (
              <motion.button
                key={step.id}
                type="button"
                onClick={() => setSelectedStepId(step.id)}
                aria-pressed={isSelected}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={prefersReducedMotion ? undefined : { y: -6 }}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.55, delay: idx * 0.09, ease: [0.16, 1, 0.3, 1] }}
                className={`group flex flex-col justify-between rounded-3xl border p-5 text-left transition-all duration-200 focus-visible:outline-2 focus-visible:outline-[#7A2945] ${
                  isSelected
                    ? 'border-[#7A2945]/55 bg-[#FBF8F3] shadow-[0_22px_46px_-22px_rgba(122,41,69,0.28)] ring-2 ring-[#7A2945]/15'
                    : 'border-[#E9DCCD] bg-[#FBF8F3]/85 hover:border-[#7A2945]/30 hover:bg-[#FBF8F3]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-serif text-xs font-semibold tracking-[0.16em] text-[#7A2945]">
                      ÉTAPE {step.number}
                    </span>
                    <span className="text-[11px] font-medium text-[#5A4542]/80">
                      {step.chapters[0]}
                    </span>
                  </div>

                  {/* Animated Framed Botanical Artwork */}
                  <div className="relative my-4 aspect-[4/3] overflow-hidden rounded-2xl border border-[#E9DCCD] bg-[#F8F3EC] shadow-inner">
                    <motion.img
                      animate={
                        prefersReducedMotion
                          ? undefined
                          : {
                              scale: [1, 1.06, 1],
                              y: [0, -3, 0],
                            }
                      }
                      transition={{
                        duration: 7.5 + idx * 0.9,
                        delay: idx * 0.4,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      }}
                      src={art.src}
                      alt={art.alt}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#382725]/15 via-transparent to-white/10"
                    />
                    {isSelected && (
                      <motion.div
                        aria-hidden="true"
                        animate={prefersReducedMotion ? undefined : { rotate: [-8, 10, -8], y: [0, -3, 0] }}
                        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                        className="pointer-events-none absolute top-2 right-2"
                      >
                        <RosePetal variant="burgundy" className="h-5 w-5 opacity-85 drop-shadow-xs" />
                      </motion.div>
                    )}
                  </div>

                  <h3 className="font-serif text-lg font-semibold tracking-wide text-[#382725] group-hover:text-[#7A2945] transition-colors">
                    {step.title}
                  </h3>
                  <p className="mt-1 text-xs font-medium italic text-[#7A2945]">
                    {step.subtitle}
                  </p>
                  <p className="mt-3 text-xs sm:text-sm leading-relaxed text-[#5A4542]">
                    {step.description}
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-[#E9DCCD]/75 text-xs font-semibold text-[#7A2945]">
                  {isSelected ? 'Détail affiché ci-dessous ↓' : 'Voir les chapitres →'}
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Dynamic Animated Chapter Drawer */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeStep.id}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: -10 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="mt-8 rounded-3xl border border-[#E9DCCD] bg-gradient-to-br from-[#FBF8F3] to-[#F3E6DB]/65 p-6 sm:p-8 shadow-[0_18px_40px_-24px_rgba(90,69,66,0.22)]"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E9DCCD] pb-4">
              <div>
                <p className="text-xs font-semibold tracking-[0.12em] text-[#7A2945] uppercase">
                  Étape {activeStep.number} · {activeStep.title}
                </p>
                <p className="mt-1 font-serif text-xl font-semibold text-[#382725]">
                  {activeStep.subtitle}
                </p>
              </div>
              <span className="text-xs font-medium text-[#5A4542]">
                {activeStep.chapters[0]} · {activeStep.chapters[1]}
              </span>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
              {activeChapters.map((ch) => (
                <div
                  key={ch.number}
                  className="rounded-2xl border border-[#E9DCCD] bg-[#F8F3EC] p-4"
                >
                  <div className="flex items-center justify-between text-xs text-[#7A2945]">
                    <span className="font-semibold">Chapitre {ch.number}</span>
                    <span className="tabular-nums text-[#5A4542]">Page {ch.pageStart}</span>
                  </div>
                  <p className="mt-1.5 font-serif text-base font-semibold text-[#382725]">
                    {ch.title}
                  </p>
                  <p className="mt-2 text-xs text-[#5A4542]">{ch.exerciseTitle}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
