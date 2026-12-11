import React, { useEffect, useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { HeartBrandLogo } from './BotanicalIllustrations';

const NAV_LINKS = [
  { href: '#identification', label: 'Repères' },
  { href: '#etapes', label: '4 étapes' },
  { href: '#guide', label: 'Contenu' },
  { href: '#apercu', label: 'Aperçu' },
  { href: '#auteur', label: 'L’auteur' },
  { href: '#faq', label: 'FAQ' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-200 ${
        scrolled
          ? 'bg-[#F8F3EC]/94 backdrop-blur-md border-b border-[#E9DCCD] shadow-[0_6px_24px_-18px_rgba(90,69,66,0.3)]'
          : 'bg-[#F8F3EC]/85 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        <a
          href="#accueil"
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7A2945] rounded-sm group"
        >
          <HeartBrandLogo className="h-9 w-9 shrink-0 transition-transform duration-300 group-hover:scale-105" />
          <div className="leading-none">
            <span className="block font-serif text-base sm:text-lg font-semibold tracking-[0.12em] text-[#7A2945]">
              CŒUR LUCIDE
            </span>
            <span className="mt-0.5 block font-serif text-[10px] sm:text-[11px] italic text-[#5A4542]">
              Comprendre. Se retrouver. Avancer.
            </span>
          </div>
        </a>

        <nav
          aria-label="Navigation principale"
          className="hidden lg:flex items-center gap-6 text-sm font-medium text-[#382725]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 whitespace-nowrap shrink-0 hover:text-[#7A2945] transition-colors duration-150 after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-0 after:bg-[#7A2945] after:transition-all after:duration-200 hover:after:w-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7A2945] rounded-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#acheter"
            className="btn-shine relative overflow-hidden hidden sm:inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#7A2945] to-[#5E1E34] px-5 py-2.5 text-sm font-medium text-[#F8F3EC] shadow-[0_10px_24px_-10px_rgba(122,41,69,0.55)] transition-all duration-200 hover:-translate-y-0.5 hover:scale-[1.02] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7A2945]"
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            <span>Obtenir le guide</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            className="lg:hidden inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#E9DCCD] bg-[#F8F3EC] text-[#382725] transition-colors hover:bg-[#E9DCCD]/50 focus-visible:outline-2 focus-visible:outline-[#7A2945]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden overflow-hidden border-t border-[#E9DCCD] bg-[#F8F3EC]"
          >
            <nav aria-label="Navigation mobile" className="flex flex-col gap-1 px-4 py-4">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-[44px] items-center rounded-xl px-3 text-base font-medium text-[#382725] transition-colors hover:bg-[#E9DCCD]/45 hover:text-[#7A2945]"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#acheter"
                onClick={() => setMobileOpen(false)}
                className="mt-2 flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-[#7A2945] px-5 py-2.5 text-sm font-medium text-[#F8F3EC] transition-colors hover:bg-[#5E1E34]"
              >
                <ShoppingBag className="h-4 w-4" />
                <span>Obtenir le guide</span>
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
