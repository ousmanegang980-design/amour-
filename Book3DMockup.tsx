import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { extractPdfCrop, PDF_CROPS } from '../services/pdfRenderer';
import { RosePetal } from './BotanicalIllustrations';

export function Book3DMockup() {
  const prefersReducedMotion = useReducedMotion();
  const [coverSrc, setCoverSrc] = useState<string | null>(null);
  const [tilt, setTilt] = useState({ rotateX: 4, rotateY: -15 });
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    let active = true;
    extractPdfCrop(1, PDF_CROPS.bookCoverCard, 2.2)
      .then((src) => {
        if (active) setCoverSrc(src);
      })
      .catch(() => {
        // Fallback typographic cover remains visible gracefully
      });
    return () => {
      active = false;
    };
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || e.pointerType === 'touch') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const xRatio = (e.clientX - rect.left) / rect.width - 0.5;
    const yRatio = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rotateX: 5 - yRatio * 18,
      rotateY: -13 + xRatio * 24,
    });
  };

  const handlePointerLeave = () => {
    setIsHovered(false);
    setTilt({ rotateX: 4, rotateY: -15 });
  };

  return (
    <div
      onPointerEnter={() => setIsHovered(true)}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative mx-auto flex w-full max-w-[360px] sm:max-w-[400px] flex-col items-center justify-center pt-4 pb-10 perspective-1200 select-none"
    >
      {/* Warm golden aura breathing behind the book */}
      <motion.div
        aria-hidden="true"
        animate={
          prefersReducedMotion
            ? undefined
            : { scale: [0.96, 1.12, 0.96], opacity: [0.6, 0.95, 0.6] }
        }
        transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute inset-x-4 top-6 bottom-12 rounded-full bg-gradient-to-br from-[#E8C9CD]/75 via-[#E9DCCD]/80 to-[#7A2945]/20 blur-3xl"
      />

      {/* Floating decorative rose petals orbiting around the book */}
      <motion.div
        aria-hidden="true"
        animate={
          prefersReducedMotion
            ? undefined
            : { y: [0, -14, 0], x: [0, 6, 0], rotate: [-14, 14, -14] }
        }
        transition={{ duration: 4.6, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -top-2 right-4 z-20"
      >
        <RosePetal variant="burgundy" className="h-10 w-10 drop-shadow-md" />
      </motion.div>

      <motion.div
        aria-hidden="true"
        animate={
          prefersReducedMotion
            ? undefined
            : { y: [0, 12, 0], x: [0, -6, 0], rotate: [20, -4, 20] }
        }
        transition={{ duration: 5.4, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute bottom-14 left-1 z-20"
      >
        <RosePetal variant="rose" className="h-9 w-9 drop-shadow-sm" />
      </motion.div>

      {/* Floating 3D Book Assembly with continuous orbital sway & levitation */}
      <motion.div
        animate={
          prefersReducedMotion
            ? { rotateX: 4, rotateY: -15 }
            : isHovered
              ? {
                  y: -14,
                  rotateX: tilt.rotateX,
                  rotateY: tilt.rotateY,
                  scale: 1.03,
                }
              : {
                  y: [0, -13, 0],
                  rotateX: [3, 7, 3],
                  rotateY: [-18, -9, -18],
                  scale: 1,
                }
        }
        transition={
          prefersReducedMotion
            ? { duration: 0 }
            : isHovered
              ? { type: 'spring', stiffness: 170, damping: 16 }
              : {
                  y: { duration: 4.5, repeat: Infinity, ease: 'easeInOut' },
                  rotateX: { duration: 6.2, repeat: Infinity, ease: 'easeInOut' },
                  rotateY: { duration: 6.8, repeat: Infinity, ease: 'easeInOut' },
                  scale: { duration: 0.3 },
                }
        }
        className="preserve-3d relative z-10 w-[232px] sm:w-[266px] aspect-[1/1.54]"
      >
        {/* Hardcover Spine */}
        <div
          aria-hidden="true"
          style={{
            transform: 'rotateY(-90deg) translateZ(16px)',
            width: '32px',
          }}
          className="absolute inset-y-[2px] left-0 origin-left rounded-l-sm bg-gradient-to-b from-[#6F243D] via-[#7A2945] to-[#52182C] shadow-inner flex items-center justify-center"
        >
          <span
            style={{ writingMode: 'vertical-rl' }}
            className="rotate-180 font-serif text-[9px] tracking-[0.24em] text-[#F8F3EC]/90 uppercase"
          >
            CŒUR LUCIDE · OUSMANE BAH
          </span>
        </div>

        {/* Cream Paper Page Block */}
        <div
          aria-hidden="true"
          style={{
            transform: 'rotateY(90deg) translateZ(15px)',
            width: '30px',
            backgroundImage:
              'repeating-linear-gradient(90deg, #FBF8F3 0px, #FBF8F3 2px, #DFCEBA 2px, #DFCEBA 3px)',
          }}
          className="absolute inset-y-[5px] right-0 origin-right rounded-r-xs border-y border-[#DFCEBA]"
        />

        {/* Back Cover */}
        <div
          aria-hidden="true"
          style={{ transform: 'translateZ(-16px)' }}
          className="absolute inset-0 rounded-r-xl rounded-l-sm bg-[#D8BEB0] shadow-2xl"
        />

        {/* Front Cover — Real Page 1 PDF Render */}
        <div
          style={{ transform: 'translateZ(16px)' }}
          className="relative h-full w-full overflow-hidden rounded-r-xl rounded-l-[4px] border border-[#E9DCCD] bg-[#E3D4CA] shadow-[22px_28px_50px_-14px_rgba(90,69,66,0.42)]"
        >
          <div className="absolute inset-0 flex flex-col justify-between bg-gradient-to-b from-[#F5EFE6] via-[#EAE0D5] to-[#DFD1C7] p-5 text-[#382725]">
            <div className="flex-1 rounded-t-md bg-gradient-to-b from-[#EFE8DC] to-[#D9C7B7]/40 border border-[#E9DCCD]/70 flex items-center justify-center">
              <div className="h-24 w-16 rounded-t-full border border-[#7A2945]/25 bg-[#F8F3EC]/70" />
            </div>
            <div className="pt-4">
              <p className="text-[9px] font-semibold tracking-[0.18em] text-[#7A2945] uppercase">
                CŒUR LUCIDE / GUIDE DE RÉFLEXION
              </p>
              <p className="mt-2 font-serif text-lg font-semibold leading-tight text-[#382725]">
                Ce n’était pas de l’amour, c’était du contrôle
              </p>
              <p className="mt-2 text-[9px] text-[#5A4542]">
                Comprendre · Reprendre ses repères · Avancer à son rythme
              </p>
              <div className="mt-3 border-t border-[#7A2945]/30 pt-2">
                <p className="text-[9px] font-semibold tracking-[0.12em] text-[#382725] uppercase">
                  Ousmane Bah
                </p>
              </div>
            </div>
          </div>

          {coverSrc && (
            <img
              src={coverSrc}
              alt="Couverture de l'ebook Ce n'était pas de l'amour, c'était du contrôle par Ousmane Bah"
              referrerPolicy="no-referrer"
              className="relative z-10 h-full w-full object-cover"
            />
          )}

          {/* Spine crease + periodic automatic & hover gloss light sweep */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-20 w-4 bg-gradient-to-r from-[#382725]/25 via-[#382725]/8 to-transparent"
          />
          <motion.div
            aria-hidden="true"
            animate={
              prefersReducedMotion
                ? undefined
                : { x: ['-130%', '220%'] }
            }
            transition={{
              duration: 1.4,
              repeat: Infinity,
              repeatDelay: 3.4,
              ease: 'easeInOut',
            }}
            className="pointer-events-none absolute inset-y-0 left-0 z-20 w-1/2 skew-x-[-20deg] bg-gradient-to-r from-transparent via-white/35 to-transparent"
          />
        </div>
      </motion.div>

      {/* Sculpted Warm Champagne Pedestal + Scattered Rose Petals */}
      <div aria-hidden="true" className="relative -mt-3 flex w-[270px] sm:w-[310px] flex-col items-center">
        <motion.div
          animate={
            prefersReducedMotion
              ? undefined
              : { scaleX: [0.92, 1.06, 0.92], opacity: [0.22, 0.14, 0.22] }
          }
          transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
          className="h-5 w-44 rounded-full bg-[#382725] blur-md -mb-2.5 z-0"
        />
        <div className="relative z-0 h-8 w-full rounded-[100%] border border-[#E9DCCD] bg-gradient-to-b from-[#F5EAE0] via-[#E4CEBA] to-[#CEB099] shadow-[0_14px_28px_-8px_rgba(90,69,66,0.35)]" />
        <RosePetal
          variant="burgundy"
          className="absolute -bottom-1 right-6 h-7 w-7 rotate-45 drop-shadow-sm"
        />
        <RosePetal
          variant="burgundy"
          className="absolute bottom-1 left-6 h-6 w-6 -rotate-30 drop-shadow-sm"
        />
      </div>
    </div>
  );
}
