import React from 'react';
import { ArrowRight, BookOpen } from 'lucide-react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { Book3DMockup } from './Book3DMockup';
import { HeartFiligree, RosePetal } from './BotanicalIllustrations';

const HERO_IMAGE_URL = '/src/assets/images/hero_editorial_portrait_1796565167748.jpg';

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();
  const { scrollY } = useScroll();
  const bgY = useTransform(scrollY, [0, 700], [0, prefersReducedMotion ? 0 : 72]);
  const bgScale = useTransform(scrollY, [0, 700], [1, prefersReducedMotion ? 1 : 1.07]);
  const petalOneY = useTransform(scrollY, [0, 700], [0, prefersReducedMotion ? 0 : -85]);
  const petalTwoY = useTransform(scrollY, [0, 700], [0, prefersReducedMotion ? 0 : 65]);

  return (
    <section
      id="accueil"
      className="relative overflow-hidden bg-gradient-to-br from-[#FBF7F2] via-[#F8F3EC] to-[#E8C9CD]/35 pt-10 pb-16 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28"
    >
      {/* Subtle Ambient Light & Parallax Sunlit Backdrop */}
      <motion.div
        aria-hidden="true"
        style={{ y: bgY, scale: bgScale }}
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <motion.img
          initial={prefersReducedMotion ? false : { scale: 1.08, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.24 }}
          transition={{ duration: 1.3, ease: [0.16, 1, 0.3, 1] }}
          src={HERO_IMAGE_URL}
          alt=""
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#F8F3EC] via-[#F8F3EC]/92 to-[#F8F3EC]/72" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#F8F3EC] via-transparent to-[#F8F3EC]/60" />
      </motion.div>

      {/* Multi-depth Floating Rose Petals */}
      <motion.div
        aria-hidden="true"
        style={{ y: petalOneY }}
        animate={
          prefersReducedMotion
            ? undefined
            : { rotate: [-14, 16, -14], x: [0, 12, 0], y: [0, -10, 0] }
        }
        transition={{ duration: 6.4, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute top-14 left-[4%] z-10"
      >
        <RosePetal variant="rose" className="h-10 w-10 opacity-75 drop-shadow-sm" />
      </motion.div>

      <motion.div
        aria-hidden="true"
        style={{ y: petalTwoY }}
        animate={
          prefersReducedMotion
            ? undefined
            : { rotate: [18, -12, 18], x: [0, -10, 0], y: [0, 12, 0] }
        }
        transition={{ duration: 7.4, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute bottom-20 right-[5%] z-10 hidden sm:block"
      >
        <RosePetal variant="burgundy" className="h-9 w-9 opacity-80 drop-shadow-md" />
      </motion.div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Editorial Storytelling & CTA */}
          <div className="lg:col-span-6 text-left">
            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="text-xs sm:text-sm font-medium tracking-[0.14em] text-[#7A2945] uppercase"
            >
              Cœur Lucide · Par Ousmane Bah
            </motion.p>

            <motion.h1
              initial={
                prefersReducedMotion
                  ? false
                  : { opacity: 0, y: 32, filter: 'blur(6px)' }
              }
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 0.85, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="mt-4 font-serif text-[clamp(2rem,3.9vw,3.35rem)] font-semibold leading-[1.14] tracking-tight text-[#382725] text-balance"
            >
              Et si tu avais tellement essayé de comprendre l’autre que tu avais fini par ne plus t’écouter toi-même ?
            </motion.h1>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="mt-5 max-w-xl text-base sm:text-lg leading-relaxed text-[#5A4542]"
            >
              Un guide de réflexion pour comprendre ce que tu as vécu, retrouver tes repères et avancer à ton rythme.
            </motion.p>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="mt-3 text-xs sm:text-sm font-medium text-[#7A2945]/90"
            >
              « Ce n’était pas de l’amour, c’était du contrôle » · Ebook PDF 66 pages · 12 chapitres · Journal de 30 jours
            </motion.p>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 22, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <motion.a
                href="#identification"
                whileHover={prefersReducedMotion ? undefined : { scale: 1.04, y: -2 }}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
                className="btn-shine group relative overflow-hidden inline-flex min-h-[52px] items-center gap-2.5 rounded-full bg-gradient-to-r from-[#7A2945] to-[#5E1E34] px-8 py-3.5 text-sm sm:text-base font-medium text-[#F8F3EC] shadow-[0_16px_34px_-12px_rgba(122,41,69,0.55)] transition-all whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7A2945]"
              >
                <span className="relative z-10">Découvrir le guide</span>
                <ArrowRight className="relative z-10 h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </motion.a>

              <motion.a
                href="#apercu"
                whileHover={prefersReducedMotion ? undefined : { scale: 1.03, y: -2 }}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
                className="inline-flex min-h-[52px] items-center gap-2 rounded-full border border-[#7A2945]/30 bg-[#FBF8F3] px-6 py-3 text-sm font-medium text-[#7A2945] shadow-xs transition-colors hover:bg-[#E8C9CD]/35 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7A2945]"
              >
                <BookOpen className="h-4 w-4" />
                <span>Feuilleter des extraits</span>
              </motion.a>
            </motion.div>

            <HeartFiligree className="mt-8 justify-start" />
          </div>

          {/* Right Column: Arched Sunlit Portrait Accent + 3D Floating Book Mockup */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.9, y: 34 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 relative flex items-center justify-center"
          >
            {/* Subtle Arched Editorial Frame behind the 3D Book */}
            <motion.div
              animate={prefersReducedMotion ? undefined : { y: [0, -6, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
              aria-hidden="true"
              className="hidden sm:block absolute left-2 lg:left-0 top-6 h-[320px] w-[220px] overflow-hidden rounded-t-full rounded-b-3xl border border-[#E9DCCD] bg-[#E9DCCD]/40 shadow-[0_24px_48px_-24px_rgba(90,69,66,0.3)]"
            >
              <img
                src={HERO_IMAGE_URL}
                alt=""
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-[58%_22%] opacity-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#F8F3EC]/65 via-transparent to-transparent" />
            </motion.div>

            <div className="relative z-10 sm:pl-20 lg:pl-24">
              <Book3DMockup />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
