import { useEffect, useRef } from 'react';
import { Calendar, Clock } from 'lucide-react';
import { Container } from '../components/ui/Container';
import { OrnamentDivider } from '../components/ui/OrnamentDivider';
import { SectionHeader } from '../components/ui/SectionHeader';
import { TIMELINE_PHASES } from '../data/timeline';
import {
  ensureGsapRegistered,
  gsap,
} from '../lib/animations/gsapConfig';
import { useReducedMotion } from '../lib/animations/useReducedMotion';

export function TimelineSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackContainerRef = useRef<HTMLDivElement>(null);
  const progressSpineRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    ensureGsapRegistered();
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      // Scrubbed vertical gold spine illuminating as user scrolls through phases
      if (progressSpineRef.current && trackContainerRef.current) {
        gsap.fromTo(
          progressSpineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: trackContainerRef.current,
              start: 'top 72%',
              end: 'bottom 68%',
              scrub: 0.4,
            },
          }
        );
      }

      // Clean one-shot entrance for every phase card (zero horizontal overflow on mobile)
      const cards = sectionRef.current?.querySelectorAll<HTMLElement>('[data-timeline-card]');
      cards?.forEach((card) => {
        gsap.fromTo(
          card,
          {
            y: 26,
            opacity: 0,
          },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: card,
              start: 'top 92%',
              once: true,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReduced]);

  return (
    <section
      id="timeline"
      ref={sectionRef}
      aria-labelledby="timeline-heading"
      className="relative z-10 bg-[#080808]/84 py-[var(--section-py)]"
    >
      <Container>
        <div data-timeline-header>
          <SectionHeader
            headingId="timeline-heading"
            eyebrow="Chapter IV · The Royal Chronicles"
            title="From Summoning to Coronation"
            subtitle="Every stage of Recursion 8.0 across 5–6 March is paced for maximum focus during our 24-hour engineering trial. Exact hourly timings will be published in the participant handbook."
            align="center"
          />
        </div>

        {/* Vertical Timeline Spine + Phase Cards */}
        <div ref={trackContainerRef} className="relative mt-14 sm:mt-16">
          {/* Background Rail (left on mobile, center on lg+) */}
          <div
            aria-hidden="true"
            className="absolute top-0 bottom-0 left-[19px] lg:left-1/2 lg:-translate-x-1/2 w-[2px] bg-white/14"
          />

          {/* Scroll-Scrubbed Animated Silver-Platinum Spine */}
          <div
            ref={progressSpineRef}
            aria-hidden="true"
            className="absolute top-0 bottom-0 left-[19px] lg:left-1/2 lg:-translate-x-1/2 w-[2px] origin-top bg-gradient-to-b from-white via-[#BDBDBD] to-[#525252] shadow-[0_0_16px_rgba(255,255,255,0.25)] will-change-transform"
          />

          <ol className="relative space-y-8 sm:space-y-10 lg:space-y-12">
            {TIMELINE_PHASES.map((phase, index) => {
              const isRightOnDesktop = index % 2 === 1;
              const isHighlight = phase.status === 'highlight';
              const isFinale = phase.status === 'finale';

              return (
                <li
                  key={phase.id}
                  data-timeline-card
                  className="relative grid grid-cols-1 lg:grid-cols-2 lg:gap-12 items-center"
                >
                  {/* Diamond Node on Spine */}
                  <div
                    aria-hidden="true"
                    className={`absolute left-[11px] lg:left-1/2 top-7 lg:top-1/2 lg:-translate-x-1/2 lg:-translate-y-1/2 z-10 flex h-[18px] w-[18px] rotate-45 items-center justify-center border transition-colors ${
                      isHighlight
                        ? 'border-white bg-[#262626] shadow-[0_0_16px_rgba(255,255,255,0.3)]'
                        : isFinale
                          ? 'border-white bg-white shadow-[0_0_18px_rgba(255,255,255,0.45)]'
                          : 'border-white/60 bg-[#050505]'
                    }`}
                  >
                    <span
                      className={`h-1.5 w-1.5 ${
                        isFinale ? 'bg-[#050505]' : 'bg-white'
                      }`}
                    />
                  </div>

                  {/* Card Slot */}
                  <div
                    className={`pl-12 sm:pl-14 lg:pl-0 ${
                      isRightOnDesktop
                        ? 'lg:col-start-2 lg:pl-4'
                        : 'lg:col-start-1 lg:pr-4'
                    }`}
                  >
                    <article
                      className={`stone-panel relative rounded-[4px] p-5 sm:p-6 lg:p-7 transition-all duration-300 hover:border-white/32 ${
                        isHighlight
                          ? 'border-white/35 shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_20px_48px_rgba(0,0,0,0.78)]'
                          : isFinale
                            ? 'border-white/40 shadow-[inset_0_1px_0_rgba(255,255,255,0.16),0_20px_48px_rgba(0,0,0,0.78)]'
                            : ''
                      }`}
                    >
                      {/* Top Meta Bar */}
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/12 pb-3">
                        <div className="inline-flex items-center gap-2.5">
                          <span
                            className={`inline-flex h-6 min-w-6 items-center justify-center rounded-[2px] px-1.5 font-display text-xs font-semibold ${
                              isHighlight || isFinale
                                ? 'bg-white/14 text-white border border-white/35'
                                : 'bg-[#141414] text-[#E5E5E5] border border-white/18'
                            }`}
                          >
                            {phase.numeral}
                          </span>
                          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#D4D4D4]">
                            <Calendar className="h-3 w-3 text-[#A3A3A3]" aria-hidden="true" />
                            {phase.dayLabel}
                          </span>
                        </div>

                        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#8A8A8A]">
                          <Clock className="h-3 w-3" aria-hidden="true" />
                          {phase.timeWindow}
                        </span>
                      </div>

                      <h3 className="mt-4 font-display text-lg sm:text-xl font-semibold uppercase tracking-[0.05em] text-[#F5F5F5]">
                        {phase.title}
                      </h3>
                      <p className="mt-1 font-editorial italic text-base text-[#D4D4D4]">
                        {phase.subtitle}
                      </p>
                      <p className="mt-3 text-xs sm:text-sm leading-[1.7] text-[#A3A3A3]">
                        {phase.description}
                      </p>
                    </article>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>

        <OrnamentDivider className="mt-16 sm:mt-20" />
      </Container>
    </section>
  );
}
