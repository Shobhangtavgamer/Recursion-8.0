import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, Shield, X } from 'lucide-react';
import { BrandCrest } from '../../assets/sigils/BrandCrest';
import { Button } from '../ui/Button';
import { Container } from '../ui/Container';
import { EVENT_CONFIG, NAV_LINKS } from '../../data/event';
import { SOVEREIGN_EASE, drawerVariants } from '../../lib/animations/motionVariants';

interface NavbarProps {
  onOpenRegister: () => void;
}

const ROMAN_NUMERALS = ['I', 'II', 'III', 'IV', 'V', 'VI'] as const;

export function Navbar({ onOpenRegister }: NavbarProps) {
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

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          scrolled
            ? 'bg-[#070709]/88 backdrop-blur-md border-b border-[#C8A45D]/18 shadow-[0_14px_40px_rgba(0,0,0,0.65)]'
            : 'bg-gradient-to-b from-[#070709]/82 via-[#070709]/40 to-transparent border-b border-transparent'
        }`}
      >
        <Container className="flex h-[76px] items-center justify-between gap-4">
          {/* Brand Lockup */}
          <a
            href="#top"
            className="group inline-flex items-center gap-3 rounded-[3px] py-1"
            aria-label={`${EVENT_CONFIG.name} — Return to top`}
          >
            <BrandCrest
              size={34}
              className="transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
            />
            <div className="flex flex-col leading-none">
              <span className="font-display text-[15px] sm:text-base font-semibold uppercase tracking-[0.14em] text-[#F2ECE1]">
                Recursion{' '}
                <span className="text-[#C8A45D]">8.0</span>
              </span>
              <span className="mt-1 font-mono text-[10px] uppercase tracking-[0.22em] text-[#857F75]">
                {EVENT_CONFIG.datesDisplay} · {EVENT_CONFIG.durationHours}H
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-1"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  aria-current={isActive ? 'location' : undefined}
                  className={`relative px-3.5 py-2 text-xs font-medium uppercase tracking-[0.16em] transition-colors duration-200 ${
                    isActive
                      ? 'text-[#E3C580]'
                      : 'text-[#BEB6A7] hover:text-[#F2ECE1]'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      transition={{ duration: 0.32, ease: SOVEREIGN_EASE }}
                      className="absolute inset-x-3.5 bottom-0.5 h-[1.5px] bg-gradient-to-r from-transparent via-[#C8A45D] to-transparent"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Desktop CTA + Mobile Menu Trigger */}
          <div className="flex items-center gap-3">
            <div className="hidden sm:block">
              <Button
                variant="primary"
                size="sm"
                onClick={onOpenRegister}
              >
                <Shield className="h-3.5 w-3.5" aria-hidden="true" />
                Claim Seat
              </Button>
            </div>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-[3px] border border-[#C8A45D]/28 bg-[#0E0F14]/85 text-[#F2ECE1] transition-colors hover:border-[#C8A45D]/65 hover:text-[#E3C580]"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </Container>
      </header>

      {/* Mobile Navigation Drawer */}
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
            className="fixed inset-0 z-50 flex flex-col bg-[#070709]/98 backdrop-blur-xl lg:hidden"
          >
            {/* Top Drawer Header */}
            <div className="flex h-[76px] items-center justify-between border-b border-[#C8A45D]/18 px-5 sm:px-8">
              <div className="flex items-center gap-3">
                <BrandCrest size={32} />
                <span className="font-display text-sm font-semibold uppercase tracking-[0.14em] text-[#F2ECE1]">
                  Recursion <span className="text-[#C8A45D]">8.0</span>
                </span>
              </div>
              <button
                type="button"
                onClick={handleCloseDrawer}
                aria-label="Close navigation menu"
                className="inline-flex h-10 w-10 items-center justify-center rounded-[3px] border border-[#C8A45D]/30 bg-[#161820] text-[#F2ECE1] hover:border-[#E3C580]"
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
                  className="group flex items-baseline justify-between border-b border-[#C8A45D]/12 py-4 transition-colors hover:border-[#C8A45D]/45"
                >
                  <span className="font-display text-xl uppercase tracking-[0.1em] text-[#F2ECE1] group-hover:text-[#E3C580]">
                    {link.label}
                  </span>
                  <span className="font-mono text-xs tracking-[0.2em] text-[#857F75] group-hover:text-[#C8A45D]">
                    {ROMAN_NUMERALS[index]}
                  </span>
                </a>
              ))}
            </nav>

            {/* Drawer Footer CTA */}
            <div className="border-t border-[#C8A45D]/16 bg-[#0E0F14]/80 px-6 py-6 sm:px-10">
              <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.2em] text-[#857F75]">
                {EVENT_CONFIG.datesDisplay} · {EVENT_CONFIG.durationDisplay}
              </p>
              <Button
                variant="primary"
                size="lg"
                className="w-full"
                onClick={handleMobileRegister}
              >
                <Shield className="h-4 w-4" aria-hidden="true" />
                Register Your House
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
