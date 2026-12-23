import { Suspense, lazy, useEffect, useState } from 'react';
import { AtmosphericCanvas } from '../atmosphere/AtmosphericCanvas';
import { useReducedMotion } from '../../lib/animations/useReducedMotion';

const LazyOneThreadScene = lazy(() => import('./OneThreadScene'));

/**
 * Global continuous 3D background stage:
 * - Desktop (>= 768px): lazy-loads the full-page Three.js "One Thread" 3D scroll world
 * - Mobile (< 768px): uses lightweight fixed 2D ember canvas for 60fps mobile battery safety
 * - Reduced Motion: clean obsidian space with zero background loops
 */
export function GlobalThreeStage() {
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

  if (prefersReduced) return null;

  if (!isDesktop) {
    return (
      <div className="pointer-events-none fixed inset-0 z-0">
        <AtmosphericCanvas density="subtle" />
      </div>
    );
  }

  return (
    <Suspense fallback={null}>
      <LazyOneThreadScene />
    </Suspense>
  );
}
