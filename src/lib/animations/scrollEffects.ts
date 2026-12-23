import { useEffect, type RefObject } from 'react';
import { ensureGsapRegistered, gsap } from './gsapConfig';
import { useReducedMotion } from './useReducedMotion';

interface ChapterRevealOptions {
  /** CSS selector scoped to the section container */
  selector: string;
  /** Vertical travel in pixels during scrubbed entrance (default 56) */
  y?: number;
  /** Stagger offset across matched items inside scrubbed timeline (default 0.1) */
  stagger?: number;
  /** Optional hairline rule selector to scrub with scaleX(0 -> 1) */
  ruleSelector?: string;
}

/**
 * Reliable, crisp one-shot GSAP ScrollTrigger reveal for section content.
 * - Elements reveal smoothly when entering the viewport and stay 100% visible
 *   (never left stuck at low opacity or 3D-tilted on mobile or near the footer).
 * - Clears inline transform/opacity after completion to avoid stacking-context issues.
 * - Completely bypassed under `prefers-reduced-motion`.
 */
export function useChapterReveal(
  sectionRef: RefObject<HTMLElement | null>,
  {
    selector,
    y = 24,
    stagger = 0.08,
    ruleSelector,
  }: ChapterRevealOptions
): void {
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    ensureGsapRegistered();
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      const targets = Array.from(
        sectionRef.current?.querySelectorAll<HTMLElement>(selector) ?? []
      );

      targets.forEach((el, index) => {
        gsap.fromTo(
          el,
          {
            y,
            opacity: 0,
          },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            delay: Math.min(index * stagger * 0.35, 0.18),
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: el,
              start: 'top 94%',
              once: true,
            },
          }
        );
      });

      if (ruleSelector) {
        const rules = Array.from(
          sectionRef.current?.querySelectorAll<HTMLElement>(ruleSelector) ?? []
        );
        rules.forEach((rule) => {
          gsap.fromTo(
            rule,
            { scaleX: 0 },
            {
              scaleX: 1,
              duration: 0.75,
              ease: 'power2.out',
              clearProps: 'transform',
              scrollTrigger: {
                trigger: rule,
                start: 'top 94%',
                once: true,
              },
            }
          );
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReduced, ruleSelector, sectionRef, selector, stagger, y]);
}

/**
 * Scroll-scrubbed inertial parallax utility for atmospheric background & showcase layers.
 */
export function useScrubParallax(
  triggerRef: RefObject<HTMLElement | null>,
  targetRef: RefObject<HTMLElement | null>,
  yPercent = 14,
  scaleEnd = 1.08
): void {
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    ensureGsapRegistered();
    if (prefersReduced || !triggerRef.current || !targetRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        targetRef.current,
        { yPercent: -yPercent * 0.45, scale: 1.0 },
        {
          yPercent,
          scale: scaleEnd,
          ease: 'none',
          scrollTrigger: {
            trigger: triggerRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.6,
          },
        }
      );
    }, triggerRef);

    return () => ctx.revert();
  }, [prefersReduced, scaleEnd, targetRef, triggerRef, yPercent]);
}
