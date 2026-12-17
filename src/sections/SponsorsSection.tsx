import { useEffect, useRef } from 'react';
import { Mail } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Container } from '../components/ui/Container';
import { OrnamentDivider } from '../components/ui/OrnamentDivider';
import { SectionHeader } from '../components/ui/SectionHeader';
import { EVENT_META } from '../data/event';
import { SPONSORS } from '../data/sponsors';
import {
  GSAP_EASE,
  SCROLL_DEFAULTS,
  ensureGsapRegistered,
  gsap,
} from '../lib/animations/gsapConfig';
import { useReducedMotion } from '../lib/animations/useReducedMotion';
import type { SponsorItem } from '../types/hackathon';

function PatronMonogram({ monogram, large = false }: { monogram: string; large?: boolean }) {
  return (
    <div
      aria-hidden="true"
      className={`relative flex shrink-0 items-center justify-center rounded-[3px] border border-[#C8A45D]/35 bg-[#070709] font-display font-semibold tracking-[0.08em] text-[#E3C580] transition-colors duration-300 group-hover:border-[#E3C580]/75 ${
        large ? 'h-12 w-12 text-base' : 'h-9 w-9 text-xs'
      }`}
    >
      <span className="pointer-events-none absolute inset-[3px] border border-[#C8A45D]/15 rounded-[1px]" />
      {monogram}
    </div>
  );
}

export function SponsorsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  const crownPatrons = SPONSORS.filter((s) => s.tier === 'crown');
  const highHousePartners = SPONSORS.filter((s) => s.tier === 'high-house');
  const guildAllies = SPONSORS.filter((s) => s.tier === 'guild');

  useEffect(() => {
    ensureGsapRegistered();
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-sponsor-reveal]',
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.06,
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

  const renderTierHeading = (label: string) => (
    <div data-sponsor-reveal className="flex items-center gap-4 mb-5">
      <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#C8A45D]/25" />
      <h3 className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#C8A45D]">
        {label}
      </h3>
      <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#C8A45D]/25" />
    </div>
  );

  const renderTile = (sponsor: SponsorItem, size: 'crown' | 'high' | 'guild') => {
    if (size === 'crown') {
      return (
        <div
          key={sponsor.id}
          data-sponsor-reveal
          className="group stone-panel flex items-center gap-5 rounded-[4px] p-6 sm:p-7 transition-all duration-300 hover:border-[#E3C580]/55 hover:bg-[#161822]"
        >
          <PatronMonogram monogram={sponsor.monogram} large />
          <div className="min-w-0">
            <div className="font-display text-lg sm:text-xl font-semibold uppercase tracking-[0.08em] text-[#F2ECE1] transition-colors group-hover:text-[#E3C580]">
              {sponsor.name}
            </div>
            <p className="mt-1 text-xs sm:text-sm text-[#857F75] group-hover:text-[#BEB6A7] transition-colors">
              {sponsor.descriptor}
            </p>
          </div>
        </div>
      );
    }

    if (size === 'high') {
      return (
        <div
          key={sponsor.id}
          data-sponsor-reveal
          className="group stone-panel flex items-center gap-4 rounded-[4px] p-5 transition-all duration-300 hover:border-[#C8A45D]/50 hover:bg-[#151721]"
        >
          <PatronMonogram monogram={sponsor.monogram} />
          <div className="min-w-0">
            <div className="font-display text-sm sm:text-base font-semibold uppercase tracking-[0.07em] text-[#F2ECE1] transition-colors group-hover:text-[#E3C580] truncate">
              {sponsor.name}
            </div>
            <p className="mt-0.5 text-xs text-[#857F75] truncate">
              {sponsor.descriptor}
            </p>
          </div>
        </div>
      );
    }

    return (
      <div
        key={sponsor.id}
        data-sponsor-reveal
        className="group flex items-center justify-center gap-2.5 rounded-[4px] border border-[#C8A45D]/14 bg-[#0D0E13] px-4 py-3.5 transition-all duration-300 hover:border-[#C8A45D]/40 hover:bg-[#14161F]"
      >
        <span
          aria-hidden="true"
          className="font-mono text-[10px] tracking-[0.14em] text-[#C8A45D]/75 group-hover:text-[#E3C580]"
        >
          [{sponsor.monogram}]
        </span>
        <span className="font-display text-xs sm:text-[13px] font-medium uppercase tracking-[0.09em] text-[#BEB6A7] group-hover:text-[#F2ECE1] transition-colors">
          {sponsor.name}
        </span>
      </div>
    );
  };

  return (
    <section
      id="sponsors"
      ref={sectionRef}
      aria-labelledby="sponsors-heading"
      className="relative bg-[#070709] py-[var(--section-py)]"
    >
      <Container>
        <div data-sponsor-reveal>
          <SectionHeader
            headingId="sponsors-heading"
            eyebrow="VI · Patrons of the Realm"
            title="Backed by Engineering Houses"
            subtitle="Visionary infrastructure, hardware, and developer-first organizations powering our cloud grants, hardware benches, and Sovereign Treasury."
            align="center"
          />
        </div>

        {/* Tier 1: Crown Patrons */}
        <div className="mt-12 sm:mt-14">
          {renderTierHeading('Crown Patrons')}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-4xl mx-auto">
            {crownPatrons.map((sponsor) => renderTile(sponsor, 'crown'))}
          </div>
        </div>

        {/* Tier 2: High House Partners */}
        <div className="mt-10 sm:mt-12">
          {renderTierHeading('High House Partners')}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {highHousePartners.map((sponsor) => renderTile(sponsor, 'high'))}
          </div>
        </div>

        {/* Tier 3: Guild & Ecosystem Allies */}
        <div className="mt-10 sm:mt-12">
          {renderTierHeading('Guild & Ecosystem Allies')}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {guildAllies.map((sponsor) => renderTile(sponsor, 'guild'))}
          </div>
        </div>

        {/* Become a Patron Bar */}
        <div
          data-sponsor-reveal
          className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-5 rounded-[4px] border border-[#C8A45D]/20 bg-[#0E0F14]/85 px-6 py-5"
        >
          <div className="text-center sm:text-left">
            <p className="font-display text-sm sm:text-base font-semibold uppercase tracking-[0.07em] text-[#F2ECE1]">
              Want Your Organization Represented at Recursion 8.0?
            </p>
            <p className="mt-1 text-xs sm:text-sm text-[#BEB6A7]">
              Sponsor a Fantasy House bounty, host a technical workshop, or recruit top engineering talent.
            </p>
          </div>
          <Button
            variant="secondary"
            size="sm"
            href={`mailto:${EVENT_META.contactEmail}?subject=Recursion%208.0%20Sponsorship%20Prospectus`}
            className="shrink-0"
          >
            <Mail className="h-3.5 w-3.5 text-[#C8A45D]" aria-hidden="true" />
            Request Prospectus
          </Button>
        </div>

        <OrnamentDivider className="mt-16 sm:mt-20" />
      </Container>
    </section>
  );
}
