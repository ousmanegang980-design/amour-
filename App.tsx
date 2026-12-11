import React from 'react';
import { motion, useReducedMotion, useScroll, useSpring } from 'motion/react';
import { AudienceAndAuthorSection } from './components/AudienceAndAuthorSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { FourStepsSection } from './components/FourStepsSection';
import { GuideContentsSection } from './components/GuideContentsSection';
import { HeroSection } from './components/HeroSection';
import { IdentificationSection } from './components/IdentificationSection';
import { JournalShowcaseSection } from './components/JournalShowcaseSection';
import { Navbar } from './components/Navbar';
import { PdfPreviewSection } from './components/PdfPreviewSection';
import { PurchaseSection } from './components/PurchaseSection';

export default function App() {
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <div className="min-h-screen bg-[#F8F3EC] text-[#5A4542]">
      {!prefersReducedMotion && (
        <motion.div
          aria-hidden="true"
          style={{ scaleX }}
          className="fixed top-0 left-0 right-0 z-50 h-[3px] origin-left bg-gradient-to-r from-[#7A2945] via-[#B45372] to-[#7A2945]"
        />
      )}
      <Navbar />
      <main>
        <HeroSection />
        <IdentificationSection />
        <FourStepsSection />
        <GuideContentsSection />
        <PdfPreviewSection />
        <JournalShowcaseSection />
        <AudienceAndAuthorSection />
        <PurchaseSection />
        <FaqSection />
      </main>
      <Footer />
    </div>
  );
}
