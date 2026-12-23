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
 * Continuous, bi-directional GSAP ScrollTrigger `scrub` engine for foreground UI:
 * - Every matched element/card physically scrubs into 3D focus (`y`, `scale`, `rotateX`, `opacity`)
 *   as the user scrolls through the section, and reverses smoothly when scrolling back up.
 * - Also adds a subtle exit depth recede as the section leaves the upper viewport.
 * - Completely bypassed under `prefers-reduced-motion` so content stays static & readable.
 */
export function useChapterReveal(
  sectionRef: RefObject<HTMLElement | null>,
  {
    selector,
    y = 56,
    stagger = 0.1,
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

      // Scrubbed per-element 3D spatial entrance tied directly to scrollbar
      targets.forEach((el, index) => {
        const offsetBoost = Math.min(index * 4, 20);
        gsap.fromTo(
          el,
          {
            y: y + offsetBoost,
            opacity: 0.08,
            scale: 0.93,
            rotateX: 8,
            transformPerspective: 1200,
            transformOrigin: '50% 100%',
          },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            rotateX: 0,
            transformPerspective: 1200,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 95%',
              end: 'top 60%',
              scrub: 0.55 + Math.min(index * stagger * 0.15, 0.25),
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
              ease: 'none',
              scrollTrigger: {
                trigger: rule,
                start: 'top 92%',
                end: 'top 62%',
                scrub: 0.5,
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
