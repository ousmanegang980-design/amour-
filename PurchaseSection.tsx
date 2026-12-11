import React, { useEffect } from 'react';
import { ExternalLink, Globe2, ShieldCheck } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { AfricaSilhouetteIcon, HeartFiligree } from './BotanicalIllustrations';

const PAYHIP_URL = 'https://payhip.com/b/T49fj';
const CHARIOW_SCRIPT_SRC = 'https://js.chariowcdn.com/v1/widget.min.js';
const CHARIOW_CSS_HREF = 'https://js.chariowcdn.com/v1/widget.min.css';

export function PurchaseSection() {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!document.querySelector(`link[href="${CHARIOW_CSS_HREF}"]`)) {
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = CHARIOW_CSS_HREF;
      document.head.appendChild(link);
    }

    if (!document.querySelector(`script[src="${CHARIOW_SCRIPT_SRC}"]`)) {
      const script = document.createElement('script');
      script.src = CHARIOW_SCRIPT_SRC;
      script.async = true;
      document.head.appendChild(script);
    }
  }, []);

  return (
    <section
      id="acheter"
      className="relative overflow-hidden bg-gradient-to-b from-[#F8F3EC] via-[#E9DCCD]/65 to-[#F8F3EC] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-center"
        >
          <p className="text-xs font-medium tracking-[0.14em] text-[#7A2945] uppercase">
            Accès immédiat à l’ebook PDF
          </p>
          <h2 className="mt-3 font-serif text-[clamp(1.85rem,3.2vw,2.65rem)] font-semibold text-[#382725] text-balance">
            Télécharger « Ce n’était pas de l’amour, c’était du contrôle »
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm sm:text-base text-[#5A4542]">
            Choisis simplement la plateforme adaptée à ta zone géographique : tu reçois exactement le même ouvrage complet de 66 pages au format PDF.
          </p>
          <HeartFiligree className="mt-5" />
        </motion.div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {/* Option 1: Parcours International (Payhip) */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            whileHover={prefersReducedMotion ? undefined : { y: -5 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between rounded-3xl border border-[#E9DCCD] bg-[#FBF8F3] p-7 sm:p-9 shadow-[0_22px_48px_-24px_rgba(90,69,66,0.24)]"
          >
            <div>
              <div className="flex items-center gap-3">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E8C9CD]/45 text-[#7A2945]">
                  <Globe2 className="h-6 w-6" />
                </span>
                <div>
                  <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#382725]">
                    Parcours International
                  </h3>
                  <p className="text-xs sm:text-sm text-[#5A4542]">
                    Europe, Amérique du Nord, reste du monde
                  </p>
                </div>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-[#5A4542]">
                Règlement sécurisé par carte bancaire internationale ou PayPal via Payhip, avec téléchargement immédiat après confirmation.
              </p>
            </div>

            <div className="mt-7">
              <motion.a
                href={PAYHIP_URL}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={prefersReducedMotion ? undefined : { scale: 1.03, y: -2 }}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
                className="btn-shine relative overflow-hidden inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#7A2945] to-[#5E1E34] px-6 py-3.5 text-sm sm:text-base font-medium text-[#F8F3EC] shadow-[0_14px_28px_-10px_rgba(122,41,69,0.55)]"
              >
                <span>Acheter avec Payhip</span>
                <ExternalLink className="h-4 w-4 shrink-0" />
              </motion.a>
              <p className="mt-2.5 text-center text-xs text-[#5A4542]/80">
                Redirection sécurisée vers payhip.com/b/T49fj
              </p>
            </div>
          </motion.div>

          {/* Option 2: Parcours Afrique (Official Chariow Widget) */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            whileHover={prefersReducedMotion ? undefined : { y: -5 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between rounded-3xl border border-[#E9DCCD] bg-[#FBF8F3] p-7 sm:p-9 shadow-[0_22px_48px_-24px_rgba(90,69,66,0.24)]"
          >
            <div>
              <div className="flex items-center gap-3">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E9DCCD]/75 text-[#7A2945]">
                  <AfricaSilhouetteIcon className="h-7 w-7" />
                </span>
                <div>
                  <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#382725]">
                    Parcours Afrique
                  </h3>
                  <p className="text-xs sm:text-sm text-[#5A4542]">
                    Mobile Money · Cartes locales &amp; internationales
                  </p>
                </div>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-[#5A4542]">
                Paiement fluide adapté aux moyens de règlement d’Afrique de l’Ouest et Centrale via la boutique Chariow.
              </p>
            </div>

            <div className="mt-7 flex flex-col items-center">
              <div className="flex min-h-[52px] w-full items-center justify-center">
                <div
                  id="chariow-widget"
                  data-product-id="prd_8yxkdwvf"
                  data-store-domain="rfikcmwb.mychariow.shop"
                  data-style="tap"
                  data-border-style="rounded"
                  data-cta-width="xs"
                  data-cta-animation="pulse_glow"
                  data-locale="en"
                  data-primary-color="#FFCC00"
                  data-background-color="#FFFFFF"
                  data-custom-cta-text="Télécharger maintenant"
                />
              </div>
              <p className="mt-2.5 text-center text-xs text-[#5A4542]/80">
                Paiement sécurisé via Chariow
              </p>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-3 text-xs sm:text-sm text-[#5A4542]"
        >
          <ShieldCheck className="h-4 w-4 text-[#7A2945]" />
          <span>Ebook PDF de 66 pages · 12 chapitres · Démarche 21 jours facultative · Journal de 30 jours inclus</span>
        </motion.div>
      </div>
    </section>
  );
}
