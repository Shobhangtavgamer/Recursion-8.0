import { useEffect, useRef } from 'react';
import { useReducedMotion } from '../../lib/animations/useReducedMotion';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  phase: number;
  kind: 'ember' | 'crimson' | 'ash';
}

interface AtmosphericCanvasProps {
  density?: 'hero' | 'subtle';
  className?: string;
}

/**
 * Lightweight Canvas 2D renderer for subtle rising embers and cool drifting twilight ash.
 * Automatically pauses when off-screen, tab-hidden, or under prefers-reduced-motion.
 */
export function AtmosphericCanvas({
  density = 'hero',
  className = '',
}: AtmosphericCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let rafId = 0;
    let isVisible = true;
    let width = 0;
    let height = 0;
    let particles: Particle[] = [];

    const createParticle = (w: number, h: number, randomY: boolean): Particle => {
      const roll = Math.random();
      const kind: Particle['kind'] =
        roll < 0.56 ? 'ember' : roll < 0.78 ? 'crimson' : 'ash';

      return {
        x: Math.random() * w,
        y: randomY ? Math.random() * h : kind === 'ash' ? -8 : h + 8,
        vx: (Math.random() - 0.45) * (kind === 'ash' ? 0.35 : 0.28),
        vy: kind === 'ash' ? 0.16 + Math.random() * 0.25 : -(0.22 + Math.random() * 0.48),
        radius: kind === 'ash' ? 0.8 + Math.random() * 1.1 : 1.0 + Math.random() * 1.8,
        alpha: 0.14 + Math.random() * 0.42,
        phase: Math.random() * Math.PI * 2,
        kind,
      };
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const isMobile = width < 768;
      const baseCount = density === 'hero' ? (isMobile ? 26 : 48) : isMobile ? 16 : 28;
      particles = Array.from({ length: baseCount }, () =>
        createParticle(width, height, true)
      );
    };

    resize();

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.02 }
    );
    observer.observe(canvas);

    let time = 0;
    const render = () => {
      rafId = window.requestAnimationFrame(render);
      if (!isVisible || document.hidden) return;

      time += 0.012;
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];
        p.x += p.vx + Math.sin(time + p.phase) * 0.14;
        p.y += p.vy;

        if (p.y < -14 || p.y > height + 14 || p.x < -20 || p.x > width + 20) {
          particles[i] = createParticle(width, height, false);
          continue;
        }

        const flicker = 0.65 + 0.35 * Math.sin(time * 2.2 + p.phase);
        const currentAlpha = p.alpha * flicker;

        if (p.kind === 'ember') {
          ctx.fillStyle = `rgba(245, 245, 245, ${(currentAlpha * 0.75).toFixed(3)})`;
        } else if (p.kind === 'crimson') {
          ctx.fillStyle = `rgba(180, 180, 180, ${(currentAlpha * 0.65).toFixed(3)})`;
        } else {
          ctx.fillStyle = `rgba(128, 128, 128, ${(currentAlpha * 0.5).toFixed(3)})`;
        }

        // Draw crisp rotated diamond ember mote (zero circles)
        const r = p.radius * 1.25;
        ctx.beginPath();
        ctx.moveTo(p.x, p.y - r);
        ctx.lineTo(p.x + r, p.y);
        ctx.lineTo(p.x, p.y + r);
        ctx.lineTo(p.x - r, p.y);
        ctx.closePath();
        ctx.fill();
      }
    };

    rafId = window.requestAnimationFrame(render);
    window.addEventListener('resize', resize, { passive: true });

    return () => {
      window.cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener('resize', resize);
    };
  }, [density, prefersReduced]);

  if (prefersReduced) {
    return null;
  }

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`.trim()}
    />
  );
}
