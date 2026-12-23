import { useEffect, useRef } from 'react';
import { Award, Check, Crown, Flame, Sparkles } from 'lucide-react';
import { Container } from '../components/ui/Container';
import { OrnamentDivider } from '../components/ui/OrnamentDivider';
import { SectionHeader } from '../components/ui/SectionHeader';
import { EVENT_CONFIG } from '../data/event';
import { SOVEREIGN_PRIZES, SPECIAL_BOUNTIES } from '../data/prizes';
import { ensureGsapRegistered, gsap } from '../lib/animations/gsapConfig';
import { useChapterReveal } from '../lib/animations/scrollEffects';
import { useReducedMotion } from '../lib/animations/useReducedMotion';

export function PrizesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const championCardRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  useChapterReveal(sectionRef, { selector: '[data-prize-reveal]', stagger: 0.09 });

  useEffect(() => {
    ensureGsapRegistered();
    if (prefersReduced || !sectionRef.current || !championCardRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        championCardRef.current,
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: championCardRef.current,
            start: 'top 92%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReduced]);

  return (
    <section
      id="prizes"
      ref={sectionRef}
      aria-labelledby="prizes-heading"
      className="relative z-10 bg-transparent py-[var(--section-py)] overflow-hidden"
    >
      {/* Subtle Linear Obsidian Ambient Wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-64 bg-gradient-to-b from-white/[0.03] via-white/[0.01] to-transparent"
      />

      <Container className="relative">
        <div data-prize-reveal className="flex flex-col items-center">
          <SectionHeader
            headingId="prizes-heading"
            eyebrow="Chapter V · The Rewards"
            title="Spoils Worthy of the Strongest"
            subtitle={`Compete across 24 hours on ${EVENT_CONFIG.datesDisplay} for a total official prize pool of ${EVENT_CONFIG.prizePoolDisplay}. Detailed category-wise reward breakdowns will be revealed by the Organizing Council.`}
            align="center"
          />

          <div className="mt-6 inline-flex items-center gap-2.5 rounded-[2px] border border-white/24 bg-[#121212]/94 px-4 py-2">
            <Flame className="h-3.5 w-3.5 text-[#E5E5E5]" aria-hidden="true" />
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#F5F5F5]">
              Official Prize Pool · {EVENT_CONFIG.prizePoolDisplay}
            </span>
          </div>
        </div>

        {/* 3-Tier Sovereign Podium (Mobile: 1st -> 2nd -> 3rd | Desktop: 2nd | 1st elevated | 3rd) */}
        <div className="mt-12 sm:mt-16 grid grid-cols-1 lg:grid-cols-3 gap-6 items-end">
          {SOVEREIGN_PRIZES.map((tier) => {
            const isChampion = tier.rank === '1st';
            const desktopOrder =
              tier.rank === '1st'
                ? 'lg:order-2'
                : tier.rank === '2nd'
                  ? 'lg:order-1'
                  : 'lg:order-3';

            return (
              <article
                key={tier.id}
                ref={isChampion ? championCardRef : undefined}
                {...(isChampion ? {} : { 'data-prize-reveal': '' })}
                className={`relative rounded-[4px] p-6 sm:p-7 lg:p-8 will-change-transform transition-colors duration-300 ${desktopOrder} ${
                  isChampion
                    ? 'bg-gradient-to-b from-[#1E1E1E]/96 via-[#121212]/96 to-[#080808]/98 backdrop-blur-md border border-white/35 shadow-[0_28px_70px_rgba(0,0,0,0.88),0_0_32px_rgba(255,255,255,0.06)]'
                    : 'stone-panel hover:border-white/30'
                }`}
              >
                {/* Champion Top Platinum Ribbon Line */}
                {isChampion && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-white/40 via-white to-white/40"
                  />
                )}

                <div className="flex items-center justify-between gap-3">
                  <span
                    className={`inline-flex items-center gap-2 rounded-[2px] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.2em] ${
                      isChampion
                        ? 'bg-white/14 text-white border border-white/35'
                        : 'bg-[#141414] text-[#BDBDBD] border border-white/15'
                    }`}
                  >
                    {isChampion ? (
                      <Crown className="h-3.5 w-3.5 text-white" aria-hidden="true" />
                    ) : (
                      <Award className="h-3.5 w-3.5 text-[#D4D4D4]" aria-hidden="true" />
                    )}
                    {tier.rank} Place
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#8A8A8A]">
                    {tier.epithet}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-xl sm:text-2xl font-semibold uppercase tracking-[0.06em] text-[#F5F5F5]">
                  {tier.title}
                </h3>

                <div
                  className={`mt-3 font-display font-bold tabular-nums tracking-[0.03em] ${
                    tier.reward
                      ? isChampion
                        ? 'text-4xl sm:text-[2.75rem] text-cyan-gradient'
                        : 'text-3xl sm:text-4xl text-[#E5E5E5]'
                      : 'text-lg sm:text-xl uppercase tracking-[0.12em] text-[#D4D4D4]'
                  }`}
                >
                  {tier.reward ?? 'Share of ₹3,00,000 · TBA'}
                </div>

                <ul className="mt-6 space-y-3 border-t border-white/12 pt-5">
                  {tier.perks.map((perk) => (
                    <li
                      key={perk}
                      className="flex items-start gap-2.5 text-xs sm:text-sm leading-relaxed text-[#B8B8B8]"
                    >
                      <Check
                        className={`mt-0.5 h-4 w-4 shrink-0 ${
                          isChampion ? 'text-white' : 'text-[#D4D4D4]'
                        }`}
                        aria-hidden="true"
                      />
                      <span>{perk}</span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>

        {/* Special Honors & Track Bounties Bento Row */}
        <div className="mt-8 sm:mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {SPECIAL_BOUNTIES.map((bounty) => (
            <div
              key={bounty.id}
              data-prize-reveal
              className="stone-panel flex flex-col justify-between rounded-[4px] p-5 transition-colors duration-300 hover:border-white/30"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#D4D4D4]">
                    {bounty.houseTag}
                  </span>
                  <Sparkles className="h-3.5 w-3.5 text-[#A3A3A3]" aria-hidden="true" />
                </div>
                <h3 className="mt-3 font-display text-base font-semibold uppercase tracking-[0.05em] text-[#F5F5F5]">
                  {bounty.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#A3A3A3]">
                  {bounty.description}
                </p>
              </div>
              <div className="mt-4 border-t border-white/12 pt-3 font-mono text-xs sm:text-sm font-medium text-[#E5E5E5] tabular-nums">
                {bounty.reward ?? 'Breakdown · TBA'}
              </div>
            </div>
          ))}
        </div>

        <OrnamentDivider className="mt-16 sm:mt-20" />
      </Container>
    </section>
  );
}
