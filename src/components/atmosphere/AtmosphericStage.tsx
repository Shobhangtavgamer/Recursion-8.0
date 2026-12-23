import { Suspense, lazy, useEffect, useState } from 'react';
import { AtmosphericCanvas } from './AtmosphericCanvas';
import { useReducedMotion } from '../../lib/animations/useReducedMotion';

const LazyThreeAtmosphere = lazy(() => import('./ThreeAtmosphere'));

/**
 * Responsive 3D/2D atmospheric coordinator:
 * - Desktop (>= 768px) with fine motion: lazy-loads Three.js 3D embers & fog depth
 * - Mobile (< 768px): uses lightweight Canvas 2D embers to preserve battery & FPS
 * - Reduced motion: renders static atmospheric gradients with zero particle loops
 */
export function AtmosphericStage() {
  const prefersReduced = useReducedMotion();
  const [isDesktop, setIsDesktop] = useState<boolean>(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return true;
    return window.matchMedia('(min-width: 768px)').matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(min-width: 768px)');
    const update = (e: MediaQueryListEvent) => setIsDesktop(e.matches);
    setIsDesktop(mq.matches);
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  if (prefersReduced) {
    return null;
  }

  if (!isDesktop) {
    return <AtmosphericCanvas density="subtle" />;
  }

  return (
    <Suspense fallback={<AtmosphericCanvas density="hero" />}>
      <LazyThreeAtmosphere />
    </Suspense>
  );
}
