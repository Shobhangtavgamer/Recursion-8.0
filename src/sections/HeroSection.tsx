import { useEffect, useRef } from 'react';
import { ArrowDown, Compass, Flame } from 'lucide-react';
import heroCitadelImg from '../assets/images/hero-citadel.jpg';
import { AtmosphericCanvas } from '../components/atmosphere/AtmosphericCanvas';
import { Button } from '../components/ui/Button';
import { Container } from '../components/ui/Container';
import { EVENT_META, HERO_VITALS } from '../data/event';
import {
  GSAP_EASE,
  ensureGsapRegistered,
  gsap,
} from '../lib/animations/gsapConfig';
import { useReducedMotion } from '../lib/animations/useReducedMotion';

interface HeroSectionProps {
  onOpenRegister: () => void;
}

export function HeroSection({ onOpenRegister }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLImageElement>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    ensureGsapRegistered();
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      // Ceremonial entrance timeline
      const tl = gsap.timeline({
        defaults: { ease: GSAP_EASE.sovereign },
      });

      if (bgRef.current) {
        tl.fromTo(
          bgRef.current,
          { scale: 1.07, opacity: 0.72 },
          { scale: 1.0, opacity: 1, duration: 1.45, ease: GSAP_EASE.ceremonial },
          0
        );
      }

      tl.fromTo(
        '[data-hero-reveal]',
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.82,
          stagger: 0.11,
          clearProps: 'transform',
        },
        0.16
      );

      tl.fromTo(
        '[data-hero-vital]',
        { y: 16, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.08,
          clearProps: 'transform',
        },
        0.58
      );

      // Restrained scroll-linked depth parallax on citadel backdrop
      if (bgRef.current) {
        gsap.to(bgRef.current, {
          yPercent: 10,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReduced]);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="hero-heading"
      className="relative isolate flex min-h-[100svh] flex-col justify-between overflow-hidden bg-[#070709] pt-[76px]"
    >
      {/* Background Citadel Layer */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <img
          ref={bgRef}
          src={heroCitadelImg}
          alt=""
          aria-hidden="true"
          fetchPriority="high"
          decoding="async"
          className="h-full w-full object-cover object-[70%_35%] md:object-right will-change-transform"
        />

        {/* Editorial Readability Vignettes */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#070709]/95 via-[#070709]/72 to-[#070709]/22"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#070709] via-[#070709]/35 to-[#070709]/65"
        />

        {/* Subtle Crimson & Antique-Gold Atmospheric Horizon Glow */}
        <div
          aria-hidden="true"
          className="animate-mist-slow absolute -bottom-24 left-1/4 h-[380px] w-[62%] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(143,29,36,0.22)_0%,rgba(200,164,93,0.08)_45%,transparent_75%)] blur-3xl"
        />

        {/* Subtle Embers & Twilight Ash Canvas */}
        <AtmosphericCanvas density="hero" />
      </div>

      {/* Main Hero Editorial Block */}
      <Container className="relative z-10 flex flex-1 flex-col justify-center py-14 sm:py-20 lg:py-24">
        <div className="max-w-[44rem]">
          {/* Live Status Eyebrow */}
          <div
            data-hero-reveal
            className="inline-flex flex-wrap items-center gap-2.5 rounded-[2px] border border-[#C8A45D]/28 bg-[#0E0F14]/82 px-3.5 py-1.5 backdrop-blur-sm"
          >
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="animate-beacon absolute inline-flex h-full w-full rounded-full bg-[#C43138]" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#C43138]" />
            </span>
            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#E3C580]">
              {EVENT_META.edition} · Registrations Open
            </span>
            <span className="hidden sm:inline text-[#7E6638]" aria-hidden="true">
              |
            </span>
            <span className="hidden sm:inline font-mono text-[11px] uppercase tracking-[0.18em] text-[#BEB6A7]">
              {EVENT_META.datesDisplay}
            </span>
          </div>

          {/* Monumental Title */}
          <h1
            id="hero-heading"
            data-hero-reveal
            className="mt-6 font-display font-bold uppercase tracking-[0.07em] leading-[1.03] text-[clamp(2.65rem,6.3vw,5.35rem)] text-[#F2ECE1] drop-shadow-[0_12px_36px_rgba(0,0,0,0.8)]"
          >
            Recursion{' '}
            <span className="text-gold-gradient">8.0</span>
          </h1>

          {/* Signature Motto */}
          <p
            data-hero-reveal
            className="mt-5 font-editorial italic text-[clamp(1.35rem,2.5vw,2.05rem)] leading-[1.32] text-[#E8DFCE] border-l-2 border-[#C8A45D]/70 pl-5"
          >
            &ldquo;{EVENT_META.tagline}&rdquo;
          </p>

          {/* Concise Context Copy */}
          <p
            data-hero-reveal
            className="mt-5 max-w-xl text-sm sm:text-base leading-[1.75] text-[#BEB6A7]"
          >
            {EVENT_META.subtitle}
          </p>

          {/* Primary & Secondary Actions */}
          <div
            data-hero-reveal
            className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 sm:gap-4"
          >
            <Button
              variant="primary"
              size="lg"
              onClick={onOpenRegister}
              className="w-full sm:w-auto"
            >
              <Flame className="h-4 w-4" aria-hidden="true" />
              Register Your House
            </Button>

            <Button
              variant="secondary"
              size="lg"
              href="#tracks"
              className="w-full sm:w-auto"
            >
              <Compass className="h-4 w-4 text-[#C8A45D]" aria-hidden="true" />
              Explore the Realms
            </Button>
          </div>
        </div>
      </Container>

      {/* Bottom Event Vitals Ledger */}
      <div className="relative z-10 border-t border-[#C8A45D]/18 bg-[#070709]/82 backdrop-blur-md">
        <Container className="py-5 sm:py-6">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <dl className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-4 flex-1">
              {HERO_VITALS.map((vital) => (
                <div
                  key={vital.label}
                  data-hero-vital
                  className="border-l border-[#C8A45D]/25 pl-3.5 sm:pl-4"
                >
                  <dt className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-[#857F75]">
                    {vital.label}
                  </dt>
                  <dd className="mt-1 font-display text-sm sm:text-base font-semibold tracking-[0.04em] text-[#F2ECE1]">
                    {vital.value}
                  </dd>
                  <dd className="mt-0.5 text-[11px] sm:text-xs text-[#BEB6A7]">
                    {vital.detail}
                  </dd>
                </div>
              ))}
            </dl>

            <a
              href="#announcement"
              aria-label="Scroll to event announcement"
              className="hidden xl:inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#C8A45D] hover:text-[#E3C580] transition-colors shrink-0"
            >
              <span>Scroll</span>
              <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </Container>
      </div>
    </section>
  );
}
