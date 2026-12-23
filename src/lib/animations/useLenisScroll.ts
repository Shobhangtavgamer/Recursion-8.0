import { useEffect } from 'react';
import Lenis from 'lenis';
import { ensureGsapRegistered, gsap, ScrollTrigger } from './gsapConfig';
import { useReducedMotion } from './useReducedMotion';

/**
 * Integrates Lenis smooth inertial scrolling with GSAP ScrollTrigger.
 * - Automatically disabled under prefers-reduced-motion.
 * - Pauses cleanly while modals/overlays lock body scroll.
 * - Intercepts in-page `#anchor` clicks so Lenis scrolls smoothly without fighting CSS.
 */
export function useLenisScroll(paused = false): void {
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced || typeof window === 'undefined') return;
    // Keep native touch scrolling on mobile/touch devices so embedded maps & forms pan/zoom smoothly
    if (window.matchMedia?.('(pointer: coarse)').matches) return;

    ensureGsapRegistered();

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.4,
    });

    // Prevent native CSS scroll-behavior: smooth from conflicting with Lenis
    const rootEl = document.documentElement;
    const prevScrollBehavior = rootEl.style.scrollBehavior;
    rootEl.style.scrollBehavior = 'auto';

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const handleAnchorClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const anchor = target?.closest<HTMLAnchorElement>('a[href^="#"]');
      if (!anchor) return;

      const hash = anchor.getAttribute('href');
      if (!hash || hash === '#') return;

      const dest =
        hash === '#top'
          ? 0
          : document.getElementById(hash.slice(1));

      if (dest !== null) {
        event.preventDefault();
        lenis.scrollTo(dest, {
          offset: hash === '#top' ? 0 : -76,
          duration: 1.2,
        });
      }
    };

    document.addEventListener('click', handleAnchorClick);

    if (paused) {
      lenis.stop();
    }

    return () => {
      document.removeEventListener('click', handleAnchorClick);
      gsap.ticker.remove(tick);
      lenis.destroy();
      rootEl.style.scrollBehavior = prevScrollBehavior;
    };
  }, [paused, prefersReduced]);
}
