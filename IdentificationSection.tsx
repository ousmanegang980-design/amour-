import React, { useState } from 'react';
import { CheckCircle2, ChevronDown } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { SITUATIONS } from '../data/guideData';
import { PetalDivider } from './BotanicalIllustrations';

const REFLECTION_PHOTO_URL = '/src/assets/images/reflection_sunset_scene_1796565167774.jpg';

export function IdentificationSection() {
  const prefersReducedMotion = useReducedMotion();
  const [activeId, setActiveId] = useState<string | null>(SITUATIONS[0].id);

  return (
    <section
      id="identification"
      className="relative overflow-hidden bg-gradient-to-b from-[#F8F3EC] via-[#F2E6DA]/65 to-[#F8F3EC] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <PetalDivider className="mb-12" />

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          {/* Left Column: Emotional Headline + Illustrated Sunset Scene */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <p className="text-xs font-medium tracking-[0.14em] text-[#7A2945] uppercase">
              Ce que tu ressens a un sens
            </p>
            <h2 className="mt-3 font-serif text-[clamp(1.75rem,3vw,2.45rem)] font-semibold leading-snug text-[#382725] text-balance">
              Parfois, le plus difficile n’est pas de partir. C’est de retrouver ses propres repères.
            </h2>
            <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#5A4542]">
              Quand une relation oscille entre attention et contrôle, il est naturel de perdre confiance en ses sensations. Ce guide n’accuse jamais : il t’aide à mettre des mots simples sur ce que tu traverses.
            </p>

            {/* Atmospheric Sunset Arch Photo */}
            <motion.div
              whileHover={prefersReducedMotion ? undefined : { y: -4 }}
              transition={{ duration: 0.3 }}
              className="mt-7 overflow-hidden rounded-3xl border border-[#E9DCCD] bg-[#FBF8F3] shadow-[0_22px_48px_-24px_rgba(90,69,66,0.28)]"
            >
              <div className="relative h-56 sm:h-64 overflow-hidden">
                <motion.img
                  animate={prefersReducedMotion ? undefined : { scale: [1, 1.05, 1] }}
                  transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
                  src={REFLECTION_PHOTO_URL}
                  alt="Femme assise face au soleil couchant dans un instant d'apaisement"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#382725]/45 via-transparent to-transparent" />
                <p className="absolute bottom-4 left-5 right-5 font-serif italic text-sm text-[#F8F3EC]">
                  « Observer avec douceur, sans jugement ni précipitation. »
                </p>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column: 4 Animated Interactive Situation Cards */}
          <div className="lg:col-span-7 space-y-4">
            {SITUATIONS.map((item, idx) => {
              const isOpen = activeId === item.id;
              return (
                <motion.div
                  key={item.id}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 24, x: 16 }}
                  whileInView={{ opacity: 1, y: 0, x: 0 }}
                  whileHover={prefersReducedMotion ? undefined : { x: 4, y: -2 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{ duration: 0.55, delay: idx * 0.09, ease: [0.16, 1, 0.3, 1] }}
                  className={`rounded-3xl border transition-all duration-200 ${
                    isOpen
                      ? 'border-[#7A2945]/45 bg-[#FBF8F3] shadow-[0_18px_38px_-20px_rgba(122,41,69,0.24)]'
                      : 'border-[#E9DCCD] bg-[#FBF8F3]/85 hover:border-[#7A2945]/25'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setActiveId(isOpen ? null : item.id)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 p-5 sm:p-6 text-left rounded-3xl focus-visible:outline-2 focus-visible:outline-[#7A2945]"
                  >
                    <div className="flex items-center gap-4">
                      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#E8C9CD]/55 text-[#7A2945]">
                        <CheckCircle2 className="h-5 w-5" />
                      </span>
                      <span className="font-serif text-lg sm:text-xl font-semibold text-[#382725]">
                        {item.title}
                      </span>
                    </div>

                    <motion.span
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                      className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#E9DCCD]/50 text-[#7A2945]"
                    >
                      <ChevronDown className="h-4 w-4" />
                    </motion.span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={prefersReducedMotion ? { opacity: 1 } : { height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={prefersReducedMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="border-t border-[#E9DCCD]/75 px-5 py-4 sm:px-6 sm:pb-5 pl-19 text-sm sm:text-base leading-relaxed text-[#5A4542]">
                          <p>{item.description}</p>
                          <p className="mt-2 text-xs font-semibold tracking-wide text-[#7A2945]">
                            Abordé dans : {item.chapterRef}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
