import { useRef, useState, type KeyboardEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Award, CheckCircle2, ChevronRight, Compass, Shield } from 'lucide-react';
import { HouseSigil } from '../assets/sigils/HouseSigils';
import { Button } from '../components/ui/Button';
import { Container } from '../components/ui/Container';
import { OrnamentDivider } from '../components/ui/OrnamentDivider';
import { SectionHeader } from '../components/ui/SectionHeader';
import { HOUSE_TRACKS } from '../data/tracks';
import { useChapterReveal } from '../lib/animations/scrollEffects';
import { SOVEREIGN_EASE } from '../lib/animations/motionVariants';
import { useReducedMotion } from '../lib/animations/useReducedMotion';
import type { HouseSigilId } from '../types/hackathon';

interface TracksSectionProps {
  onSelectHouseRegister: (houseId: HouseSigilId) => void;
  onOpenExplorer: () => void;
}

export function TracksSection({
  onSelectHouseRegister,
  onOpenExplorer,
}: TracksSectionProps) {
  const [selectedId, setSelectedId] = useState<HouseSigilId>('agentic-ai');
  const sectionRef = useRef<HTMLElement>(null);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const prefersReduced = useReducedMotion();

  const activeHouse =
    HOUSE_TRACKS.find((track) => track.id === selectedId) ?? HOUSE_TRACKS[0];

  useChapterReveal(sectionRef, { selector: '[data-tracks-reveal]', stagger: 0.08 });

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
      className="relative z-10 bg-transparent py-[var(--section-py)]"
    >
      {/* Subtle Top Linear Obsidian Wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[360px] bg-gradient-to-b from-white/[0.03] via-white/[0.01] to-transparent"
      />

      <Container className="relative">
        <div
          data-tracks-reveal
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6"
        >
          <SectionHeader
            headingId="tracks-heading"
            eyebrow="Chapter III · The Five Kingdoms"
            title="Choose Your Kingdom. Claim Its Track."
            subtitle="Every guild pledges allegiance to one of five official Recursion 8.0 technology Kingdoms. Inspect each realm's dossier below—or walk through all five Kingdoms live in 3D."
          />

          <div className="shrink-0">
            <Button
              variant="primary"
              size="md"
              onClick={onOpenExplorer}
              className="w-full sm:w-auto"
            >
              <Compass className="h-4 w-4" aria-hidden="true" />
              Explore 5 Kingdoms (3D)
            </Button>
          </div>
        </div>

        {/* Interactive 5-Kingdom Crest Selector Grid */}
        <div
          role="tablist"
          aria-label="Official Recursion 8.0 Kingdom tracks"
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
                style={
                  isSelected
                    ? {
                        borderColor: house.accentHex,
                        boxShadow: `0 18px 40px rgba(2,6,18,0.72), 0 0 24px ${house.accentHex}28`,
                      }
                    : undefined
                }
                className={`group relative flex flex-col items-start text-left rounded-[4px] border p-5 transition-all duration-300 cursor-pointer ${
                  isSelected
                    ? 'bg-gradient-to-b from-[#1C1C1C] to-[#0E0E0E]'
                    : 'bg-[#0C0C0C]/94 border-white/12 hover:border-white/30 hover:bg-[#141414]'
                }`}
              >
                <div className="relative z-10 flex w-full items-center justify-between gap-2">
                  <span
                    className="font-mono text-[10px] uppercase tracking-[0.2em]"
                    style={{ color: isSelected ? house.accentHex : '#8A8A8A' }}
                  >
                    {house.code}
                  </span>
                  <span
                    className="h-1.5 w-1.5 rotate-45 transition-colors"
                    style={{
                      backgroundColor: isSelected ? house.accentHex : 'rgba(255,255,255,0.24)',
                    }}
                    aria-hidden="true"
                  />
                </div>

                {/* Crest Medallion */}
                <div
                  className="relative z-10 mt-4 flex h-12 w-12 items-center justify-center rounded-[3px] border bg-[#060606] transition-all duration-300"
                  style={{
                    borderColor: isSelected ? house.accentHex : 'rgba(255,255,255,0.16)',
                    color: house.accentHex,
                  }}
                >
                  <HouseSigil id={house.id} size={30} />
                </div>

                <h3 className="relative z-10 mt-4 font-display text-[15px] font-semibold uppercase tracking-[0.06em] text-[#F5F5F5]">
                  {house.houseName}
                </h3>
                <p
                  className="relative z-10 mt-1 text-xs font-medium"
                  style={{ color: house.accentHex }}
                >
                  {house.realmTitle}
                </p>

                <div className="relative z-10 mt-4 flex w-full items-center justify-between border-t border-white/10 pt-3">
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#A3A3A3]">
                    {house.bounty ?? 'Track Honors · TBA'}
                  </span>
                  <ChevronRight
                    className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5"
                    style={{ color: isSelected ? house.accentHex : '#8A8A8A' }}
                    aria-hidden="true"
                  />
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Kingdom Dossier Panel */}
        <div data-tracks-reveal className="mt-6 sm:mt-8 will-change-transform">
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
              style={{ borderTop: `2px solid ${activeHouse.accentHex}` }}
              className="stone-panel relative overflow-hidden rounded-[4px] p-6 sm:p-8 lg:p-10"
            >
              {/* Subtle Watermark Sigil */}
              <div
                aria-hidden="true"
                style={{ color: activeHouse.accentHex }}
                className="pointer-events-none absolute -right-10 -bottom-10 opacity-[0.06]"
              >
                <HouseSigil id={activeHouse.id} size={280} />
              </div>

              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
                {/* Left Lore & Identity */}
                <div className="lg:col-span-5 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-3.5">
                      <div
                        className="flex h-14 w-14 shrink-0 items-center justify-center rounded-[3px] border bg-[#060606]"
                        style={{
                          borderColor: `${activeHouse.accentHex}88`,
                          color: activeHouse.accentHex,
                        }}
                      >
                        <HouseSigil id={activeHouse.id} size={36} />
                      </div>
                      <div>
                        <p
                          className="font-mono text-[11px] uppercase tracking-[0.22em]"
                          style={{ color: activeHouse.accentHex }}
                        >
                          {activeHouse.code} · {activeHouse.emblemName}
                        </p>
                        <h3 className="mt-0.5 font-display text-2xl sm:text-3xl font-semibold uppercase tracking-[0.05em] text-[#F5F5F5]">
                          {activeHouse.houseName}
                        </h3>
                      </div>
                    </div>

                    <p
                      className="mt-5 font-editorial italic text-xl sm:text-2xl"
                      style={{ color: activeHouse.accentHex }}
                    >
                      &ldquo;{activeHouse.motto}&rdquo;
                    </p>

                    <p className="mt-4 text-sm sm:text-[15px] leading-[1.75] text-[#B8B8B8]">
                      {activeHouse.lore}
                    </p>
                  </div>

                  {/* Bounty & Pledge Action */}
                  <div className="mt-7 flex flex-col sm:flex-row sm:items-center gap-4 border-t border-white/12 pt-6">
                    <div className="flex items-center gap-2.5">
                      <Award
                        className="h-4 w-4"
                        style={{ color: activeHouse.accentHex }}
                        aria-hidden="true"
                      />
                      <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#F5F5F5]">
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
                      Register for Track
                    </Button>
                  </div>
                </div>

                {/* Right Problem Frontiers & Arsenal */}
                <div className="lg:col-span-7 lg:border-l lg:border-white/12 lg:pl-10 flex flex-col justify-between gap-7">
                  <div>
                    <h4
                      className="font-mono text-[11px] uppercase tracking-[0.22em]"
                      style={{ color: activeHouse.accentHex }}
                    >
                      Official Track · {activeHouse.realmTitle}
                    </h4>
                    <ul className="mt-4 space-y-3.5">
                      {activeHouse.problemThemes.map((theme) => (
                        <li
                          key={theme}
                          className="flex items-start gap-3 text-sm leading-relaxed text-[#E5E5E5]"
                        >
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0"
                            style={{ color: activeHouse.accentHex }}
                            aria-hidden="true"
                          />
                          <span>{theme}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#8A8A8A]">
                      Recommended Tech Arsenal
                    </h4>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {activeHouse.recommendedStack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-[2px] border border-white/16 bg-[#080808] px-3 py-1 font-mono text-[11px] text-[#BDBDBD]"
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
