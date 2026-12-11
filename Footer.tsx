import React, { useState } from 'react';
import { X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { HeartBrandLogo } from './BotanicalIllustrations';

type LegalModalType = 'contact' | 'mentions' | 'confidentialite' | null;

export function Footer() {
  const prefersReducedMotion = useReducedMotion();
  const [modalType, setModalType] = useState<LegalModalType>(null);

  return (
    <footer className="border-t border-[#E9DCCD] bg-gradient-to-b from-[#EFE3D5]/75 to-[#E9DCCD]/90 py-14 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <div className="flex items-center gap-3">
              <HeartBrandLogo className="h-9 w-9 shrink-0" />
              <p className="font-serif text-2xl sm:text-3xl font-semibold tracking-[0.12em] text-[#7A2945]">
                CŒUR LUCIDE
              </p>
            </div>
            <p className="mt-2 font-serif text-lg italic text-[#382725]">
              Comprendre. Se retrouver. Avancer.
            </p>
            <p className="mt-4 max-w-md text-xs sm:text-sm leading-relaxed text-[#5A4542]">
              « Ce n’était pas de l’amour, c’était du contrôle » — Guide d’information et de réflexion par Ousmane Bah. Cet ouvrage ne remplace pas un accompagnement psychologique, médical ou juridique.
            </p>
          </div>

          <div className="md:col-span-5 flex flex-col md:items-end gap-4">
            <nav
              aria-label="Liens rapides du pied de page"
              className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-[#5A4542]"
            >
              <a href="#guide" className="hover:text-[#7A2945] transition-colors">
                Le guide
              </a>
              <a href="#apercu" className="hover:text-[#7A2945] transition-colors">
                Aperçu PDF
              </a>
              <a href="#acheter" className="hover:text-[#7A2945] transition-colors">
                Acheter
              </a>
              <a href="#faq" className="hover:text-[#7A2945] transition-colors">
                FAQ
              </a>
            </nav>

            <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-[#5A4542]/90">
              <button
                type="button"
                onClick={() => setModalType('contact')}
                className="underline decoration-[#7A2945]/35 underline-offset-4 hover:text-[#7A2945] focus-visible:outline-2 focus-visible:outline-[#7A2945]"
              >
                Contact
              </button>
              <button
                type="button"
                onClick={() => setModalType('mentions')}
                className="underline decoration-[#7A2945]/35 underline-offset-4 hover:text-[#7A2945] focus-visible:outline-2 focus-visible:outline-[#7A2945]"
              >
                Mentions légales
              </button>
              <button
                type="button"
                onClick={() => setModalType('confidentialite')}
                className="underline decoration-[#7A2945]/35 underline-offset-4 hover:text-[#7A2945] focus-visible:outline-2 focus-visible:outline-[#7A2945]"
              >
                Politique de confidentialité
              </button>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-[#5A4542]/15 pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-[#5A4542]/80">
          <p>© {new Date().getFullYear()} Cœur Lucide · Ousmane Bah</p>
          <p>Comprendre · Reprendre ses repères · Avancer à son rythme</p>
        </div>
      </div>

      {/* Customer-Facing Legal & Contact Modal */}
      <AnimatePresence>
        {modalType && (
          <motion.div
            role="dialog"
            aria-modal="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setModalType(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#382725]/55 backdrop-blur-sm p-4"
          >
            <motion.div
              initial={prefersReducedMotion ? false : { scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={prefersReducedMotion ? undefined : { scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg rounded-3xl border border-[#E9DCCD] bg-[#F8F3EC] p-6 sm:p-8 shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4 border-b border-[#E9DCCD] pb-4">
                <h3 className="font-serif text-xl font-semibold text-[#382725]">
                  {modalType === 'contact' && 'Contact — Cœur Lucide'}
                  {modalType === 'mentions' && 'Mentions légales'}
                  {modalType === 'confidentialite' && 'Politique de confidentialité'}
                </h3>
                <button
                  type="button"
                  onClick={() => setModalType(null)}
                  aria-label="Fermer la fenêtre"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#E9DCCD] bg-[#FBF8F3] text-[#7A2945] hover:bg-[#E8C9CD]/35"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-5 space-y-3 text-sm leading-relaxed text-[#5A4542]">
                {modalType === 'contact' && (
                  <>
                    <p>
                      Pour toute question liée à l’ouvrage{' '}
                      <strong className="text-[#382725]">
                        Ce n’était pas de l’amour, c’était du contrôle
                      </strong>{' '}
                      ou au suivi d’une commande :
                    </p>
                    <p>
                      Boutique Chariow :{' '}
                      <span className="font-medium text-[#7A2945]">
                        rfikcmwb.mychariow.shop
                      </span>
                    </p>
                    <p>
                      Page Payhip :{' '}
                      <a
                        href="https://payhip.com/b/T49fj"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium text-[#7A2945] underline underline-offset-4"
                      >
                        payhip.com/b/T49fj
                      </a>
                    </p>
                  </>
                )}

                {modalType === 'mentions' && (
                  <>
                    <p>
                      <strong className="text-[#382725]">Édition &amp; Auteur :</strong>{' '}
                      Ousmane Bah — Marque éditoriale Cœur Lucide.
                    </p>
                    <p>
                      <strong className="text-[#382725]">Nature du contenu :</strong>{' '}
                      Ouvrage numérique d’information et de réflexion personnelle (PDF de 66 pages). Ne constitue pas un avis médical, psychologique ou juridique.
                    </p>
                  </>
                )}

                {modalType === 'confidentialite' && (
                  <>
                    <p>
                      Ce site vitrine ne collecte aucune donnée personnelle ni traceur publicitaire lors de la consultation des extraits.
                    </p>
                    <p>
                      Les transactions et la livraison du fichier PDF sont traitées directement par les plateformes tierces choisies lors de l’achat (Payhip ou Chariow), selon leurs politiques de confidentialité respectives.
                    </p>
                  </>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </footer>
  );
}
