import { useEffect, useRef } from 'react';
import { SplitRevealText } from '../motion/SplitRevealText';
import { ensureGsapRegistered, gsap } from '../../lib/animations/gsapConfig';
import { useReducedMotion } from '../../lib/animations/useReducedMotion';

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  headingId: string;
  className?: string;
}

/**
 * Continuously scroll-scrubbed kinetic chapter heading:
 * - Words roll up out of baseline masks in direct sync with scrollbar (`scrub: 0.5`)
 * - Eyebrow hairline draws continuously as section approaches center viewport
 */
export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  headingId,
  className = '',
}: SectionHeaderProps) {
  const headerRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    ensureGsapRegistered();
    if (prefersReduced || !headerRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: headerRef.current,
          start: 'top 93%',
          end: 'top 52%',
          scrub: 0.5,
        },
      });

      tl.fromTo(
        '[data-header-rule]',
        { scaleX: 0 },
        { scaleX: 1, duration: 0.4, ease: 'none' },
        0
      );

      tl.fromTo(
        '[data-header-eyebrow]',
        { opacity: 0, y: 14, letterSpacing: '0.34em' },
        { opacity: 1, y: 0, letterSpacing: '0.24em', duration: 0.45, ease: 'power2.out' },
        0.04
      );

      tl.fromTo(
        '[data-header-word]',
        { yPercent: 115, rotateZ: 2, opacity: 0 },
        {
          yPercent: 0,
          rotateZ: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.05,
          ease: 'power3.out',
        },
        0.1
      );

      tl.fromTo(
        '[data-header-subtitle]',
        { opacity: 0, y: 24 },
        { opacity: 1, y: 0, duration: 0.55, ease: 'power2.out' },
        0.28
      );
    }, headerRef);

    return () => ctx.revert();
  }, [prefersReduced]);

  const alignment =
    align === 'center' ? 'text-center items-center mx-auto' : 'text-left items-start';

  return (
    <div
      ref={headerRef}
      className={`flex flex-col max-w-3xl ${alignment} ${className}`.trim()}
    >
      <div className="inline-flex items-center gap-3 mb-4">
        <span
          data-header-rule
          className="h-px w-6 origin-right bg-[#C9A45C]/75 will-change-transform"
          aria-hidden="true"
        />
        <span
          data-header-eyebrow
          className="font-mono text-[11px] sm:text-xs uppercase tracking-[0.24em] text-[#C9A45C] will-change-transform"
        >
          {eyebrow}
        </span>
        {align === 'center' && (
          <span
            data-header-rule
            className="h-px w-6 origin-left bg-[#C9A45C]/75 will-change-transform"
            aria-hidden="true"
          />
        )}
      </div>

      <h2
        id={headingId}
        className="font-display font-semibold uppercase tracking-[0.06em] text-[#F5F2EB] leading-[1.12] text-[clamp(1.75rem,3.4vw,3rem)]"
      >
        <SplitRevealText text={title} wordAttr="data-header-word" />
      </h2>

      {subtitle && (
        <p
          data-header-subtitle
          className="mt-4 text-base sm:text-[17px] leading-[1.7] text-[#D6C9AC] max-w-2xl will-change-transform"
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
