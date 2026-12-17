import { useEffect, useRef } from 'react';
import { Award, Phone, Shield } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Container } from '../components/ui/Container';
import { InstitutionLogoBadge } from '../components/ui/InstitutionLogoBadge';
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

  const hostInstitution = INSTITUTIONAL_AFFILIATES.find((item) => item.category === 'host');
  const organizers = INSTITUTIONAL_AFFILIATES.filter((item) => item.category === 'organizer');
  const councils = INSTITUTIONAL_AFFILIATES.filter((item) => item.category === 'council');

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
          duration: 0.72,
          stagger: 0.07,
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
    <div data-sponsor-reveal className="flex items-center gap-4 mb-6">
      <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#C8A45D]/28" />
      <h3 className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#C8A45D] text-center">
        {label}
      </h3>
      <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#C8A45D]/28" />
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
            subtitle={`Hosted under ${EVENT_CONFIG.trustName} at ${EVENT_CONFIG.institutionName}, uniting student technical chapters and national innovation bodies.`}
            align="center"
          />
        </div>

        {/* Tier 1: Host Institution Featured Crest Card */}
        {hostInstitution && (
          <div className="mt-12 sm:mt-14">
            {renderTierHeading('Host Institution')}
            <div
              data-sponsor-reveal
              className="stone-panel relative mx-auto max-w-3xl rounded-[4px] border-[#C8A45D]/38 p-6 sm:p-8"
            >
              {/* Architectural Corner Accents */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-px -left-px h-4 w-4 border-t-2 border-l-2 border-[#E3C580]"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-px -right-px h-4 w-4 border-t-2 border-r-2 border-[#E3C580]"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-px -left-px h-4 w-4 border-b-2 border-l-2 border-[#E3C580]"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-px -right-px h-4 w-4 border-b-2 border-r-2 border-[#E3C580]"
              />

              <div className="flex flex-col sm:flex-row items-center gap-6 sm:gap-8 text-center sm:text-left">
                <InstitutionLogoBadge logoId="rgit" size="lg" shape="square" />
                <div>
                  <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.24em] text-[#C8A45D]">
                    {EVENT_CONFIG.trustName}
                  </span>
                  <h4 className="mt-1.5 font-display text-lg sm:text-2xl font-semibold uppercase tracking-[0.06em] text-[#F2ECE1]">
                    {hostInstitution.name}
                  </h4>
                  <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#BEB6A7]">
                    Official host campus of {EVENT_CONFIG.name} ({EVENT_CONFIG.subtitleBadge}) — empowering engineering innovation and student-led technical excellence in Mumbai.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tier 2: Organizing Technical Chapters (RGIT CodeCell & CESS) */}
        <div className="mt-11 sm:mt-13">
          {renderTierHeading('Presented By · Organizing Chapters')}
          <div className="mx-auto grid max-w-4xl grid-cols-1 md:grid-cols-2 gap-5">
            {organizers.map((chapter) => (
              <div
                key={chapter.id}
                data-sponsor-reveal
                className="group stone-panel flex flex-col sm:flex-row items-center gap-5 rounded-[4px] p-6 text-center sm:text-left transition-all duration-300 hover:border-[#E3C580]/55"
              >
                {chapter.logoId && (
                  <InstitutionLogoBadge
                    logoId={chapter.logoId}
                    size="md"
                    shape="wide"
                  />
                )}
                <div className="min-w-0">
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#C8A45D]">
                    {chapter.shortLabel}
                  </span>
                  <h4 className="mt-1 font-display text-base sm:text-lg font-semibold uppercase tracking-[0.06em] text-[#F2ECE1] group-hover:text-[#E3C580] transition-colors">
                    {chapter.name}
                  </h4>
                  <p className="mt-1 text-xs text-[#857F75]">{chapter.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Tier 3: Institutional & National Innovation Councils */}
        <div className="mt-11 sm:mt-13">
          {renderTierHeading('Institutional & Technical Affiliations')}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {councils.map((council) => (
              <div
                key={council.id}
                data-sponsor-reveal
                className="group stone-panel flex flex-col items-center justify-between rounded-[4px] p-5 text-center transition-all duration-300 hover:border-[#C8A45D]/50"
              >
                <div className="flex h-[76px] items-center justify-center">
                  {council.logoId ? (
                    <InstitutionLogoBadge
                      logoId={council.logoId}
                      size="md"
                      shape={council.logoId === 'iic' ? 'wide' : 'square'}
                    />
                  ) : (
                    <div className="flex h-14 w-14 items-center justify-center rounded-[4px] border border-[#C8A45D]/32 bg-[#070709] text-[#C8A45D]">
                      <Award className="h-6 w-6" aria-hidden="true" />
                    </div>
                  )}
                </div>

                <div className="mt-4">
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#C8A45D]">
                    {council.shortLabel}
                  </span>
                  <h4 className="mt-1 font-display text-xs sm:text-sm font-semibold uppercase tracking-[0.05em] leading-snug text-[#F2ECE1] group-hover:text-[#E3C580] transition-colors">
                    {council.name}
                  </h4>
                  <p className="mt-1 text-[11px] text-[#857F75]">{council.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Tier 4: Configurable Industry Sponsors Slot */}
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
