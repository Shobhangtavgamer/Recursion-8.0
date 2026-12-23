import { useEffect, useRef } from 'react';
import {
  Calendar,
  Clock,
  Compass,
  ExternalLink,
  MapPin,
  Navigation,
} from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Container } from '../components/ui/Container';
import { OrnamentDivider } from '../components/ui/OrnamentDivider';
import { SectionHeader } from '../components/ui/SectionHeader';
import { EVENT_CONFIG } from '../data/event';
import { ensureGsapRegistered, gsap } from '../lib/animations/gsapConfig';
import { useChapterReveal } from '../lib/animations/scrollEffects';
import { useReducedMotion } from '../lib/animations/useReducedMotion';

export function LocationSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const mapCardRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const { venue } = EVENT_CONFIG;
  const hasCoordinates = venue.coordinates !== null;

  const mapQueryTarget = hasCoordinates && venue.coordinates
    ? `${venue.coordinates.lat},${venue.coordinates.lng}`
    : venue.mapsQuery;

  const embedMapSrc = `https://maps.google.com/maps?q=${encodeURIComponent(
    mapQueryTarget
  )}&t=&z=16&ie=UTF8&iwloc=&output=embed`;

  const directionsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    mapQueryTarget
  )}`;

  useChapterReveal(sectionRef, { selector: '[data-location-reveal]', stagger: 0.1 });

  // Live scroll-scrubbed 3D war-table tilt on the interactive map frame
  useEffect(() => {
    ensureGsapRegistered();
    if (prefersReduced || !sectionRef.current || !mapCardRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        mapCardRef.current,
        {
          y: 64,
          scale: 0.91,
          rotateX: 11,
          opacity: 0.15,
          transformPerspective: 1300,
          transformOrigin: '50% 100%',
        },
        {
          y: 0,
          scale: 1,
          rotateX: 0,
          opacity: 1,
          transformPerspective: 1300,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: mapCardRef.current,
            start: 'top 94%',
            end: 'top 48%',
            scrub: 0.65,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReduced]);

  return (
    <section
      id="location"
      ref={sectionRef}
      aria-labelledby="location-heading"
      className="relative z-10 overflow-hidden border-t border-[#F5F2EB]/10 bg-[#040406]/62 py-[var(--section-py)]"
    >
      {/* Subtle Linear Atmospheric Wash (Zero Circular Blobs) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-56 bg-gradient-to-b from-[#C9A45C]/[0.07] via-[#762B32]/[0.03] to-transparent"
      />

      <Container className="relative z-10">
        {/* Decorative Angular Gold Location Marker + Section Heading (Zero Circles) */}
        <div data-location-reveal className="flex flex-col items-center">
          <div
            aria-hidden="true"
            className="relative mb-5 flex h-11 w-11 items-center justify-center"
          >
            {!prefersReduced && (
              <span className="animate-beacon absolute inset-0 rotate-45 border border-[#E3C580]/50 bg-[#C8A45D]/12" />
            )}
            <span className="relative flex h-9 w-9 rotate-45 items-center justify-center border border-[#E3C580]/75 bg-[#0E0F14] text-[#E3C580] shadow-[0_0_24px_rgba(200,164,93,0.28)]">
              <MapPin className="h-4 w-4 -rotate-45" />
            </span>
          </div>

          <SectionHeader
            headingId="location-heading"
            eyebrow="Chapter VIII · Find the Realm"
            title="The Kingdom Awaits Your Arrival"
            subtitle="Find your way to the battlefield of innovation."
            align="center"
          />
        </div>

        {/* Interactive Dark Map + Venue Information Panel */}
        <div className="mt-12 sm:mt-14 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-7 items-stretch">
          {/* Interactive Dark-Styled Map Container with 3D War-Table Scroll Scrub */}
          <div
            ref={mapCardRef}
            className="lg:col-span-7 xl:col-span-8 relative rounded-[6px] border border-[#C8A45D]/38 bg-[#0B0C10] p-2 will-change-transform shadow-[0_24px_64px_rgba(0,0,0,0.72),0_0_40px_rgba(200,164,93,0.12)] transition-shadow duration-500 hover:shadow-[0_28px_72px_rgba(0,0,0,0.8),0_0_52px_rgba(200,164,93,0.18)]"
          >
            {/* Subtle Gold Architectural Corner Brackets */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-px -left-px z-20 h-5 w-5 rounded-tl-[8px] border-t-2 border-l-2 border-[#E3C580]"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-px -right-px z-20 h-5 w-5 rounded-tr-[8px] border-t-2 border-r-2 border-[#E3C580]"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-px -left-px z-20 h-5 w-5 rounded-bl-[8px] border-b-2 border-l-2 border-[#E3C580]"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-px -right-px z-20 h-5 w-5 rounded-br-[8px] border-b-2 border-r-2 border-[#E3C580]"
            />

            <div className="relative h-[340px] sm:h-[400px] lg:h-full lg:min-h-[430px] w-full overflow-hidden rounded-[6px] bg-[#0D0E13]">
              {/* Interactive Google Maps Embed with Dark Obsidian-Gold Cartography Filter */}
              <iframe
                title={`Interactive map showing ${venue.name}`}
                src={embedMapSrc}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="h-full w-full border-0 [filter:invert(92%)_hue-rotate(180deg)_brightness(86%)_contrast(94%)_saturate(55%)_sepia(16%)]"
              />

              {/* Subtle Edge Vignette Blending Map Into Obsidian Frame */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-[6px] shadow-[inset_0_0_32px_rgba(7,7,9,0.65)]"
              />

              {/* Floating Angular Gold Realm Beacon Tag (Zero Circles) */}
              <div className="pointer-events-none absolute top-3.5 left-3.5 z-10 inline-flex items-center gap-2.5 rounded-[3px] border border-[#C8A45D]/45 bg-[#070709]/88 px-3 py-2 backdrop-blur-md shadow-[0_8px_24px_rgba(0,0,0,0.65)]">
                <span className="relative flex h-2 w-2 shrink-0 rotate-45" aria-hidden="true">
                  {!prefersReduced && (
                    <span className="animate-beacon absolute inline-flex h-full w-full bg-[#E3C580]" />
                  )}
                  <span className="relative inline-flex h-2 w-2 bg-[#E3C580]" />
                </span>
                <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.18em] text-[#F2ECE1]">
                  Realm Stronghold · Mumbai
                </span>
              </div>
            </div>
          </div>

          {/* Right Venue & Event Information Panel */}
          <aside
            data-location-reveal
            aria-label="Event venue and directions information"
            className="lg:col-span-5 xl:col-span-4 stone-panel relative flex flex-col justify-between rounded-[8px] border-[#C8A45D]/32 p-6 sm:p-7"
          >
            <div>
              {/* Event Identity Header */}
              <div className="flex items-center justify-between gap-3 border-b border-[#C8A45D]/16 pb-4">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#C8A45D]">
                    Battlefield Coordinates
                  </span>
                  <h3 className="mt-1 font-display text-xl sm:text-2xl font-semibold uppercase tracking-[0.08em] text-gold-gradient">
                    {EVENT_CONFIG.name.toUpperCase()}
                  </h3>
                </div>
                <div
                  aria-hidden="true"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[4px] border border-[#C8A45D]/38 bg-[#070709] text-[#E3C580]"
                >
                  <Compass className="h-5 w-5" />
                </div>
              </div>

              {/* Venue Name & Address Block */}
              <div className="mt-6">
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-[3px] border border-[#C8A45D]/30 bg-[#090A0E] text-[#E3C580]">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#857F75]">
                      Venue
                    </p>
                    <p className="mt-1 font-display text-sm sm:text-base font-semibold uppercase tracking-[0.05em] leading-snug text-[#F2ECE1]">
                      {venue.name}
                    </p>
                    <p className="mt-0.5 text-xs text-[#C8A45D]">
                      {EVENT_CONFIG.trustName}
                    </p>

                    {venue.addressLines && venue.addressLines.length > 0 ? (
                      <address className="mt-2.5 not-italic text-xs sm:text-sm leading-relaxed text-[#BEB6A7]">
                        {venue.addressLines.map((line) => (
                          <span key={line} className="block">
                            {line}
                          </span>
                        ))}
                        {venue.hallDetail && (
                          <span className="mt-1 block text-[#E3C580]">
                            {venue.hallDetail}
                          </span>
                        )}
                      </address>
                    ) : (
                      <p className="mt-2.5 rounded-[3px] border border-dashed border-[#C8A45D]/30 bg-[#0B0C11] px-3 py-2 text-xs leading-relaxed text-[#BEB6A7]">
                        Full street address &amp; campus hall details will be updated here once confirmed by the organizing council.
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* Confirmed Event Dates & 24-Hour Duration */}
              <dl className="mt-6 grid grid-cols-2 gap-3 border-t border-[#C8A45D]/14 pt-5">
                <div className="rounded-[4px] border border-[#C8A45D]/18 bg-[#0A0B0F] p-3.5">
                  <dt className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#857F75]">
                    <Calendar className="h-3.5 w-3.5 text-[#C8A45D]" aria-hidden="true" />
                    <span>Event Dates</span>
                  </dt>
                  <dd className="mt-1.5 font-display text-sm sm:text-base font-semibold tracking-[0.04em] text-[#F2ECE1]">
                    {EVENT_CONFIG.datesDisplay}
                  </dd>
                </div>

                <div className="rounded-[4px] border border-[#C8A45D]/18 bg-[#0A0B0F] p-3.5">
                  <dt className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#857F75]">
                    <Clock className="h-3.5 w-3.5 text-[#C8A45D]" aria-hidden="true" />
                    <span>Duration</span>
                  </dt>
                  <dd className="mt-1.5 font-display text-sm sm:text-base font-semibold tracking-[0.04em] text-[#F2ECE1]">
                    {EVENT_CONFIG.durationHours} Hours
                  </dd>
                </div>
              </dl>
            </div>

            {/* Get Directions Action */}
            <div className="mt-7 border-t border-[#C8A45D]/16 pt-5">
              <Button
                variant="primary"
                size="lg"
                data-cursor="MAP"
                href={directionsHref}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full"
              >
                <Navigation className="h-4 w-4" aria-hidden="true" />
                <span>Get Directions</span>
                <ExternalLink className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
              </Button>
              <p className="mt-2.5 text-center font-mono text-[10px] uppercase tracking-[0.16em] text-[#857F75]">
                Opens live navigation in Google Maps
              </p>
            </div>
          </aside>
        </div>

        <OrnamentDivider className="mt-16 sm:mt-20" />
      </Container>
    </section>
  );
}
