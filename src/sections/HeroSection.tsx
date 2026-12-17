import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowDown, Calendar, Clock, Flame, Maximize2, ScrollText, X } from 'lucide-react';
import officialBannerImg from '../assets/images/banner (8x15).webp';
import { HeroMediaBackdrop } from '../components/atmosphere/HeroMediaBackdrop';
import { Button } from '../components/ui/Button';
import { Container } from '../components/ui/Container';
import { InstitutionLogoBadge } from '../components/ui/InstitutionLogoBadge';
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
}

export function HeroSection({ onOpenRegister }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const mediaLayerRef = useRef<HTMLDivElement>(null);
  const curtainRef = useRef<HTMLDivElement>(null);
  const bannerFrameRef = useRef<HTMLDivElement>(null);
  const goldRuleRef = useRef<HTMLSpanElement>(null);
  const [bannerZoomOpen, setBannerZoomOpen] = useState(false);
  const prefersReduced = useReducedMotion();

  // Cinematic 7-stage GSAP opening sequence + restrained scroll parallax
  useEffect(() => {
    ensureGsapRegistered();
    if (prefersReduced || !sectionRef.current) {
      if (curtainRef.current) {
        curtainRef.current.style.opacity = '0';
        curtainRef.current.style.display = 'none';
      }
      return;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: GSAP_EASE.sovereign },
      });

      // 1 & 2. Initial black screen -> slow atmospheric fade-in
      if (curtainRef.current) {
        tl.fromTo(
          curtainRef.current,
          { opacity: 1 },
          {
            opacity: 0,
            duration: 0.9,
            ease: 'power2.out',
            onComplete: () => {
              if (curtainRef.current) curtainRef.current.style.display = 'none';
            },
          },
          0.08
        );
      }

      if (mediaLayerRef.current) {
        tl.fromTo(
          mediaLayerRef.current,
          { scale: 1.07, opacity: 0.35 },
          { scale: 1.0, opacity: 1, duration: 1.5, ease: GSAP_EASE.ceremonial },
          0.1
        );
      }

      // 3. Subtle fog & ember atmosphere rises
      tl.fromTo(
        '[data-hero-atmosphere]',
        { opacity: 0 },
        { opacity: 1, duration: 1.1, ease: 'power2.out' },
        0.35
      );

      // 4. Official Event Banner emerges cleanly in its native portrait ratio
      if (bannerFrameRef.current) {
        tl.fromTo(
          bannerFrameRef.current,
          { opacity: 0, y: 24, scale: 0.97 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 1.0,
            ease: GSAP_EASE.ceremonial,
            clearProps: 'transform',
          },
          0.45
        );
      }

      // 5. Animated golden ornamental rule draws outward
      if (goldRuleRef.current) {
        tl.fromTo(
          goldRuleRef.current,
          { scaleX: 0 },
          { scaleX: 1, duration: 0.8, ease: GSAP_EASE.sovereign },
          0.62
        );
      }

      // 6. Staggered event title & motto typography reveal
      tl.fromTo(
        '[data-hero-title]',
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.78,
          stagger: 0.11,
          clearProps: 'transform',
        },
        0.68
      );

      // 7. 5–6 March & 24-Hour Hackathon vitals appear
      tl.fromTo(
        '[data-hero-schedule]',
        { y: 16, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.08,
          clearProps: 'transform',
        },
        1.02
      );

      // 8. Registration CTA enters with weighted sovereign motion
      tl.fromTo(
        '[data-hero-cta]',
        { y: 16, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.68,
          stagger: 0.09,
          clearProps: 'transform',
        },
        1.22
      );

      // Subtle layered scroll parallax on atmospheric backdrop only
      if (mediaLayerRef.current) {
        gsap.to(mediaLayerRef.current, {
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

  // Escape handler for banner inspection lightbox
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
        ref={sectionRef}
        aria-labelledby="hero-heading"
        className="relative isolate flex min-h-[100svh] flex-col justify-between overflow-hidden bg-[#070709] pt-[76px]"
      >
        {/* Opening Obsidian Black Curtain (Step 1 of Cinematic Sequence) */}
        {!prefersReduced && (
          <div
            ref={curtainRef}
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 z-30 bg-[#070709]"
          />
        )}

        {/* Video-Ready Atmospheric Backdrop + Fog + Embers */}
        <HeroMediaBackdrop
          videoConfig={EVENT_CONFIG.videoBackdrop}
          mediaLayerRef={mediaLayerRef}
        />

        {/* Split Editorial Hero: Typography Left + Uncropped Official Banner Right */}
        <Container className="relative z-10 flex flex-1 items-center py-10 sm:py-14 lg:py-16">
          <div className="grid w-full grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-center">
            {/* Left Editorial Column */}
            <div className="lg:col-span-7 flex flex-col items-start">
              {/* Host Institution Crest & Organizing Chapter Lockup */}
              <div
                data-hero-title
                className="inline-flex items-center gap-3.5 rounded-[4px] border border-[#C8A45D]/32 bg-[#0E0F14]/88 p-2 pr-4 backdrop-blur-sm shadow-[0_12px_32px_rgba(0,0,0,0.5)]"
              >
                <InstitutionLogoBadge logoId="rgit" size="sm" shape="square" />
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
                      <span className="animate-beacon absolute inline-flex h-full w-full rounded-full bg-[#C43138]" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-[#C43138]" />
                    </span>
                    <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-[#E3C580]">
                      {EVENT_CONFIG.organizersDisplay}
                    </span>
                  </div>
                  <p className="mt-1 font-display text-[11px] sm:text-xs font-medium uppercase tracking-[0.07em] text-[#F2ECE1] leading-snug">
                    {EVENT_CONFIG.institutionName}
                  </p>
                </div>
              </div>

              {/* Monumental Title */}
              <h1
                id="hero-heading"
                data-hero-title
                className="mt-5 font-display font-bold uppercase tracking-[0.07em] leading-[1.02] text-[clamp(2.5rem,5.6vw,4.85rem)] text-[#F2ECE1] drop-shadow-[0_12px_36px_rgba(0,0,0,0.85)]"
              >
                Recursion{' '}
                <span className="text-gold-gradient">8.0</span>
              </h1>

              {/* Official Subtitle & Animated Golden Rule */}
              <div
                data-hero-title
                className="mt-2.5 flex items-center gap-4 w-full max-w-md"
              >
                <span className="font-display text-sm sm:text-base uppercase tracking-[0.28em] text-[#C8A45D]">
                  {EVENT_CONFIG.subtitleBadge}
                </span>
                <span
                  ref={goldRuleRef}
                  aria-hidden="true"
                  className="h-px flex-1 origin-left bg-gradient-to-r from-[#C8A45D]/75 via-[#E3C580]/45 to-transparent"
                />
              </div>

              {/* Signature Motto */}
              <p
                data-hero-title
                className="mt-5 font-editorial italic text-[clamp(1.3rem,2.3vw,1.95rem)] leading-[1.32] text-[#E8DFCE] border-l-2 border-[#C8A45D]/70 pl-5 max-w-2xl"
              >
                &ldquo;{EVENT_CONFIG.tagline}&rdquo;
              </p>

              {/* Confirmed Event Dates & 24-Hour Duration Pills */}
              <div
                data-hero-schedule
                className="mt-6 flex flex-wrap items-center gap-3"
              >
                <div className="inline-flex items-center gap-2.5 rounded-[3px] border border-[#C8A45D]/35 bg-[#12141C]/90 px-4 py-2 shadow-[inset_0_1px_0_rgba(227,197,128,0.12)]">
                  <Calendar className="h-4 w-4 text-[#C8A45D]" aria-hidden="true" />
                  <span className="font-display text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] text-[#F2ECE1]">
                    {EVENT_CONFIG.datesDisplay}
                  </span>
                </div>

                <div className="inline-flex items-center gap-2.5 rounded-[3px] border border-[#8F1D24]/60 bg-[#8F1D24]/22 px-4 py-2 shadow-[inset_0_1px_0_rgba(196,49,56,0.2)]">
                  <Clock className="h-4 w-4 text-[#E3C580]" aria-hidden="true" />
                  <span className="font-display text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] text-[#F2ECE1]">
                    {EVENT_CONFIG.durationDisplay}
                  </span>
                </div>
              </div>

              {/* Concise Editorial Intro */}
              <p
                data-hero-schedule
                className="mt-5 max-w-xl text-sm sm:text-[15px] leading-[1.75] text-[#BEB6A7]"
              >
                {EVENT_CONFIG.description}
              </p>

              {/* Primary & Secondary CTAs */}
              <div
                data-hero-cta
                className="mt-7 sm:mt-8 flex w-full sm:w-auto flex-col sm:flex-row items-stretch sm:items-center gap-3.5 sm:gap-4"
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
                  href="#about"
                  className="w-full sm:w-auto"
                >
                  <ScrollText className="h-4 w-4 text-[#C8A45D]" aria-hidden="true" />
                  Read Royal Proclamation
                </Button>
              </div>
            </div>

            {/* Right Column: Official Event Banner (Uncropped 8:15 Native Aspect Ratio) */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <div
                ref={bannerFrameRef}
                className="group relative w-full max-w-[330px] sm:max-w-[360px] lg:max-w-[380px]"
              >
                {/* Ambient Forged Gold & Crimson Rim Halo */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-4 rounded-[8px] bg-[radial-gradient(ellipse_at_center,rgba(200,164,93,0.18)_0%,rgba(143,29,36,0.14)_48%,transparent_75%)] blur-2xl transition-opacity duration-500 group-hover:opacity-100 opacity-80"
                />

                {/* Architectural Obsidian Plinth Frame */}
                <div className="relative rounded-[4px] border border-[#C8A45D]/40 bg-[#08090C] p-2 shadow-[0_32px_80px_rgba(0,0,0,0.86),inset_0_1px_0_rgba(227,197,128,0.2)]">
                  {/* Corner Brackets */}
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

                  <div className="relative overflow-hidden rounded-[2px] bg-[#060709] aspect-[742/1334] max-h-[66vh] lg:max-h-[72vh] mx-auto flex items-center justify-center">
                    <img
                      src={officialBannerImg}
                      alt="Official Recursion VIII Game of Codes event banner presented by MCT Rajiv Gandhi Institute of Technology Mumbai, RGIT CodeCell and CESS, featuring a ₹3,00,000 prize pool"
                      fetchPriority="high"
                      decoding="async"
                      className="h-full w-full object-contain"
                    />
                  </div>

                  {/* Unobtrusive Inspect Full-Resolution Trigger */}
                  <button
                    type="button"
                    onClick={() => setBannerZoomOpen(true)}
                    aria-label="Inspect full-resolution official event banner"
                    className="mt-2 flex w-full items-center justify-between rounded-[2px] border border-[#C8A45D]/18 bg-[#0E0F14]/90 px-3 py-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[#BEB6A7] transition-colors hover:border-[#C8A45D]/50 hover:text-[#E3C580] cursor-pointer"
                  >
                    <span>Official Event Banner</span>
                    <span className="inline-flex items-center gap-1.5 text-[#C8A45D]">
                      <span>Inspect</span>
                      <Maximize2 className="h-3 w-3" aria-hidden="true" />
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </Container>

        {/* Bottom Event Vitals Ledger */}
        <div className="relative z-10 border-t border-[#C8A45D]/18 bg-[#070709]/84 backdrop-blur-md">
          <Container className="py-4 sm:py-5">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
              <dl className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-4 flex-1">
                {HERO_VITALS.map((vital) => (
                  <div
                    key={vital.label}
                    data-hero-cta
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
                className="absolute -top-2 -right-2 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E3C580]/60 bg-[#0E0F14] text-[#F2ECE1] shadow-[0_8px_24px_rgba(0,0,0,0.8)] hover:border-[#E3C580] hover:text-[#E3C580] cursor-pointer"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
              <img
                src={officialBannerImg}
                alt="Full-resolution Recursion VIII Game of Codes official event banner"
                className="max-h-[88vh] w-auto rounded-[4px] border border-[#C8A45D]/40 object-contain shadow-[0_32px_90px_rgba(0,0,0,0.9)]"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
