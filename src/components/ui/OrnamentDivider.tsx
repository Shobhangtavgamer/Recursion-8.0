import { useEffect, useRef } from 'react';
import { ensureGsapRegistered, gsap } from '../../lib/animations/gsapConfig';
import { useReducedMotion } from '../../lib/animations/useReducedMotion';

interface OrnamentDividerProps {
  className?: string;
  accent?: 'gold' | 'crimson';
}

/**
 * Architectural etched hairline divider with central forged diamond ornament.
 * Continuously scrubs hairlines outward from the diamond on scroll.
 */
export function OrnamentDivider({
  className = '',
  accent = 'gold',
}: OrnamentDividerProps) {
  const dividerRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const coreColor = accent === 'crimson' ? '#762B32' : '#C9A45C';

  useEffect(() => {
    ensureGsapRegistered();
    if (prefersReduced || !dividerRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: dividerRef.current,
          start: 'top 94%',
          end: 'top 64%',
          scrub: 0.45,
        },
      });

      tl.fromTo(
        '[data-divider-diamond]',
        { scale: 0.45, opacity: 0.15, rotate: -45 },
        { scale: 1, opacity: 1, rotate: 0, duration: 0.5, ease: 'power2.out' },
        0
      );

      tl.fromTo(
        '[data-divider-line]',
        { scaleX: 0 },
        { scaleX: 1, duration: 0.8, ease: 'none' },
        0.08
      );
    }, dividerRef);

    return () => ctx.revert();
  }, [prefersReduced]);

  return (
    <div
      ref={dividerRef}
      aria-hidden="true"
      className={`flex items-center justify-center gap-4 w-full ${className}`.trim()}
    >
      <span
        data-divider-line
        className="h-px flex-1 origin-right bg-gradient-to-r from-transparent via-[#C9A45C]/30 to-[#C9A45C]/55 will-change-transform"
      />
      <svg
        data-divider-diamond
        width="36"
        height="14"
        viewBox="0 0 36 14"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0 will-change-transform"
      >
        <path
          d="M1 7H10M26 7H35"
          stroke="#C9A45C"
          strokeOpacity="0.48"
          strokeWidth="1"
        />
        <path
          d="M18 1.5L23.5 7L18 12.5L12.5 7L18 1.5Z"
          stroke="#C9A45C"
          strokeOpacity="0.72"
          strokeWidth="1"
          fill="#040406"
        />
        <path d="M18 4.2L20.8 7L18 9.8L15.2 7L18 4.2Z" fill={coreColor} />
      </svg>
      <span
        data-divider-line
        className="h-px flex-1 origin-left bg-gradient-to-l from-transparent via-[#C9A45C]/30 to-[#C9A45C]/55 will-change-transform"
      />
    </div>
  );
}
