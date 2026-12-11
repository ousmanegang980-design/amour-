import React, { useState } from 'react';
import {
  BookOpen,
  CalendarDays,
  ChevronDown,
  ListChecks,
  NotebookPen,
  PenLine,
  ShieldCheck,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { CHAPTERS, GUIDE_FEATURES, GUIDE_STATS } from '../data/guideData';
import { PetalDivider } from './BotanicalIllustrations';

const BOTANICAL_BG_URL = '/src/assets/images/botanical_petals_backdrop_1796565168882.jpg';

const FEATURE_ICONS = [
  BookOpen,
  ListChecks,
  CalendarDays,
  NotebookPen,
  PenLine,
  ShieldCheck,
];

export function GuideContentsSection() {
  const prefersReducedMotion = useReducedMotion();
  const [showAllChapters, setShowAllChapters] = useState(false);

  return (
    <section
      id="guide"
      className="relative overflow-hidden bg-gradient-to-b from-[#F8F3EC] via-[#F2E6DA]/60 to-[#F8F3EC] py-16 sm:py-24"
    >
      {/* Subtle Ambient Botanical Backdrop */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <img
          src={BOTANICAL_BG_URL}
          alt=""
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover opacity-14"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#F8F3EC] via-[#F8F3EC]/75 to-[#F8F3EC]" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <PetalDivider className="mb-12" />

        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="text-xs font-medium tracking-[0.14em] text-[#7A2945] uppercase">
            Ce que contient le guide
          </p>
          <h2 className="mt-3 font-serif text-[clamp(1.75rem,3vw,2.5rem)] font-semibold text-[#382725] text-balance">
            Soixante-six pages structurées pour clarifier sans bousculer
          </h2>
        </motion.div>

        {/* Key Editorial Stats Strip */}
        <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {GUIDE_STATS.map((stat, idx) => (
            <motion.div
              key={stat.value + stat.label}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 22, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              whileHover={prefersReducedMotion ? undefined : { y: -4 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="rounded-3xl border border-[#E9DCCD] bg-[#FBF8F3] p-6 text-center shadow-[0_14px_32px_-20px_rgba(90,69,66,0.2)]"
            >
              <p className="font-serif text-3xl sm:text-4xl font-semibold text-[#7A2945] tabular-nums">
                {stat.value}
              </p>
              <p className="mt-2 text-xs sm:text-sm leading-snug text-[#5A4542]">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>

        {/* 6 Concrete Content Cards */}
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {GUIDE_FEATURES.map((feat, idx) => {
            const Icon = FEATURE_ICONS[idx % FEATURE_ICONS.length];
            return (
              <motion.div
                key={feat.title}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={prefersReducedMotion ? undefined : { y: -5 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.52, delay: idx * 0.07, ease: [0.16, 1, 0.3, 1] }}
                className="group rounded-3xl border border-[#E9DCCD] bg-[#FBF8F3]/95 p-6 shadow-[0_14px_34px_-22px_rgba(90,69,66,0.2)] flex flex-col justify-between"
              >
                <div>
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#E8C9CD]/45 text-[#7A2945] transition-transform duration-200 group-hover:scale-110">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 font-serif text-lg font-semibold text-[#382725]">
                    {feat.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#5A4542]">
                    {feat.detail}
                  </p>
                </div>
                <p className="mt-4 pt-3 border-t border-[#E9DCCD]/70 text-xs font-medium text-[#7A2945]">
                  {feat.meta}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Expandable Full 12 Chapters Summary */}
        <div className="mt-10 text-center">
          <motion.button
            type="button"
            whileHover={prefersReducedMotion ? undefined : { scale: 1.02 }}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
            onClick={() => setShowAllChapters((prev) => !prev)}
            aria-expanded={showAllChapters}
            className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-[#7A2945]/35 bg-[#FBF8F3] px-7 py-3 text-sm font-medium text-[#7A2945] shadow-xs transition-colors hover:bg-[#E8C9CD]/35 focus-visible:outline-2 focus-visible:outline-[#7A2945]"
          >
            <span>{showAllChapters ? 'Masquer le sommaire complet' : 'Consulter la liste des 12 chapitres'}</span>
            <motion.span animate={{ rotate: showAllChapters ? 180 : 0 }} transition={{ duration: 0.2 }}>
              <ChevronDown className="h-4 w-4" />
            </motion.span>
          </motion.button>

          <AnimatePresence initial={false}>
            {showAllChapters && (
              <motion.div
                initial={prefersReducedMotion ? { opacity: 1 } : { height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={prefersReducedMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                className="overflow-hidden text-left"
              >
                <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 rounded-3xl border border-[#E9DCCD] bg-[#FBF8F3] p-6">
                  {CHAPTERS.map((ch) => (
                    <div
                      key={ch.number}
                      className="rounded-2xl border border-[#E9DCCD]/80 bg-[#F8F3EC] p-4"
                    >
                      <div className="flex items-center justify-between text-xs text-[#7A2945]">
                        <span className="font-semibold">{ch.stepLabel}</span>
                        <span className="tabular-nums text-[#5A4542]">p. {ch.pageStart}</span>
                      </div>
                      <p className="mt-1 font-serif text-base font-semibold text-[#382725]">
                        {ch.number}. {ch.title}
                      </p>
                      <p className="mt-1 text-xs text-[#5A4542]">{ch.exerciseTitle}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
