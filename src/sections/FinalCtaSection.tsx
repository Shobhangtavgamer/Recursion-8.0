import { useEffect, useRef } from 'react';
import { Compass, Flame } from 'lucide-react';
import battlementsImg from '../assets/images/cta-battlements.jpg';
import { BrandCrest } from '../assets/sigils/BrandCrest';
import { AtmosphericCanvas } from '../components/atmosphere/AtmosphericCanvas';
import { Button } from '../components/ui/Button';
import { Container } from '../components/ui/Container';
import { EVENT_CONFIG } from '../data/event';
import {
  GSAP_EASE,
  SCROLL_DEFAULTS,
  ensureGsapRegistered,
  gsap,
} from '../lib/animations/gsapConfig';
import { useReducedMotion } from '../lib/animations/useReducedMotion';

interface FinalCtaSectionProps {
  onOpenRegister: () => void;
}

export function FinalCtaSection({ onOpenRegister }: FinalCtaSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    ensureGsapRegistered();
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-cta-reveal]',
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.78,
          stagger: 0.1,
          ease: GSAP_EASE.sovereign,
          clearProps: 'transform',
          scrollTrigger: {
            trigger: sectionRef.current,
            ...SCROLL_DEFAULTS,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReduced]);

  return (
    <section
      id="register"
      ref={sectionRef}
      aria-labelledby="final-cta-heading"
      className="relative isolate overflow-hidden border-t border-[#C8A45D]/22 bg-[#070709] py-24 sm:py-32"
    >
      {/* Dramatic Battlements Backdrop */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <img
          src={battlementsImg}
          alt=""
          aria-hidden="true"
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover object-center opacity-70"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(ellipse_68%_72%_at_50%_48%,rgba(7,7,9,0.52)_0%,rgba(7,7,9,0.92)_76%,#070709_100%)]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#0A0B0F] via-transparent to-[#070709]"
        />
        <AtmosphericCanvas density="subtle" />
      </div>

      <Container size="narrow" className="relative z-10 text-center">
        <div data-cta-reveal className="flex justify-center">
          <BrandCrest size={52} />
        </div>

        <p
          data-cta-reveal
          className="mt-6 font-mono text-[11px] sm:text-xs uppercase tracking-[0.26em] text-[#C8A45D]"
        >
          Final Summons · {EVENT_CONFIG.datesDisplay} · {EVENT_CONFIG.durationDisplay}
        </p>

        <h2
          id="final-cta-heading"
          data-cta-reveal
          className="mt-4 font-display font-bold uppercase tracking-[0.06em] leading-[1.08] text-[clamp(2rem,4.5vw,3.65rem)] text-[#F2ECE1]"
        >
          The Gates Will Not Stay{' '}
          <span className="text-gold-gradient">Open Forever</span>
        </h2>

        <p
          data-cta-reveal
          className="mx-auto mt-5 max-w-2xl font-editorial italic text-xl sm:text-2xl text-[#E8DFCE]"
        >
          &ldquo;{EVENT_CONFIG.tagline}&rdquo;
        </p>

        <p
          data-cta-reveal
          className="mx-auto mt-4 max-w-xl text-sm sm:text-base leading-[1.75] text-[#BEB6A7]"
        >
          Gather your guild, choose your House, and join {EVENT_CONFIG.organizersDisplay} for twenty-four hours of relentless engineering and live competition.
        </p>

        <div
          data-cta-reveal
          className="mt-9 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-4"
        >
          <Button
            variant="primary"
            size="lg"
            onClick={onOpenRegister}
            className="w-full sm:w-auto"
          >
            <Flame className="h-4 w-4" aria-hidden="true" />
            Register Your House Now
          </Button>

          <Button
            variant="secondary"
            size="lg"
            href="#tracks"
            className="w-full sm:w-auto"
          >
            <Compass className="h-4 w-4 text-[#C8A45D]" aria-hidden="true" />
            Review All Five Houses
          </Button>
        </div>
      </Container>
    </section>
  );
}
