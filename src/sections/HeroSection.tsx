import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowDown,
  Calendar,
  Clock,
  Flame,
  Maximize2,
  ScrollText,
  X,
} from 'lucide-react';
import officialBannerImg from '../assets/images/banner (8x15).webp';
import { BrandCrest } from '../assets/sigils/BrandCrest';
import { HeroMediaBackdrop } from '../components/atmosphere/HeroMediaBackdrop';
import { SplitRevealText } from '../components/motion/SplitRevealText';
import { Button } from '../components/ui/Button';
import { Container } from '../components/ui/Container';
import { EVENT_CONFIG, HERO_VITALS } from '../data/event';
import {
  GSAP_EASE,
  ensureGsapRegistered,
  gsap,
} from '../lib/animations/gsapConfig';
import {
  modalBackdropVariants,
  modalPanelVariants,
} from '../lib/animations/motionVariants';
import { useReducedMotion } from '../lib/animations/useReducedMotion';

interface HeroSectionProps {
  onOpenRegister: () => void;
  introReady: boolean;
  onVideoRef?: (video: HTMLVideoElement | null) => void;
  onHeroVisibilityChange?: (isVisible: boolean) => void;
}

export function HeroSection({
  onOpenRegister,
  introReady,
  onVideoRef,
  onHeroVisibilityChange,
}: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const mediaLayerRef = useRef<HTMLDivElement>(null);
  const stageContentRef = useRef<HTMLDivElement>(null);
  const leftColRef = useRef<HTMLDivElement>(null);
  const vitalsBarRef = useRef<HTMLDivElement>(null);
  const emblemRef = useRef<HTMLDivElement>(null);
  const bannerFrameRef = useRef<HTMLDivElement>(null);
  const bannerParallaxRef = useRef<HTMLDivElement>(null);
  const goldRuleRef = useRef<HTMLSpanElement>(null);
  const [bannerZoomOpen, setBannerZoomOpen] = useState(false);
  const prefersReduced = useReducedMotion();

  // Choreographed kinetic reveal triggered right as the Preloader cinema curtains split
  useEffect(() => {
    ensureGsapRegistered();
    if (prefersReduced || !introReady || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: GSAP_EASE.ceremonial },
      });

      // Slow filmic zoom settle on castle video & poster backdrop
      if (mediaLayerRef.current) {
        tl.fromTo(
          mediaLayerRef.current,
          { scale: 1.11, opacity: 0.45 },
          { scale: 1.0, opacity: 1, duration: 1.65, ease: 'power3.out' },
          0
        );
      }

      tl.fromTo(
        '[data-hero-atmosphere]',
        { opacity: 0 },
        { opacity: 1, duration: 1.15, ease: 'power2.out' },
        0.08
      );

      // Forged Event Emblem rises smoothly
      if (emblemRef.current) {
        tl.fromTo(
          emblemRef.current,
          { opacity: 0, y: 18, scale: 0.92 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.8,
            clearProps: 'transform,opacity',
          },
          0.14
        );
      }

      // Masked baseline kinetic word roll-up on RECURSION 8.0
      tl.fromTo(
        '[data-hero-word]',
        { yPercent: 118, rotateZ: 1.6, opacity: 0 },
        {
          yPercent: 0,
          rotateZ: 0,
          opacity: 1,
          duration: 0.96,
          stagger: 0.085,
          clearProps: 'transform,opacity',
        },
        0.22
      );

      // Golden ornamental rule draws outward
      if (goldRuleRef.current) {
        tl.fromTo(
          goldRuleRef.current,
          { scaleX: 0 },
          { scaleX: 1, duration: 0.9, clearProps: 'transform' },
          0.42
        );
      }

      // Tagline THE BATTLE OF IDEAS & motto
      tl.fromTo(
        '[data-hero-tagline]',
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.78,
          stagger: 0.1,
          clearProps: 'transform,opacity',
        },
        0.48
      );

      // 5–6 MARCH & 24-HOUR HACKATHON labels
      tl.fromTo(
        '[data-hero-schedule]',
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.72,
          stagger: 0.08,
          clearProps: 'transform,opacity',
        },
        0.64
      );

      // REGISTER NOW CTA & vitals ledger
      tl.fromTo(
        '[data-hero-cta]',
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.74,
          stagger: 0.07,
          clearProps: 'transform,opacity',
        },
        0.78
      );

      // Official Event Banner plinth reveals with vertical curtain wipe + subtle scale settle
      if (bannerFrameRef.current) {
        tl.fromTo(
          bannerFrameRef.current,
          {
            clipPath: 'inset(14% 0% 14% 0%)',
            opacity: 0,
            scale: 0.96,
            y: 22,
          },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            opacity: 1,
            scale: 1,
            y: 0,
            duration: 1.1,
            clearProps: 'transform,clipPath,opacity',
          },
          0.32
        );
      }

      // Pinned & scrubbed cinema transition on desktop; smooth scrubbed recede on mobile/tablet
      const mm = gsap.matchMedia();

      mm.add('(min-width: 1024px)', () => {
        const scrubTl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: '+=55%',
            pin: true,
            scrub: 0.65,
            anticipatePin: 1,
          },
        });

        if (mediaLayerRef.current) {
          scrubTl.fromTo(
            mediaLayerRef.current,
            { clipPath: 'inset(0% 0% 0% 0%)', scale: 1, opacity: 1 },
            {
              clipPath: 'inset(6% 4% 8% 4%)',
              scale: 1.09,
              opacity: 0.18,
              ease: 'none',
            },
            0
          );
        }

        if (leftColRef.current) {
          scrubTl.to(
            leftColRef.current,
            {
              y: -78,
              scale: 0.94,
              opacity: 0.1,
              ease: 'power1.in',
            },
            0
          );
        }

        if (bannerFrameRef.current) {
          scrubTl.to(
            bannerFrameRef.current,
            {
              y: -44,
              scale: 1.04,
              opacity: 0.18,
              ease: 'power1.in',
            },
            0.05
          );
        }

        if (vitalsBarRef.current) {
          scrubTl.to(
            vitalsBarRef.current,
            { y: 28, opacity: 0, ease: 'power1.in' },
            0
          );
        }
      });

      mm.add('(max-width: 1023px)', () => {
        if (mediaLayerRef.current) {
          gsap.to(mediaLayerRef.current, {
            yPercent: 14,
            scale: 1.06,
            opacity: 0.2,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top top',
              end: 'bottom top',
              scrub: 0.55,
            },
          });
        }
        if (stageContentRef.current) {
          gsap.to(stageContentRef.current, {
            y: -36,
            opacity: 0.25,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top top',
              end: 'bottom top',
              scrub: 0.55,
            },
          });
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [introReady, prefersReduced]);

  // Subtle damped desktop pointer parallax on the right Banner plinth
  useEffect(() => {
    if (prefersReduced || typeof window === 'undefined') return;
    if (!window.matchMedia('(pointer: fine)').matches) return;

    const section = sectionRef.current;
    const target = bannerParallaxRef.current;
    if (!section || !target) return;

    let tx = 0;
    let ty = 0;
    let cx = 0;
    let cy = 0;
    let rafId = 0;

    const onMove = (e: PointerEvent) => {
      const rect = section.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      tx = nx * 6;
      ty = ny * 5;
    };

    const onLeave = () => {
      tx = 0;
      ty = 0;
    };

    const tick = () => {
      cx += (tx - cx) * 0.08;
      cy += (ty - cy) * 0.08;
      target.style.transform = `translate3d(${cx.toFixed(2)}px, ${cy.toFixed(2)}px, 0)`;
      rafId = window.requestAnimationFrame(tick);
    };

    section.addEventListener('pointermove', onMove, { passive: true });
    section.addEventListener('pointerleave', onLeave);
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      section.removeEventListener('pointermove', onMove);
      section.removeEventListener('pointerleave', onLeave);
      target.style.transform = '';
    };
  }, [prefersReduced]);

  // Escape handler for full-resolution banner lightbox
  useEffect(() => {
    if (!bannerZoomOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setBannerZoomOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [bannerZoomOpen]);

  return (
    <>
      <section
        id="realm"
        ref={sectionRef}
        aria-labelledby="hero-heading"
        className="relative isolate flex min-h-[100svh] flex-col justify-between overflow-hidden bg-transparent pt-[76px]"
      >
        {/* Castle Video Footage (trailer.mp4) + Filmic Grade + Fog + Rising Embers */}
        <HeroMediaBackdrop
          videoConfig={EVENT_CONFIG.videoBackdrop}
          mediaLayerRef={mediaLayerRef}
          onVideoRef={onVideoRef}
          onVisibilityChange={onHeroVisibilityChange}
        />

        {/* Chapter I Split Editorial Stage (unchanged content & layout) */}
        <Container className="relative z-10 flex flex-1 items-center py-10 sm:py-14 lg:py-16">
          <div
            ref={stageContentRef}
            className="grid w-full grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-center will-change-transform"
          >
            {/* Left Editorial Storytelling Column */}
            <div
              ref={leftColRef}
              className="lg:col-span-7 flex flex-col items-start will-change-transform"
            >
              {/* Forged Event Emblem + Chapter I Seal */}
              <div
                ref={emblemRef}
                className="flex flex-wrap items-center gap-3.5"
              >
                <div className="relative flex h-12 w-12 items-center justify-center rounded-[4px] border border-[#C9A45C]/45 bg-[#0E1016]/90 shadow-[0_0_28px_rgba(201,164,92,0.18)]">
                  <BrandCrest size={32} />
                </div>

                <div className="inline-flex flex-wrap items-center gap-2 rounded-[2px] border border-[#C9A45C]/28 bg-[#12141B]/86 px-3.5 py-2 backdrop-blur-sm">
                  <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-[#C9A45C]">
                    Chapter I · The Realm
                  </span>
                  <span className="text-[#7E6638]" aria-hidden="true">
                    ·
                  </span>
                  <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.16em] text-[#D6C9AC]">
                    {EVENT_CONFIG.organizersDisplay}
                  </span>
                </div>
              </div>

              {/* Monumental Event Title with Masked Baseline Kinetic Roll-Up */}
              <h1
                id="hero-heading"
                className="mt-5 font-display font-bold uppercase tracking-[0.07em] leading-[1.02] text-[clamp(2.55rem,5.7vw,4.95rem)] text-[#F2ECE1] drop-shadow-[0_14px_38px_rgba(0,0,0,0.88)]"
              >
                <SplitRevealText text="Recursion" wordAttr="data-hero-word" />{' '}
                <span className="inline-block overflow-hidden align-bottom pb-[0.06em] -mb-[0.06em]">
                  <span
                    data-hero-word
                    className="inline-block text-gold-gradient will-change-transform"
                  >
                    8.0
                  </span>
                </span>
              </h1>

              {/* Tagline — THE BATTLE OF IDEAS + Animated Gold Hairline */}
              <div
                data-hero-tagline
                className="mt-3 flex items-center gap-4 w-full max-w-lg"
              >
                <span className="font-display text-sm sm:text-base font-semibold uppercase tracking-[0.26em] text-[#E3C580]">
                  {EVENT_CONFIG.battleTagline}
                </span>
                <span
                  ref={goldRuleRef}
                  aria-hidden="true"
                  className="h-px flex-1 origin-left bg-gradient-to-r from-[#C9A45C]/80 via-[#E3C580]/45 to-transparent will-change-transform"
                />
              </div>

              {/* Core Epic Motto */}
              <p
                data-hero-tagline
                className="mt-4 font-editorial italic text-[clamp(1.28rem,2.2vw,1.9rem)] leading-[1.32] text-[#E8DFCE] border-l-2 border-[#C9A45C]/70 pl-5 max-w-2xl"
              >
                &ldquo;{EVENT_CONFIG.tagline}&rdquo;
              </p>

              {/* Confirmed 5–6 MARCH & 24-HOUR HACKATHON Labels */}
              <div
                data-hero-schedule
                className="mt-6 flex flex-wrap items-center gap-3"
              >
                <div className="inline-flex items-center gap-2.5 rounded-[3px] border border-[#C9A45C]/40 bg-[#141720]/90 px-4 py-2 shadow-[inset_0_1px_0_rgba(227,197,128,0.14)]">
                  <Calendar className="h-4 w-4 text-[#C9A45C]" aria-hidden="true" />
                  <span className="font-display text-xs sm:text-sm font-semibold uppercase tracking-[0.16em] text-[#F2ECE1]">
                    {EVENT_CONFIG.datesDisplay}
                  </span>
                </div>

                <div className="inline-flex items-center gap-2.5 rounded-[3px] border border-[#762B32]/85 bg-[#762B32]/30 px-4 py-2 shadow-[inset_0_1px_0_rgba(214,201,172,0.14)]">
                  <Clock className="h-4 w-4 text-[#E3C580]" aria-hidden="true" />
                  <span className="font-display text-xs sm:text-sm font-semibold uppercase tracking-[0.16em] text-[#F2ECE1]">
                    {EVENT_CONFIG.durationDisplay}
                  </span>
                </div>
              </div>

              {/* Concise Editorial Intro */}
              <p
                data-hero-schedule
                className="mt-5 max-w-xl text-sm sm:text-[15px] leading-[1.75] text-[#D6C9AC]"
              >
                {EVENT_CONFIG.description}
              </p>

              {/* Prominent REGISTER NOW CTA + Secondary Action */}
              <div
                data-hero-cta
                className="mt-7 sm:mt-8 flex w-full sm:w-auto flex-col sm:flex-row items-stretch sm:items-center gap-3.5 sm:gap-4"
              >
                <Button
                  variant="primary"
                  size="lg"
                  data-cursor="REGISTER"
                  onClick={onOpenRegister}
                  className="w-full sm:w-auto"
                >
                  <Flame className="h-4 w-4" aria-hidden="true" />
                  Register Now
                </Button>

                <Button
                  variant="secondary"
                  size="lg"
                  href="#about"
                  className="w-full sm:w-auto"
                >
                  <ScrollText className="h-4 w-4 text-[#C9A45C]" aria-hidden="true" />
                  Enter the Proclamation
                </Button>
              </div>
            </div>

            {/* Right Column: Official Event Banner (Uncropped 8:15 Native Aspect Ratio) */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <div
                ref={bannerParallaxRef}
                className="w-full max-w-[320px] sm:max-w-[350px] lg:max-w-[372px] will-change-transform"
              >
                <div ref={bannerFrameRef} className="group relative w-full">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -inset-3 rounded-[4px] bg-gradient-to-b from-[#C9A45C]/14 via-[#762B32]/12 to-transparent blur-xl transition-opacity duration-500 group-hover:opacity-100 opacity-75"
                  />

                  <div className="relative rounded-[4px] border border-[#C9A45C]/40 bg-[#090A0D] p-2 shadow-[0_32px_80px_rgba(0,0,0,0.88),inset_0_1px_0_rgba(227,197,128,0.2)]">
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-px -left-px h-4 w-4 border-t-2 border-l-2 border-[#E3C580]"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-px -right-px h-4 w-4 border-t-2 border-r-2 border-[#E3C580]"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -bottom-px -left-px h-4 w-4 border-b-2 border-l-2 border-[#E3C580]"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -bottom-px -right-px h-4 w-4 border-b-2 border-r-2 border-[#E3C580]"
                    />

                    <div className="relative overflow-hidden rounded-[2px] bg-[#060709] aspect-[742/1334] max-h-[65vh] lg:max-h-[71vh] mx-auto flex items-center justify-center">
                      <img
                        src={officialBannerImg}
                        alt="Official Recursion VIII Game of Codes event banner presented by MCT Rajiv Gandhi Institute of Technology Mumbai, RGIT CodeCell and CESS, featuring a ₹3,00,000 prize pool"
                        fetchPriority="high"
                        decoding="async"
                        className="h-full w-full object-contain"
                      />
                    </div>

                    <button
                      type="button"
                      data-cursor="INSPECT"
                      onClick={() => setBannerZoomOpen(true)}
                      aria-label="Inspect full-resolution official event banner"
                      className="mt-2 flex w-full items-center justify-between rounded-[2px] border border-[#C9A45C]/18 bg-[#12141A]/90 px-3 py-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[#D6C9AC] transition-colors hover:border-[#C9A45C]/50 hover:text-[#E3C580] cursor-pointer"
                    >
                      <span>Official Event Banner</span>
                      <span className="inline-flex items-center gap-1.5 text-[#C9A45C]">
                        <span>Inspect</span>
                        <Maximize2 className="h-3 w-3" aria-hidden="true" />
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Container>

        {/* Bottom Event Vitals Ledger */}
        <div
          ref={vitalsBarRef}
          className="relative z-10 border-t border-[#C9A45C]/18 bg-[#040406]/86 backdrop-blur-md will-change-transform"
        >
          <Container className="py-4 sm:py-5">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
              <dl className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-4 flex-1">
                {HERO_VITALS.map((vital) => (
                  <div
                    key={vital.label}
                    data-hero-cta
                    className="border-l border-[#C9A45C]/25 pl-3.5 sm:pl-4"
                  >
                    <dt className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-[#8C959E]">
                      {vital.label}
                    </dt>
                    <dd className="mt-1 font-display text-sm sm:text-base font-semibold tracking-[0.04em] text-[#F2ECE1]">
                      {vital.value}
                    </dd>
                    <dd className="mt-0.5 text-[11px] sm:text-xs text-[#D6C9AC]">
                      {vital.detail}
                    </dd>
                  </div>
                ))}
              </dl>

              <a
                href="#about"
                aria-label="Continue to Chapter II — The Royal Proclamation"
                className="hidden xl:inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#C9A45C] hover:text-[#E3C580] transition-colors shrink-0"
              >
                <span>Chapter II</span>
                <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </Container>
        </div>
      </section>

      {/* Full-Resolution Banner Lightbox */}
      <AnimatePresence>
        {bannerZoomOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Full-resolution official event banner"
            initial="hidden"
            animate="visible"
            exit="exit"
            variants={modalBackdropVariants}
            onClick={(e) => {
              if (e.target === e.currentTarget) setBannerZoomOpen(false);
            }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#040406]/92 p-4 sm:p-8 backdrop-blur-md"
          >
            <motion.div
              variants={modalPanelVariants}
              className="relative flex max-h-[92vh] max-w-[92vw] flex-col items-center"
            >
              <button
                type="button"
                onClick={() => setBannerZoomOpen(false)}
                aria-label="Close banner preview"
                className="absolute -top-2 -right-2 z-10 inline-flex h-10 w-10 items-center justify-center rounded-[3px] border border-[#E3C580]/60 bg-[#0E0F14] text-[#F2ECE1] shadow-[0_8px_24px_rgba(0,0,0,0.8)] hover:border-[#E3C580] hover:text-[#E3C580] cursor-pointer"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
              <img
                src={officialBannerImg}
                alt="Full-resolution Recursion VIII Game of Codes official event banner"
                className="max-h-[88vh] w-auto rounded-[4px] border border-[#C9A45C]/40 object-contain shadow-[0_32px_90px_rgba(0,0,0,0.9)]"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
