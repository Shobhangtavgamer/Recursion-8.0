import { AtmosphericCanvas } from '../atmosphere/AtmosphericCanvas';
import { useReducedMotion } from '../../lib/animations/useReducedMotion';

/**
 * Subtle atmospheric background ember/ash layer (no rotating wireframe/hexagon shapes).
 * Automatically disabled under prefers-reduced-motion.
 */
export function GlobalThreeStage() {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-0">
      <AtmosphericCanvas density="subtle" />
    </div>
  );
}
