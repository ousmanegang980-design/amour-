import React from 'react';
import { Check, Feather } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { HeartFiligree, PetalDivider } from './BotanicalIllustrations';

const AUDIENCE_PHOTO_URL = '/src/assets/images/audience_light_window_1796565169336.jpg';
const AUTHOR_PORTRAIT_URL = '/src/assets/images/author_ousmane_real_pro_1796579571738.jpg';

const AUDIENCE_POINTS = [
  'À toute personne qui souhaite mieux comprendre une relation difficile sans chercher de diagnostic ni d’étiquette.',
  'À celles et ceux qui doutent encore parfois de leurs propres sensations et ont besoin d’un point de repère clair.',
  'À ceux qui veulent formuler des limites simples sans devoir convaincre ni se justifier interminablement.',
  'Ce guide d’information et de réflexion ne remplace en aucun cas un suivi psychologique, médical ou juridique.',
];

export function AudienceAndAuthorSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="pour-qui" className="relative bg-[#F8F3EC] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <PetalDivider className="mb-12" />

        {/* Part 1: À qui s'adresse ce guide ? */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, x: -28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.68, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <p className="text-xs font-medium tracking-[0.14em] text-[#7A2945] uppercase">
              À qui s’adresse ce guide ?
            </p>
            <h2 className="mt-3 font-serif text-[clamp(1.75rem,3vw,2.45rem)] font-semibold leading-snug text-[#382725] text-balance">
              Un accompagnement écrit pour avancer à ton rythme, en sécurité
            </h2>

            <ul className="mt-6 space-y-4">
              {AUDIENCE_POINTS.map((point, idx) => (
                <motion.li
                  key={idx}
                  initial={prefersReducedMotion ? false : { opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.48, delay: idx * 0.08 }}
                  className="flex items-start gap-3.5 text-sm sm:text-base leading-relaxed text-[#5A4542]"
                >
                  <span className="mt-1 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#7A2945] text-[#F8F3EC]">
                    <Check className="h-3.5 w-3.5 stroke-[2.5]" />
                  </span>
                  <span>{point}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, x: 28, scale: 0.97 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <div className="overflow-hidden rounded-3xl border border-[#E9DCCD] bg-[#FBF8F3] shadow-[0_24px_52px_-26px_rgba(90,69,66,0.28)]">
              <motion.img
                whileHover={prefersReducedMotion ? undefined : { scale: 1.04 }}
                transition={{ duration: 0.5 }}
                src={AUDIENCE_PHOTO_URL}
                alt="Moment de calme près d'une fenêtre baignée de lumière matinale"
                referrerPolicy="no-referrer"
                className="h-72 sm:h-80 w-full object-cover object-center"
              />
            </div>
          </motion.div>
        </div>

        {/* Part 2: À propos de l'auteur — Ousmane Bah with REAL Professional Portrait */}
        <motion.div
          id="auteur"
          initial={prefersReducedMotion ? false : { opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
          className="mt-16 overflow-hidden rounded-[32px] border border-[#E9DCCD] bg-gradient-to-br from-[#FBF8F3] via-[#F7EFE8] to-[#F3E1DF]/65 shadow-[0_26px_58px_-28px_rgba(90,69,66,0.26)] grid grid-cols-1 lg:grid-cols-12"
        >
          <div className="relative h-80 sm:h-96 lg:h-auto lg:col-span-5 overflow-hidden bg-[#E9DCCD]">
            <motion.img
              whileHover={prefersReducedMotion ? undefined : { scale: 1.04 }}
              transition={{ duration: 0.5 }}
              src={AUTHOR_PORTRAIT_URL}
              alt="Portrait professionnel d'Ousmane Bah, auteur de Cœur Lucide"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover object-top"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-transparent via-transparent to-[#F7EFE8]/35" />
          </div>

          <div className="lg:col-span-7 p-7 sm:p-10 lg:p-12 flex flex-col justify-center">
            <div className="flex items-center gap-2 text-xs font-medium tracking-[0.14em] text-[#7A2945] uppercase">
              <Feather className="h-4 w-4" />
              <span>À propos de l’auteur</span>
            </div>
            <h3 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#382725]">
              Ousmane Bah
            </h3>

            <div className="mt-4 space-y-3 text-sm sm:text-base leading-relaxed text-[#5A4542]">
              <p>
                Ousmane Bah est auteur et créateur de contenu francophone. Avec la collection éditoriale{' '}
                <strong className="font-semibold text-[#382725]">Cœur Lucide</strong>, il propose des guides de réflexion clairs et bienveillants pour celles et ceux qui cherchent à mieux comprendre les dynamiques de contrôle.
              </p>
              <p>
                Son approche met l’accent sur l’observation concrète des faits, l’absence totale de culpabilisation et des outils pratiques respectueux du rythme de chacun.
              </p>
            </div>

            <blockquote className="mt-6 rounded-2xl border border-[#E9DCCD] bg-[#F8F3EC]/85 p-5 font-serif italic text-base sm:text-lg text-[#382725]">
              « Un fait observé, une limite comprise, une demande d’aide : parfois, c’est ainsi que la clarté commence. »
            </blockquote>

            <HeartFiligree className="mt-6 justify-start" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
