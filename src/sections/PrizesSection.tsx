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
        { y: 64, scale: 0.9, opacity: 0.12, rotateX: 8, transformPerspective: 1200 },
        {
          y: -16,
          scale: 1.02,
          opacity: 1,
          rotateX: 0,
          transformPerspective: 1200,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: championCardRef.current,
            start: 'top 94%',
            end: 'top 50%',
            scrub: 0.6,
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
      {/* Subtle Linear Golden Treasury Ambient Wash (Zero Circular Blobs) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-64 bg-gradient-to-b from-[#C9A45C]/[0.07] via-[#762B32]/[0.03] to-transparent"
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

          <div className="mt-6 inline-flex items-center gap-2.5 rounded-[2px] border border-[#C8A45D]/35 bg-[#0E0F14]/90 px-4 py-2">
            <Flame className="h-3.5 w-3.5 text-[#C43138]" aria-hidden="true" />
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#E3C580]">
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
                    ? 'bg-gradient-to-b from-[#1B1916]/92 via-[#12131A]/94 to-[#0C0D12]/96 backdrop-blur-md border border-[#E3C580]/65 shadow-[0_28px_70px_rgba(0,0,0,0.75),0_0_40px_rgba(200,164,93,0.12)]'
                    : 'stone-panel hover:border-[#C8A45D]/42'
                }`}
              >
                {/* Champion Top Gold Ribbon Line */}
                {isChampion && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#E3C580] to-transparent"
                  />
                )}

                <div className="flex items-center justify-between gap-3">
                  <span
                    className={`inline-flex items-center gap-2 rounded-[2px] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.2em] ${
                      isChampion
                        ? 'bg-[#C8A45D]/20 text-[#E3C580] border border-[#E3C580]/45'
                        : 'bg-[#161820] text-[#BEB6A7] border border-[#C8A45D]/20'
                    }`}
                  >
                    {isChampion ? (
                      <Crown className="h-3.5 w-3.5 text-[#E3C580]" aria-hidden="true" />
                    ) : (
                      <Award className="h-3.5 w-3.5 text-[#C8A45D]" aria-hidden="true" />
                    )}
                    {tier.rank} Place
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#857F75]">
                    {tier.epithet}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-xl sm:text-2xl font-semibold uppercase tracking-[0.06em] text-[#F2ECE1]">
                  {tier.title}
                </h3>

                <div
                  className={`mt-3 font-display font-bold tabular-nums tracking-[0.03em] ${
                    tier.reward
                      ? isChampion
                        ? 'text-4xl sm:text-[2.75rem] text-gold-gradient'
                        : 'text-3xl sm:text-4xl text-[#E3C580]'
                      : 'text-lg sm:text-xl uppercase tracking-[0.12em] text-[#E3C580]'
                  }`}
                >
                  {tier.reward ?? 'Share of ₹3,00,000 · TBA'}
                </div>

                <ul className="mt-6 space-y-3 border-t border-[#C8A45D]/16 pt-5">
                  {tier.perks.map((perk) => (
                    <li
                      key={perk}
                      className="flex items-start gap-2.5 text-xs sm:text-sm leading-relaxed text-[#BEB6A7]"
                    >
                      <Check
                        className={`mt-0.5 h-4 w-4 shrink-0 ${
                          isChampion ? 'text-[#E3C580]' : 'text-[#C8A45D]'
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
              className="stone-panel flex flex-col justify-between rounded-[4px] p-5 transition-colors duration-300 hover:border-[#C8A45D]/42"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#C8A45D]">
                    {bounty.houseTag}
                  </span>
                  <Sparkles className="h-3.5 w-3.5 text-[#7E6638]" aria-hidden="true" />
                </div>
                <h3 className="mt-3 font-display text-base font-semibold uppercase tracking-[0.05em] text-[#F2ECE1]">
                  {bounty.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#BEB6A7]">
                  {bounty.description}
                </p>
              </div>
              <div className="mt-4 border-t border-[#C8A45D]/14 pt-3 font-mono text-xs sm:text-sm font-medium text-[#E3C580] tabular-nums">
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
