import { useEffect, useRef, useState } from 'react';
import { BrandCrest } from '../../assets/sigils/BrandCrest';
import { EVENT_CONFIG } from '../../data/event';
import { ensureGsapRegistered, gsap } from '../../lib/animations/gsapConfig';
import { useReducedMotion } from '../../lib/animations/useReducedMotion';

interface CinematicPreloaderProps {
  onComplete: () => void;
}

/**
 * Filmic opening preloader + dual split-curtain wipe inspired by editorial motion portfolios.
 * - Counts cleanly 00 -> 100% with animated gold hairline progress bar
 * - Splits top/bottom obsidian cinema curtains apart (`power4.inOut`) to unveil Chapter I
 * - Immediately bypassed under prefers-reduced-motion and skippable on click
 */
export function CinematicPreloader({ onComplete }: CinematicPreloaderProps) {
  const prefersReduced = useReducedMotion();
  const [done, setDone] = useState(prefersReduced);
  const [percent, setPercent] = useState(0);

  const rootRef = useRef<HTMLDivElement>(null);
  const topCurtainRef = useRef<HTMLDivElement>(null);
  const bottomCurtainRef = useRef<HTMLDivElement>(null);
  const centerStageRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const completedRef = useRef(false);

  const finish = () => {
    if (completedRef.current) return;
    completedRef.current = true;
    setDone(true);
    onComplete();
  };

  useEffect(() => {
    if (prefersReduced) {
      finish();
      return;
    }

    ensureGsapRegistered();
    if (!rootRef.current) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const counter = { value: 0 };

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          document.body.style.overflow = prevOverflow;
          finish();
        },
      });

      // Stage 1: Emblem & telemetry fade in gently
      tl.fromTo(
        centerStageRef.current,
        { opacity: 0, y: 12 },
        { opacity: 1, y: 0, duration: 0.45, ease: 'power3.out' },
        0
      );

      // Stage 2: Smooth 00 -> 100% counter & hairline gold bar fill
      tl.to(
        counter,
        {
          value: 100,
          duration: 1.05,
          ease: 'power2.inOut',
          onUpdate: () => {
            setPercent(Math.round(counter.value));
          },
        },
        0.1
      );

      if (barRef.current) {
        tl.fromTo(
          barRef.current,
          { scaleX: 0 },
          { scaleX: 1, duration: 1.05, ease: 'power2.inOut' },
          0.1
        );
      }

      // Stage 3: Center telemetry lifts cleanly out of frame
      tl.to(
        centerStageRef.current,
        {
          opacity: 0,
          y: -18,
          scale: 0.96,
          duration: 0.4,
          ease: 'power3.in',
        },
        1.22
      );

      // Stage 4: Theatrical dual cinema curtain split (top & bottom wipe)
      tl.to(
        topCurtainRef.current,
        {
          yPercent: -102,
          duration: 0.85,
          ease: 'power4.inOut',
        },
        1.42
      );

      tl.to(
        bottomCurtainRef.current,
        {
          yPercent: 102,
          duration: 0.85,
          ease: 'power4.inOut',
        },
        1.42
      );

      // Fire Hero opening cue just as the curtains part
      tl.call(
        () => {
          document.body.style.overflow = prevOverflow;
          onComplete();
        },
        undefined,
        1.64
      );
    }, rootRef);

    return () => {
      document.body.style.overflow = prevOverflow;
      ctx.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [prefersReduced]);

  if (done) return null;

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      onClick={finish}
      className="fixed inset-0 z-50 pointer-events-auto select-none overflow-hidden"
    >
      {/* Top Cinema Curtain */}
      <div
        ref={topCurtainRef}
        className="absolute inset-x-0 top-0 h-1/2 bg-[#07080B] border-b border-[#C9A45C]/18 will-change-transform"
      />

      {/* Bottom Cinema Curtain */}
      <div
        ref={bottomCurtainRef}
        className="absolute inset-x-0 bottom-0 h-1/2 bg-[#07080B] border-t border-[#C9A45C]/18 will-change-transform"
      />

      {/* Center Minimalist Filmic Telemetry */}
      <div
        ref={centerStageRef}
        className="relative z-10 flex h-full w-full flex-col items-center justify-center px-6 text-center"
      >
        <div className="relative flex h-16 w-16 items-center justify-center rounded-[4px] border border-[#C9A45C]/40 bg-[#0D0F15] shadow-[0_0_40px_rgba(201,164,92,0.2)]">
          <BrandCrest size={38} />
        </div>

        <p className="mt-6 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.34em] text-[#C9A45C]">
          Entering the Realm
        </p>

        <div className="mt-2 font-display text-lg sm:text-xl font-semibold uppercase tracking-[0.22em] text-[#F2ECE1]">
          {EVENT_CONFIG.name}
        </div>

        {/* Hairline Progress Track */}
        <div className="mt-7 h-px w-48 sm:w-64 overflow-hidden bg-[#C9A45C]/18">
          <div
            ref={barRef}
            className="h-full w-full origin-left bg-gradient-to-r from-[#762B32] via-[#C9A45C] to-[#F4DFAA] will-change-transform"
          />
        </div>

        <div className="mt-3 flex w-48 sm:w-64 items-center justify-between font-mono text-[10px] uppercase tracking-[0.22em] text-[#8C959E]">
          <span>{EVENT_CONFIG.datesDisplay}</span>
          <span className="tabular-nums text-[#E3C580]">
            {String(percent).padStart(2, '0')}%
          </span>
        </div>
      </div>
    </div>
  );
}
