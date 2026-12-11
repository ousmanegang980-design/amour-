import React, { useCallback, useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X, ZoomIn } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { PREVIEW_PAGES } from '../data/guideData';
import { renderPdfPage } from '../services/pdfRenderer';
import { PetalDivider } from './BotanicalIllustrations';

export function PdfPreviewSection() {
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [pageImages, setPageImages] = useState<Record<number, string>>({});
  const [zoomImages, setZoomImages] = useState<Record<number, string>>({});
  const [isZoomOpen, setIsZoomOpen] = useState(false);

  const currentItem = PREVIEW_PAGES[activeIndex];
  const prevIndex = (activeIndex - 1 + PREVIEW_PAGES.length) % PREVIEW_PAGES.length;
  const nextIndex = (activeIndex + 1) % PREVIEW_PAGES.length;

  const loadPage = useCallback(async (pageNumber: number, highRes = false) => {
    const scale = highRes ? 2.4 : 1.5;
    try {
      const rendered = await renderPdfPage(pageNumber, scale);
      if (highRes) {
        setZoomImages((prev) => ({ ...prev, [pageNumber]: rendered.dataUrl }));
      } else {
        setPageImages((prev) => ({ ...prev, [pageNumber]: rendered.dataUrl }));
      }
    } catch {
      // Handled gracefully
    }
  }, []);

  useEffect(() => {
    const pagesToLoad = [
      PREVIEW_PAGES[prevIndex].pageNumber,
      PREVIEW_PAGES[activeIndex].pageNumber,
      PREVIEW_PAGES[nextIndex].pageNumber,
    ];
    pagesToLoad.forEach((p) => {
      if (!pageImages[p]) {
        loadPage(p, false);
      }
    });
  }, [activeIndex, prevIndex, nextIndex, loadPage, pageImages]);

  useEffect(() => {
    if (isZoomOpen && !zoomImages[currentItem.pageNumber]) {
      loadPage(currentItem.pageNumber, true);
    }
  }, [isZoomOpen, currentItem.pageNumber, loadPage, zoomImages]);

  const goPrev = () => {
    setDirection(-1);
    setActiveIndex((prev) => (prev - 1 + PREVIEW_PAGES.length) % PREVIEW_PAGES.length);
  };

  const goNext = () => {
    setDirection(1);
    setActiveIndex((prev) => (prev + 1) % PREVIEW_PAGES.length);
  };

  const selectIndex = (idx: number) => {
    setDirection(idx >= activeIndex ? 1 : -1);
    setActiveIndex(idx);
  };

  const currentImg = pageImages[currentItem.pageNumber];
  const currentZoomImg = zoomImages[currentItem.pageNumber] || currentImg;

  return (
    <section id="apercu" className="relative bg-[#F8F3EC] py-16 sm:py-24 overflow-hidden">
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
            Aperçu interactif du PDF
          </p>
          <h2 className="mt-3 font-serif text-[clamp(1.75rem,3vw,2.5rem)] font-semibold text-[#382725] text-balance">
            Feuillette de véritables pages du guide
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#5A4542]">
            Découvre le ton, la mise en page aérée et les exercices réels tirés des 66 pages de l’ouvrage.
          </p>
        </motion.div>

        {/* Interactive Flipbook Gallery Stage */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 rounded-3xl border border-[#E9DCCD] bg-gradient-to-br from-[#FBF8F3] via-[#F7ECE4]/60 to-[#F3DFD6]/55 p-5 sm:p-10 shadow-[0_24px_56px_-28px_rgba(90,69,66,0.28)]"
        >
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            {/* Left/Center Page Flip Stage */}
            <div className="lg:col-span-7 flex items-center justify-center gap-3 sm:gap-5 perspective-1200">
              <motion.button
                type="button"
                whileHover={prefersReducedMotion ? undefined : { scale: 1.1 }}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.92 }}
                onClick={goPrev}
                aria-label="Page précédente"
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#7A2945]/25 bg-[#F8F3EC] text-[#7A2945] shadow-sm transition-colors hover:bg-[#7A2945] hover:text-[#F8F3EC] focus-visible:outline-2 focus-visible:outline-[#7A2945]"
              >
                <ChevronLeft className="h-5 w-5" />
              </motion.button>

              <div className="relative w-full max-w-[330px] aspect-[9/14.2]">
                <AnimatePresence mode="wait" custom={direction}>
                  <motion.button
                    key={currentItem.pageNumber}
                    type="button"
                    onClick={() => setIsZoomOpen(true)}
                    aria-label={`Agrandir ${currentItem.label}`}
                    custom={direction}
                    initial={
                      prefersReducedMotion
                        ? { opacity: 0 }
                        : { opacity: 0, rotateY: direction * 22, x: direction * 24, scale: 0.96 }
                    }
                    animate={{ opacity: 1, rotateY: 0, x: 0, scale: 1 }}
                    exit={
                      prefersReducedMotion
                        ? { opacity: 0 }
                        : { opacity: 0, rotateY: direction * -18, x: direction * -24, scale: 0.96 }
                    }
                    transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
                    className="group relative block h-full w-full overflow-hidden rounded-2xl border border-[#E9DCCD] bg-[#FAF6EF] shadow-[0_24px_48px_-16px_rgba(90,69,66,0.38)] focus-visible:outline-2 focus-visible:outline-[#7A2945]"
                  >
                    {currentImg ? (
                      <img
                        src={currentImg}
                        alt={`Page ${currentItem.pageNumber} — ${currentItem.label}`}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
                        <div className="h-8 w-8 animate-spin rounded-full border-2 border-[#E9DCCD] border-t-[#7A2945]" />
                        <p className="mt-3 text-xs text-[#5A4542]">
                          Préparation de la page {currentItem.pageNumber}…
                        </p>
                      </div>
                    )}

                    <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-full bg-[#7A2945]/92 px-3.5 py-1.5 text-xs font-medium text-[#F8F3EC] shadow-md">
                      <ZoomIn className="h-3.5 w-3.5" />
                      <span>Agrandir</span>
                    </span>
                  </motion.button>
                </AnimatePresence>
              </div>

              <motion.button
                type="button"
                whileHover={prefersReducedMotion ? undefined : { scale: 1.1 }}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.92 }}
                onClick={goNext}
                aria-label="Page suivante"
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#7A2945]/25 bg-[#F8F3EC] text-[#7A2945] shadow-sm transition-colors hover:bg-[#7A2945] hover:text-[#F8F3EC] focus-visible:outline-2 focus-visible:outline-[#7A2945]"
              >
                <ChevronRight className="h-5 w-5" />
              </motion.button>
            </div>

            {/* Right Page Info & Direct Selector */}
            <div className="lg:col-span-5 flex flex-col justify-between">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentItem.pageNumber}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                >
                  <p className="text-xs font-semibold tracking-[0.12em] text-[#7A2945] uppercase">
                    {currentItem.category}
                  </p>
                  <h3 className="mt-2 font-serif text-2xl sm:text-3xl font-semibold text-[#382725]">
                    {currentItem.label}
                  </h3>
                  <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#5A4542]">
                    {currentItem.description}
                  </p>
                </motion.div>
              </AnimatePresence>

              <div className="mt-7">
                <p className="mb-3 text-xs font-medium text-[#5A4542]">
                  Choisir un extrait à consulter :
                </p>
                <div className="flex flex-wrap gap-2">
                  {PREVIEW_PAGES.map((item, idx) => {
                    const isSelected = idx === activeIndex;
                    return (
                      <button
                        key={item.pageNumber}
                        type="button"
                        onClick={() => selectIndex(idx)}
                        className={`rounded-full px-3.5 py-2 text-xs font-medium transition-all ${
                          isSelected
                            ? 'bg-[#7A2945] text-[#F8F3EC] shadow-sm'
                            : 'border border-[#E9DCCD] bg-[#F8F3EC] text-[#5A4542] hover:border-[#7A2945]/40 hover:text-[#7A2945]'
                        }`}
                      >
                        p.{item.pageNumber} · {item.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* High-Resolution Lightbox Modal */}
      <AnimatePresence>
        {isZoomOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`Aperçu agrandi — ${currentItem.label}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsZoomOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#382725]/65 backdrop-blur-sm p-3 sm:p-6"
          >
            <motion.div
              initial={prefersReducedMotion ? false : { scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={prefersReducedMotion ? undefined : { scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[92vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl border border-[#E9DCCD] bg-[#F8F3EC] shadow-2xl"
            >
              <div className="flex items-center justify-between gap-4 border-b border-[#E9DCCD] px-5 py-3.5">
                <div className="min-w-0">
                  <p className="text-xs font-medium text-[#7A2945]">{currentItem.category}</p>
                  <p className="truncate font-serif text-base font-semibold text-[#382725]">
                    {currentItem.label}
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={goPrev}
                    aria-label="Page précédente"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E9DCCD] bg-[#FBF8F3] text-[#7A2945] hover:bg-[#E8C9CD]/35"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={goNext}
                    aria-label="Page suivante"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E9DCCD] bg-[#FBF8F3] text-[#7A2945] hover:bg-[#E8C9CD]/35"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsZoomOpen(false)}
                    aria-label="Fermer"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#7A2945] text-[#F8F3EC]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>
              <div className="editorial-scroll flex-1 overflow-y-auto bg-[#F4ECE1] p-4 sm:p-6">
                {currentZoomImg ? (
                  <img
                    src={currentZoomImg}
                    alt={`Page ${currentItem.pageNumber} du guide`}
                    referrerPolicy="no-referrer"
                    className="mx-auto w-full max-w-[540px] rounded-xl border border-[#E9DCCD] bg-[#F8F3EC] shadow-md"
                  />
                ) : (
                  <div className="flex h-80 items-center justify-center">
                    <div className="h-8 w-8 animate-spin rounded-full border-2 border-[#E9DCCD] border-t-[#7A2945]" />
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
