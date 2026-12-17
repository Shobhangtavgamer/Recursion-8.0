import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Award, CheckCircle2, ChevronRight, Shield } from 'lucide-react';
import { HouseSigil } from '../assets/sigils/HouseSigils';
import { Button } from '../components/ui/Button';
import { Container } from '../components/ui/Container';
import { OrnamentDivider } from '../components/ui/OrnamentDivider';
import { SectionHeader } from '../components/ui/SectionHeader';
import { HOUSE_TRACKS } from '../data/tracks';
import {
  GSAP_EASE,
  SCROLL_DEFAULTS,
  ensureGsapRegistered,
  gsap,
} from '../lib/animations/gsapConfig';
import { SOVEREIGN_EASE } from '../lib/animations/motionVariants';
import { useReducedMotion } from '../lib/animations/useReducedMotion';
import type { HouseSigilId } from '../types/hackathon';

interface TracksSectionProps {
  onSelectHouseRegister: (houseId: HouseSigilId) => void;
}

export function TracksSection({ onSelectHouseRegister }: TracksSectionProps) {
  const [selectedId, setSelectedId] = useState<HouseSigilId>('aethelgard');
  const sectionRef = useRef<HTMLElement>(null);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const prefersReduced = useReducedMotion();

  const activeHouse =
    HOUSE_TRACKS.find((track) => track.id === selectedId) ?? HOUSE_TRACKS[0];

  useEffect(() => {
    ensureGsapRegistered();
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-tracks-reveal]',
        { y: 22, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.72,
          stagger: 0.08,
          ease: GSAP_EASE.sovereign,
          clearProps: 'transform',
          scrollTrigger: {
            trigger: sectionRef.current,
            ...SCROLL_DEFAULTS,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReduced]);

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex: number | null = null;
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      nextIndex = (index + 1) % HOUSE_TRACKS.length;
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      nextIndex = (index - 1 + HOUSE_TRACKS.length) % HOUSE_TRACKS.length;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = HOUSE_TRACKS.length - 1;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      const target = HOUSE_TRACKS[nextIndex];
      setSelectedId(target.id);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <section
      id="tracks"
      ref={sectionRef}
      aria-labelledby="tracks-heading"
      className="relative bg-[#070709] py-[var(--section-py)]"
    >
      {/* Subtle Top Radial Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[420px] bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,rgba(200,164,93,0.08)_0%,transparent_72%)]"
      />

      <Container className="relative">
        <div data-tracks-reveal>
          <SectionHeader
            headingId="tracks-heading"
            eyebrow="II · The Five Realms"
            title="Choose Your House. Claim Its Banner."
            subtitle="Every guild pledges allegiance to one of five original technology Houses. Inspect each realm's dossier below to review its engineering frontiers and dedicated bounty."
          />
        </div>

        {/* Interactive 5-House Crest Selector Grid */}
        <div
          role="tablist"
          aria-label="Hackathon track houses"
          className="mt-10 sm:mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5 sm:gap-4"
        >
          {HOUSE_TRACKS.map((house, index) => {
            const isSelected = house.id === activeHouse.id;
            return (
              <button
                key={house.id}
                ref={(el) => {
                  tabRefs.current[index] = el;
                }}
                type="button"
                role="tab"
                id={`house-tab-${house.id}`}
                aria-selected={isSelected}
                aria-controls={`house-panel-${house.id}`}
                tabIndex={isSelected ? 0 : -1}
                onClick={() => setSelectedId(house.id)}
                onKeyDown={(event) => handleKeyDown(event, index)}
                data-tracks-reveal
                className={`group relative flex flex-col items-start text-left rounded-[4px] p-5 transition-all duration-300 cursor-pointer ${
                  isSelected
                    ? 'bg-gradient-to-b from-[#1A1C26] to-[#11131A] shadow-[0_18px_40px_rgba(0,0,0,0.6)]'
                    : 'bg-[#0E0F14]/90 border border-[#C8A45D]/16 hover:border-[#C8A45D]/42 hover:bg-[#14161F]'
                }`}
              >
                {/* Animated Shared Border Frame on Selected Card */}
                {isSelected && (
                  <motion.span
                    layoutId="active-house-frame"
                    transition={{ duration: 0.36, ease: SOVEREIGN_EASE }}
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 rounded-[4px] border border-[#E3C580]/80 shadow-[inset_0_1px_0_rgba(227,197,128,0.28),0_0_24px_rgba(200,164,93,0.14)]"
                  />
                )}

                <div className="relative z-10 flex w-full items-center justify-between gap-2">
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#857F75] group-hover:text-[#C8A45D]">
                    {house.code}
                  </span>
                  <span
                    className={`h-1.5 w-1.5 rounded-full transition-colors ${
                      isSelected ? 'bg-[#E3C580]' : 'bg-[#7E6638]/40'
                    }`}
                    aria-hidden="true"
                  />
                </div>

                {/* Crest Medallion */}
                <div
                  className={`relative z-10 mt-4 flex h-12 w-12 items-center justify-center rounded-[3px] border transition-all duration-300 ${
                    isSelected
                      ? 'border-[#E3C580]/60 bg-[#070709] text-[#E3C580] shadow-[0_0_18px_rgba(200,164,93,0.2)]'
                      : 'border-[#C8A45D]/20 bg-[#090A0E] text-[#C8A45D]/75 group-hover:border-[#C8A45D]/45 group-hover:text-[#E3C580]'
                  }`}
                >
                  <HouseSigil id={house.id} size={30} />
                </div>

                <h3 className="relative z-10 mt-4 font-display text-[15px] font-semibold uppercase tracking-[0.06em] text-[#F2ECE1]">
                  {house.houseName}
                </h3>
                <p className="relative z-10 mt-1 text-xs font-medium text-[#C8A45D]">
                  {house.realmTitle}
                </p>

                <div className="relative z-10 mt-4 flex w-full items-center justify-between border-t border-[#C8A45D]/12 pt-3">
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#BEB6A7]">
                    {house.bounty ?? 'Track Honors · TBA'}
                  </span>
                  <ChevronRight
                    className={`h-3.5 w-3.5 transition-transform duration-300 ${
                      isSelected
                        ? 'translate-x-0.5 text-[#E3C580]'
                        : 'text-[#857F75] group-hover:translate-x-0.5 group-hover:text-[#C8A45D]'
                    }`}
                    aria-hidden="true"
                  />
                </div>
              </button>
            );
          })}
        </div>

        {/* Active House Dossier Panel */}
        <div className="mt-6 sm:mt-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeHouse.id}
              id={`house-panel-${activeHouse.id}`}
              role="tabpanel"
              aria-labelledby={`house-tab-${activeHouse.id}`}
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
              transition={{ duration: 0.34, ease: SOVEREIGN_EASE }}
              className="stone-panel relative overflow-hidden rounded-[4px] p-6 sm:p-8 lg:p-10"
            >
              {/* Subtle Watermark Sigil */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-10 -bottom-10 opacity-[0.045] text-[#E3C580]"
              >
                <HouseSigil id={activeHouse.id} size={280} />
              </div>

              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
                {/* Left Lore & Identity */}
                <div className="lg:col-span-5 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-3.5">
                      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-[3px] border border-[#C8A45D]/45 bg-[#070709] text-[#E3C580]">
                        <HouseSigil id={activeHouse.id} size={36} />
                      </div>
                      <div>
                        <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#C8A45D]">
                          {activeHouse.code} · {activeHouse.emblemName}
                        </p>
                        <h3 className="mt-0.5 font-display text-2xl sm:text-3xl font-semibold uppercase tracking-[0.05em] text-[#F2ECE1]">
                          {activeHouse.houseName}
                        </h3>
                      </div>
                    </div>

                    <p className="mt-5 font-editorial italic text-xl sm:text-2xl text-[#E3C580]">
                      &ldquo;{activeHouse.motto}&rdquo;
                    </p>

                    <p className="mt-4 text-sm sm:text-[15px] leading-[1.75] text-[#BEB6A7]">
                      {activeHouse.lore}
                    </p>
                  </div>

                  {/* Bounty & Pledge Action */}
                  <div className="mt-7 flex flex-col sm:flex-row sm:items-center gap-4 border-t border-[#C8A45D]/18 pt-6">
                    <div className="flex items-center gap-2.5">
                      <Award className="h-4 w-4 text-[#C8A45D]" aria-hidden="true" />
                      <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#F2ECE1]">
                        {activeHouse.bounty ?? 'Track Bounty · To Be Announced'}
                      </span>
                    </div>
                    <Button
                      variant="primary"
                      size="sm"
                      onClick={() => onSelectHouseRegister(activeHouse.id)}
                      className="sm:ml-auto"
                    >
                      <Shield className="h-3.5 w-3.5" aria-hidden="true" />
                      Pledge to {activeHouse.houseName.replace('House ', '')}
                    </Button>
                  </div>
                </div>

                {/* Right Problem Frontiers & Arsenal */}
                <div className="lg:col-span-7 lg:border-l lg:border-[#C8A45D]/16 lg:pl-10 flex flex-col justify-between gap-7">
                  <div>
                    <h4 className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#C8A45D]">
                      Engineering Frontiers · {activeHouse.realmTitle}
                    </h4>
                    <ul className="mt-4 space-y-3.5">
                      {activeHouse.problemThemes.map((theme) => (
                        <li
                          key={theme}
                          className="flex items-start gap-3 text-sm leading-relaxed text-[#F2ECE1]"
                        >
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#C8A45D]"
                            aria-hidden="true"
                          />
                          <span>{theme}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#857F75]">
                      Suggested Arsenal
                    </h4>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {activeHouse.recommendedStack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-[2px] border border-[#C8A45D]/22 bg-[#090A0E] px-3 py-1 font-mono text-[11px] text-[#BEB6A7]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <OrnamentDivider className="mt-16 sm:mt-20" />
      </Container>
    </section>
  );
}
