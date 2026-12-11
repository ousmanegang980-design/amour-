import React from 'react';
import { motion, useReducedMotion } from 'motion/react';

export function SilkWaveDivider({
  fill = '#F8F3EC',
  flip = false,
  className = '',
}: {
  fill?: string;
  flip?: boolean;
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none w-full overflow-hidden leading-none select-none ${
        flip ? 'rotate-180' : ''
      } ${className}`}
    >
      <svg
        viewBox="0 0 1440 90"
        preserveAspectRatio="none"
        className="block h-10 sm:h-16 w-full"
      >
        <path
          d="M0,45 C240,95 480,5 720,45 C960,85 1200,15 1440,50 L1440,90 L0,90 Z"
          fill={fill}
        />
        <path
          d="M0,58 C320,12 580,82 900,38 C1140,8 1320,58 1440,42"
          fill="none"
          stroke="#7A2945"
          strokeOpacity="0.18"
          strokeWidth="1.5"
        />
      </svg>
    </div>
  );
}

export function PetalDivider({ className = '' }: { className?: string }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      aria-hidden="true"
      initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.92 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className={`flex items-center justify-center gap-4 select-none ${className}`}
    >
      <motion.span
        initial={prefersReducedMotion ? false : { scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="h-px w-16 sm:w-28 origin-right bg-gradient-to-r from-transparent via-[#7A2945]/30 to-[#7A2945]/50"
      />
      <motion.svg
        width="34"
        height="24"
        viewBox="0 0 34 24"
        fill="none"
        animate={prefersReducedMotion ? undefined : { y: [0, -2.5, 0], scale: [1, 1.06, 1] }}
        transition={{ duration: 4.4, repeat: Infinity, ease: 'easeInOut' }}
        className="text-[#7A2945] shrink-0"
      >
        <path
          d="M17 2C14 6.5 14 13.5 17 20.5C20 13.5 20 6.5 17 2Z"
          fill="#E8C9CD"
          fillOpacity="0.75"
          stroke="currentColor"
          strokeWidth="1.2"
        />
        <path
          d="M17 20.5C12.5 15 7.5 12 2.5 12C6.5 16.5 11.5 19.5 17 20.5Z"
          fill="#E8C9CD"
          fillOpacity="0.35"
          stroke="currentColor"
          strokeWidth="1.1"
          strokeLinecap="round"
        />
        <path
          d="M17 20.5C21.5 15 26.5 12 31.5 12C27.5 16.5 22.5 19.5 17 20.5Z"
          fill="#E8C9CD"
          fillOpacity="0.35"
          stroke="currentColor"
          strokeWidth="1.1"
          strokeLinecap="round"
        />
      </motion.svg>
      <motion.span
        initial={prefersReducedMotion ? false : { scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="h-px w-16 sm:w-28 origin-left bg-gradient-to-l from-transparent via-[#7A2945]/30 to-[#7A2945]/50"
      />
    </motion.div>
  );
}

export function HeartBrandLogo({ className = 'h-9 w-9' }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 48 44" fill="none" className={className}>
      <path
        d="M24 39.5C24 39.5 6 28.5 6 15.5C6 9.8 10.4 5.5 16 5.5C19.6 5.5 22.6 7.4 24 10.2C25.4 7.4 28.4 5.5 32 5.5C37.6 5.5 42 9.8 42 15.5C42 28.5 24 39.5 24 39.5Z"
        stroke="#7A2945"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="#E8C9CD"
        fillOpacity="0.35"
      />
      <path
        d="M16 11C13.2 11 11 13.3 11 16.2"
        stroke="#7A2945"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function HeartFiligree({ className = '' }: { className?: string }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      aria-hidden="true"
      initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.92 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className={`flex items-center justify-center select-none ${className}`}
    >
      <svg width="210" height="28" viewBox="0 0 210 28" fill="none" className="text-[#7A2945]">
        <motion.path
          d="M6 16C28 16 42 6 60 14C74 20 84 18 93 13"
          stroke="currentColor"
          strokeOpacity="0.55"
          strokeWidth="1.25"
          strokeLinecap="round"
          initial={prefersReducedMotion ? false : { pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
        />
        <motion.path
          d="M204 16C182 16 168 6 150 14C136 20 126 18 117 13"
          stroke="currentColor"
          strokeOpacity="0.55"
          strokeWidth="1.25"
          strokeLinecap="round"
          initial={prefersReducedMotion ? false : { pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
        />
        <motion.path
          d="M105 23C105 23 96 17 96 11C96 8 98.3 6 101 6C102.9 6 104.3 7.1 105 8.5C105.7 7.1 107.1 6 109 6C111.7 6 114 8 114 11C114 17 105 23 105 23Z"
          stroke="currentColor"
          strokeWidth="1.5"
          fill="#E8C9CD"
          fillOpacity="0.45"
          animate={prefersReducedMotion ? undefined : { scale: [1, 1.1, 1] }}
          transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
          style={{ originX: '105px', originY: '14px' }}
        />
      </svg>
    </motion.div>
  );
}

export function CurvedStepArrow({ className = '' }: { className?: string }) {
  const prefersReducedMotion = useReducedMotion();
  return (
    <svg aria-hidden="true" width="38" height="22" viewBox="0 0 38 22" fill="none" className={className}>
      <motion.path
        d="M3 15C12 5 24 5 33 13"
        stroke="#7A2945"
        strokeWidth="1.6"
        strokeLinecap="round"
        initial={prefersReducedMotion ? false : { pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      />
      <motion.path
        d="M27 14L34 14L33 7"
        stroke="#7A2945"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        animate={prefersReducedMotion ? undefined : { x: [0, 2, 0] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
      />
    </svg>
  );
}

export function AfricaSilhouetteIcon({ className = 'h-7 w-7' }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 36 40" fill="none" className={className}>
      <path
        d="M14 4L21 4L26 9L25 14L31 19L27 27L22 36L17 34L15 24L9 20L6 14L10 7L14 4Z"
        fill="#7A2945"
        fillOpacity="0.88"
      />
    </svg>
  );
}

export function RosePetal({
  className = '',
  variant = 'burgundy',
}: {
  className?: string;
  variant?: 'burgundy' | 'rose';
}) {
  const startColor = variant === 'burgundy' ? '#8E3251' : '#E8C9CD';
  const endColor = variant === 'burgundy' ? '#5E1E34' : '#D4A1AA';
  const id = `petal-${variant}`;

  return (
    <svg aria-hidden="true" viewBox="0 0 48 48" fill="none" className={className}>
      <path
        d="M25 4C14 11 10 25 18 37C22 43 29 44 33 40C41 31 38 14 25 4Z"
        fill={`url(#${id})`}
        fillOpacity="0.88"
      />
      <path
        d="M24 9C22 20 22 30 25 39"
        stroke="#F8F3EC"
        strokeOpacity="0.3"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <defs>
        <linearGradient id={id} x1="14" y1="6" x2="36" y2="42" gradientUnits="userSpaceOnUse">
          <stop stopColor={startColor} />
          <stop offset="1" stopColor={endColor} />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function StepIllustration({
  stepId,
  isActive = false,
}: {
  stepId: string;
  isActive?: boolean;
}) {
  const prefersReducedMotion = useReducedMotion();

  const drawTransition = prefersReducedMotion
    ? { duration: 0 }
    : { duration: 0.95, ease: [0.16, 1, 0.3, 1] as const };

  switch (stepId) {
    case 'comprendre':
      return (
        <svg aria-hidden="true" viewBox="0 0 140 108" fill="none" className="w-full h-28">
          <defs>
            <radialGradient id="glow-comp" cx="50%" cy="45%" r="50%">
              <stop offset="0%" stopColor="#E8C9CD" stopOpacity="0.75" />
              <stop offset="100%" stopColor="#F8F3EC" stopOpacity="0" />
            </radialGradient>
          </defs>
          <motion.circle
            cx="70"
            cy="52"
            r="46"
            fill="url(#glow-comp)"
            animate={prefersReducedMotion ? undefined : { scale: [1, 1.09, 1], opacity: [0.75, 1, 0.75] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            style={{ originX: '70px', originY: '52px' }}
          />
          <motion.circle
            cx="70"
            cy="52"
            r="34"
            stroke="#7A2945"
            strokeOpacity={isActive ? '0.45' : '0.22'}
            strokeWidth="1.2"
            strokeDasharray="4 4"
            initial={prefersReducedMotion ? false : { pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            animate={prefersReducedMotion ? undefined : { rotate: 360 }}
            viewport={{ once: true }}
            transition={{
              pathLength: drawTransition,
              rotate: { duration: 28, repeat: Infinity, ease: 'linear' },
            }}
            style={{ originX: '70px', originY: '52px' }}
          />
          <motion.path
            d="M50 74V46C50 34.9543 58.9543 26 70 26C81.0457 26 90 34.9543 90 46V74"
            fill="#F8F3EC"
            stroke="#7A2945"
            strokeWidth="1.8"
            initial={prefersReducedMotion ? false : { pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={drawTransition}
          />
          <line x1="70" y1="26" x2="70" y2="74" stroke="#7A2945" strokeOpacity="0.35" strokeWidth="1.3" />
          <line x1="50" y1="50" x2="90" y2="50" stroke="#7A2945" strokeOpacity="0.35" strokeWidth="1.3" />
          <motion.path
            d="M70 10V18M42 20L48 26M98 20L92 26"
            stroke="#7A2945"
            strokeWidth="1.8"
            strokeLinecap="round"
            animate={prefersReducedMotion ? undefined : { opacity: [0.45, 1, 0.45], y: [0, -2, 0] }}
            transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
          />
        </svg>
      );

    case 'distance':
      return (
        <svg aria-hidden="true" viewBox="0 0 140 108" fill="none" className="w-full h-28">
          <defs>
            <radialGradient id="glow-dist" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#E9DCCD" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#F8F3EC" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="70" cy="54" r="46" fill="url(#glow-dist)" />
          <motion.circle
            cx="70"
            cy="54"
            r="30"
            stroke="#7A2945"
            strokeOpacity="0.38"
            strokeWidth="1.4"
            strokeDasharray="4 4"
            initial={prefersReducedMotion ? false : { pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            animate={prefersReducedMotion ? undefined : { rotate: -360 }}
            viewport={{ once: true }}
            transition={{
              pathLength: drawTransition,
              rotate: { duration: 24, repeat: Infinity, ease: 'linear' },
            }}
            style={{ originX: '70px', originY: '54px' }}
          />
          <motion.circle
            cx="70"
            cy="54"
            r="17"
            fill="#F8F3EC"
            stroke="#7A2945"
            strokeWidth="1.8"
            animate={prefersReducedMotion ? undefined : { scale: [1, 1.07, 1] }}
            transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
            style={{ originX: '70px', originY: '54px' }}
          />
          <path d="M24 68C36 60 44 55 53 54" stroke="#7A2945" strokeOpacity="0.45" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M87 54C98 54 106 48 116 40" stroke="#7A2945" strokeOpacity="0.45" strokeWidth="1.5" strokeLinecap="round" />
          <motion.circle
            cx="70"
            cy="54"
            r="4.5"
            fill="#7A2945"
            animate={prefersReducedMotion ? undefined : { scale: [1, 1.25, 1] }}
            transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
            style={{ originX: '70px', originY: '54px' }}
          />
        </svg>
      );

    case 'reconstruire':
      return (
        <svg aria-hidden="true" viewBox="0 0 140 108" fill="none" className="w-full h-28">
          <defs>
            <radialGradient id="glow-rec" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#E8C9CD" stopOpacity="0.75" />
              <stop offset="100%" stopColor="#F8F3EC" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="70" cy="54" r="46" fill="url(#glow-rec)" />
          <motion.g
            animate={prefersReducedMotion ? undefined : { rotate: [-2.5, 2.5, -2.5] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            style={{ originX: '70px', originY: '84px' }}
          >
            <motion.path
              d="M70 84V30"
              stroke="#7A2945"
              strokeWidth="1.8"
              strokeLinecap="round"
              initial={prefersReducedMotion ? false : { pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={drawTransition}
            />
            <motion.path
              d="M70 66C55 65 45 55 46 42C57 43 67 52 70 66Z"
              fill="#F8F3EC"
              stroke="#7A2945"
              strokeWidth="1.6"
              strokeLinejoin="round"
              initial={prefersReducedMotion ? false : { pathLength: 0, opacity: 0 }}
              whileInView={{ pathLength: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ ...drawTransition, delay: 0.15 }}
            />
            <motion.path
              d="M70 52C85 51 95 41 94 28C83 29 73 38 70 52Z"
              fill="#E8C9CD"
              fillOpacity="0.8"
              stroke="#7A2945"
              strokeWidth="1.6"
              strokeLinejoin="round"
              initial={prefersReducedMotion ? false : { pathLength: 0, opacity: 0 }}
              whileInView={{ pathLength: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ ...drawTransition, delay: 0.25 }}
            />
            <motion.path
              d="M70 30C66 22 66 17 70 13C74 17 74 22 70 30Z"
              fill="#7A2945"
              animate={prefersReducedMotion ? undefined : { scale: [1, 1.12, 1] }}
              transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
              style={{ originX: '70px', originY: '26px' }}
            />
          </motion.g>
        </svg>
      );

    case 'proteger':
    default:
      return (
        <svg aria-hidden="true" viewBox="0 0 140 108" fill="none" className="w-full h-28">
          <defs>
            <radialGradient id="glow-prot" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#E9DCCD" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#F8F3EC" stopOpacity="0" />
            </radialGradient>
          </defs>
          <motion.circle
            cx="70"
            cy="54"
            r="46"
            fill="url(#glow-prot)"
            animate={prefersReducedMotion ? undefined : { scale: [1, 1.08, 1] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
            style={{ originX: '70px', originY: '54px' }}
          />
          <motion.path
            d="M70 20C87 28 97 38 97 54C97 70 84 82 70 88C56 82 43 70 43 54C43 38 53 28 70 20Z"
            fill="#F8F3EC"
            stroke="#7A2945"
            strokeWidth="1.8"
            strokeLinejoin="round"
            initial={prefersReducedMotion ? false : { pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={drawTransition}
          />
          <motion.path
            d="M70 33C62 42 62 56 70 70C78 56 78 42 70 33Z"
            fill="#E8C9CD"
            fillOpacity="0.8"
            stroke="#7A2945"
            strokeWidth="1.4"
            animate={prefersReducedMotion ? undefined : { scale: [1, 1.08, 1], opacity: [0.8, 1, 0.8] }}
            transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
            style={{ originX: '70px', originY: '52px' }}
          />
        </svg>
      );
  }
}
