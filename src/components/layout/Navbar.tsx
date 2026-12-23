import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Compass, Menu, Shield, X } from 'lucide-react';
import codecellLogoImg from '../../assets/images/rgit_codecell_logo.webp';
import { Button } from '../ui/Button';
import { EVENT_CONFIG, NAV_LINKS } from '../../data/event';
import { SOVEREIGN_EASE, drawerVariants } from '../../lib/animations/motionVariants';

interface NavbarProps {
  onOpenRegister: () => void;
  onOpenExplorer: () => void;
}

const ROMAN_NUMERALS = ['I', 'II', 'III', 'IV', 'V', 'VI'] as const;

export function Navbar({ onOpenRegister, onOpenExplorer }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');
  const [mobileOpen, setMobileOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const drawerFirstLinkRef = useRef<HTMLAnchorElement>(null);

  // Track sticky glass state on scroll
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Scroll-spy active section observer
  useEffect(() => {
    const sectionIds = NAV_LINKS.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-28% 0px -56% 0px',
        threshold: [0.1, 0.35, 0.6],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Lock body scroll and manage Escape key for mobile drawer
  useEffect(() => {
    if (!mobileOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      drawerFirstLinkRef.current?.focus();
    }, 60);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileOpen]);

  const handleCloseDrawer = () => {
    setMobileOpen(false);
    menuButtonRef.current?.focus();
  };

  const handleMobileRegister = () => {
    setMobileOpen(false);
    onOpenRegister();
  };

  const handleMobileExplorer = () => {
    setMobileOpen(false);
    onOpenExplorer();
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] backdrop-blur-2xl backdrop-saturate-150 ${
          scrolled
            ? 'border-b border-white/[0.16] bg-[#08080c]/74 shadow-[0_18px_48px_rgba(0,0,0,0.72),inset_0_-1px_0_rgba(255,255,255,0.06)]'
            : 'border-b border-white/[0.1] bg-white/[0.04] shadow-[0_10px_32px_rgba(0,0,0,0.35),inset_0_-1px_0_rgba(255,255,255,0.06)]'
        }`}
      >
        {/* Specular Glass Edge Sheen */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent"
        />

        <div className="mx-auto flex h-[68px] sm:h-[72px] max-w-[1400px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-10">
          {/* Brand Lockup */}
          <a
            href="#top"
            className="group inline-flex items-center gap-2.5 py-1 shrink-0"
            aria-label={`${EVENT_CONFIG.name} — Return to top`}
          >
            <img
              src={codecellLogoImg}
              alt="RGIT CodeCell"
              className="h-9 sm:h-10 w-auto object-contain select-none invert mix-blend-screen transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
            />
            <div className="flex flex-col leading-none">
              <span className="font-display text-sm sm:text-[15px] font-semibold uppercase tracking-[0.14em] text-[#F5F5F5]">
                Recursion{' '}
                <span className="text-[#BDBDBD]">8.0</span>
              </span>
              <span className="mt-1 font-mono text-[9px] sm:text-[10px] uppercase tracking-[0.22em] text-[#9A9A9A]">
                {EVENT_CONFIG.datesDisplay} · {EVENT_CONFIG.durationHours}H
              </span>
            </div>
          </a>

          {/* Desktop Sharp Frosted-Glass Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-1 rounded-[4px] border border-white/[0.08] bg-white/[0.03] p-1 backdrop-blur-md"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  aria-current={isActive ? 'location' : undefined}
                  className={`relative rounded-[3px] px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.15em] transition-colors duration-200 ${
                    isActive
                      ? 'text-white'
                      : 'text-[#B5B5B5] hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-tab"
                      transition={{ duration: 0.32, ease: SOVEREIGN_EASE }}
                      className="absolute inset-0 rounded-[3px] border border-white/20 bg-white/[0.12] shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]"
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </a>
              );
            })}
          </nav>

          {/* Desktop Glass CTAs + Mobile Menu Trigger */}
          <div className="flex items-center gap-2 shrink-0">
            <Button
              variant="secondary"
              size="sm"
              onClick={onOpenExplorer}
              className="hidden xl:inline-flex border-white/[0.16] bg-white/[0.05] backdrop-blur-md hover:bg-white/[0.12]"
            >
              <Compass className="h-3.5 w-3.5 text-[#E5E5E5]" aria-hidden="true" />
              3D Kingdoms
            </Button>

            <Button
              variant="primary"
              size="sm"
              onClick={onOpenRegister}
              className="hidden sm:inline-flex"
            >
              <Shield className="h-3.5 w-3.5" aria-hidden="true" />
              Claim Seat
            </Button>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-[3px] border border-white/20 bg-white/[0.06] text-[#F5F5F5] backdrop-blur-md transition-colors hover:border-white/50 hover:bg-white/[0.12] hover:text-white"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Frosted-Glass Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial="closed"
            animate="open"
            exit="closed"
            variants={drawerVariants}
            className="fixed inset-0 z-50 flex flex-col bg-[#06060a]/84 backdrop-blur-2xl backdrop-saturate-150 lg:hidden"
          >
            {/* Top Drawer Header */}
            <div className="flex h-[72px] items-center justify-between border-b border-white/[0.12] px-5 sm:px-8">
              <div className="flex items-center gap-3">
                <img
                  src={codecellLogoImg}
                  alt="RGIT CodeCell"
                  className="h-8 w-auto object-contain select-none invert mix-blend-screen"
                />
                <span className="font-display text-sm font-semibold uppercase tracking-[0.14em] text-[#F5F5F5]">
                  Recursion <span className="text-[#BDBDBD]">8.0</span>
                </span>
              </div>
              <button
                type="button"
                onClick={handleCloseDrawer}
                aria-label="Close navigation menu"
                className="inline-flex h-10 w-10 items-center justify-center rounded-[3px] border border-white/20 bg-white/[0.06] text-[#F5F5F5] hover:border-white/55 hover:bg-white/[0.12]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* Links */}
            <nav
              aria-label="Mobile sections"
              className="flex flex-1 flex-col justify-center px-6 sm:px-10 gap-2"
            >
              {NAV_LINKS.map((link, index) => (
                <a
                  key={link.id}
                  ref={index === 0 ? drawerFirstLinkRef : undefined}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="group flex items-center justify-between border-b border-white/12 py-4 transition-colors hover:border-white/35"
                >
                  <span className="font-display text-xl uppercase tracking-[0.1em] text-[#F5F5F5] group-hover:text-white">
                    {link.label}
                  </span>
                  <span className="font-mono text-xs tracking-[0.2em] text-[#8A8A8A] group-hover:text-[#D4D4D4]">
                    {ROMAN_NUMERALS[index]}
                  </span>
                </a>
              ))}
            </nav>

            {/* Drawer Footer CTA */}
            <div className="border-t border-white/14 bg-[#0C0C0C]/95 px-6 py-6 sm:px-10 space-y-3">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#8A8A8A]">
                {EVENT_CONFIG.datesDisplay} · {EVENT_CONFIG.durationDisplay}
              </p>
              <Button
                variant="secondary"
                size="lg"
                className="w-full"
                onClick={handleMobileExplorer}
              >
                <Compass className="h-4 w-4 text-[#D4D4D4]" aria-hidden="true" />
                Explore 5 Kingdoms (3D)
              </Button>
              <Button
                variant="primary"
                size="lg"
                className="w-full"
                onClick={handleMobileRegister}
              >
                <Shield className="h-4 w-4" aria-hidden="true" />
                Register Your Guild
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
