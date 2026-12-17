import { useEffect, useRef } from 'react';
import { Phone, Shield } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Container } from '../components/ui/Container';
import { OrnamentDivider } from '../components/ui/OrnamentDivider';
import { SectionHeader } from '../components/ui/SectionHeader';
import {
  EVENT_CONFIG,
  INSTITUTIONAL_AFFILIATES,
  ORGANIZER_CONTACTS,
} from '../data/event';
import { SPONSORS } from '../data/sponsors';
import {
  GSAP_EASE,
  SCROLL_DEFAULTS,
  ensureGsapRegistered,
  gsap,
} from '../lib/animations/gsapConfig';
import { useReducedMotion } from '../lib/animations/useReducedMotion';
import type { SponsorItem } from '../types/hackathon';

export function SponsorsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  const hasConfirmedSponsors = SPONSORS.length > 0;
  const crownPatrons = SPONSORS.filter((s) => s.tier === 'crown');
  const highHousePartners = SPONSORS.filter((s) => s.tier === 'high-house');
  const guildAllies = SPONSORS.filter((s) => s.tier === 'guild');
  const primaryContact = ORGANIZER_CONTACTS[0];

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

  const renderSponsorTile = (sponsor: SponsorItem) => (
    <div
      key={sponsor.id}
      data-sponsor-reveal
      className="group stone-panel flex items-center gap-4 rounded-[4px] p-5 transition-all duration-300 hover:border-[#E3C580]/55"
    >
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[3px] border border-[#C8A45D]/35 bg-[#070709] font-display text-sm font-semibold text-[#E3C580]">
        {sponsor.monogram}
      </div>
      <div className="min-w-0">
        <div className="font-display text-sm sm:text-base font-semibold uppercase tracking-[0.07em] text-[#F2ECE1] truncate">
          {sponsor.name}
        </div>
        <p className="mt-0.5 text-xs text-[#857F75] truncate">{sponsor.descriptor}</p>
      </div>
    </div>
  );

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
            eyebrow="VI · Organizing Bodies & Patrons"
            title="Backed by Academic & Technical Councils"
            subtitle={`Hosted under ${EVENT_CONFIG.trustName} at ${EVENT_CONFIG.institutionName}. Official industry sponsors for this edition will be unveiled as partnerships are finalized.`}
            align="center"
          />
        </div>

        {/* Institutional & Organizing Bodies Verified on Official Banner */}
        <div className="mt-12 sm:mt-14">
          {renderTierHeading('Institutional & Organizing Chapters')}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4">
            {INSTITUTIONAL_AFFILIATES.map((org) => (
              <div
                key={org.id}
                data-sponsor-reveal
                className="group stone-panel flex flex-col justify-between rounded-[4px] p-5 transition-all duration-300 hover:border-[#C8A45D]/48"
              >
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#C8A45D]">
                  {org.shortLabel}
                </span>
                <p className="mt-2.5 font-display text-xs sm:text-sm font-medium uppercase tracking-[0.05em] leading-snug text-[#F2ECE1] group-hover:text-[#E3C580] transition-colors">
                  {org.name}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Configurable Industry Sponsors Slot */}
        <div className="mt-12 sm:mt-14">
          {renderTierHeading('Industry Sponsors & Partners')}

          {hasConfirmedSponsors ? (
            <div className="space-y-8">
              {crownPatrons.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-4xl mx-auto">
                  {crownPatrons.map(renderSponsorTile)}
                </div>
              )}
              {highHousePartners.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {highHousePartners.map(renderSponsorTile)}
                </div>
              )}
              {guildAllies.length > 0 && (
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                  {guildAllies.map(renderSponsorTile)}
                </div>
              )}
            </div>
          ) : (
            <div
              data-sponsor-reveal
              className="stone-panel mx-auto max-w-3xl rounded-[4px] p-7 sm:p-9 text-center"
            >
              <div className="mx-auto inline-flex h-11 w-11 items-center justify-center rounded-[3px] border border-[#C8A45D]/40 bg-[#070709] text-[#E3C580]">
                <Shield className="h-5 w-5" aria-hidden="true" />
              </div>
              <h4 className="mt-4 font-display text-lg sm:text-xl font-semibold uppercase tracking-[0.07em] text-[#F2ECE1]">
                Sponsor Lineup Announcement Incoming
              </h4>
              <p className="mx-auto mt-2.5 max-w-xl text-xs sm:text-sm leading-relaxed text-[#BEB6A7]">
                Official partner houses and industry patrons for {EVENT_CONFIG.name} ({EVENT_CONFIG.datesDisplay}) are currently being onboarded. Want your brand featured at RGIT&apos;s flagship 24-hour hackathon?
              </p>

              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                {EVENT_CONFIG.contactEmail ? (
                  <Button
                    variant="secondary"
                    size="sm"
                    href={`mailto:${EVENT_CONFIG.contactEmail}?subject=Recursion%208.0%20Sponsorship%20Inquiry`}
                  >
                    Request Sponsorship Deck
                  </Button>
                ) : (
                  <Button
                    variant="secondary"
                    size="sm"
                    href={`tel:${primaryContact.phone}`}
                  >
                    <Phone className="h-3.5 w-3.5 text-[#C8A45D]" aria-hidden="true" />
                    Contact {primaryContact.name} ({primaryContact.role})
                  </Button>
                )}
              </div>
            </div>
          )}
        </div>

        <OrnamentDivider className="mt-16 sm:mt-20" />
      </Container>
    </section>
  );
}
