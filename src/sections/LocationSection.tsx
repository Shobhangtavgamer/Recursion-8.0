import { useRef } from 'react';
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
import { useChapterReveal } from '../lib/animations/scrollEffects';
import { useReducedMotion } from '../lib/animations/useReducedMotion';

export function LocationSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  const { venue } = EVENT_CONFIG;
  const hasCoordinates = venue.coordinates !== null;

  const mapQueryTarget = hasCoordinates && venue.coordinates
    ? `${venue.coordinates.lat},${venue.coordinates.lng}`
    : venue.mapsQuery;

  const embedMapSrc = `https://maps.google.com/maps?q=${encodeURIComponent(
    mapQueryTarget
  )}&hl=en&z=15&output=embed`;

  const directionsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    mapQueryTarget
  )}`;

  useChapterReveal(sectionRef, { selector: '[data-location-reveal]', stagger: 0.1 });

  return (
    <section
      id="location"
      ref={sectionRef}
      aria-labelledby="location-heading"
      className="relative z-10 overflow-x-clip border-t border-white/12 bg-[#070707]/88 py-[var(--section-py)]"
    >
      {/* Subtle Linear Obsidian Atmospheric Wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-56 bg-gradient-to-b from-white/[0.04] via-white/[0.015] to-transparent"
      />

      <Container className="relative z-10">
        {/* Decorative Angular Obsidian Location Marker + Section Heading */}
        <div data-location-reveal className="flex flex-col items-center">
          <div
            aria-hidden="true"
            className="relative mb-5 flex h-11 w-11 items-center justify-center"
          >
            {!prefersReduced && (
              <span className="animate-beacon absolute inset-0 rotate-45 border border-white/35 bg-white/10" />
            )}
            <span className="relative flex h-9 w-9 rotate-45 items-center justify-center border border-white/55 bg-[#121212] text-[#F5F5F5] shadow-[0_0_24px_rgba(0,0,0,0.75)]">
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

        {/* Interactive Full-Color Map + Venue Information Panel */}
        <div className="mt-10 sm:mt-14 grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 lg:gap-7 items-stretch">
          {/* Outer Framed Map Card — wraps tightly around the map on mobile, stretches cleanly on desktop */}
          <div
            data-lenis-prevent
            data-lenis-prevent-touch
            data-lenis-prevent-wheel
            className="flex flex-col min-w-0 w-full lg:col-span-7 xl:col-span-8 relative rounded-[4px] border border-white/22 bg-[#0A0A0A] p-1.5 sm:p-2 shadow-[0_24px_64px_rgba(0,0,0,0.85)]"
          >
            {/* Subtle Architectural Corner Brackets */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-px -left-px z-20 h-4 w-4 sm:h-5 sm:w-5 border-t-2 border-l-2 border-white/70"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-px -right-px z-20 h-4 w-4 sm:h-5 sm:w-5 border-t-2 border-r-2 border-white/70"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-px -left-px z-20 h-4 w-4 sm:h-5 sm:w-5 border-b-2 border-l-2 border-white/45"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-px -right-px z-20 h-4 w-4 sm:h-5 sm:w-5 border-b-2 border-r-2 border-white/45"
            />

            {/* Inner Map Viewport — explicit responsive height on mobile, flex-1 full stretch on desktop */}
            <div className="relative w-full h-[300px] sm:h-[380px] lg:h-auto lg:flex-1 lg:min-h-[440px] overflow-hidden rounded-[3px] bg-[#141414]">
              {/* Interactive Google Maps Embed pinned to all 4 edges (100% width x 100% height) */}
              <iframe
                title={`Interactive map showing ${venue.name}`}
                src={embedMapSrc}
                loading="eager"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                style={{
                  border: 0,
                  width: '100%',
                  height: '100%',
                  display: 'block',
                }}
                className="absolute inset-0 h-full w-full block touch-auto"
              />

              {/* Floating Realm Beacon Tag (desktop/tablet only so mobile map stays completely unobstructed) */}
              <div className="pointer-events-none hidden sm:inline-flex absolute bottom-3 left-3 z-10 items-center gap-2 rounded-[3px] border border-white/25 bg-[#0A0A0A]/92 px-3 py-2 backdrop-blur-md shadow-[0_8px_24px_rgba(0,0,0,0.8)]">
                <span className="relative flex h-2 w-2 shrink-0 rotate-45" aria-hidden="true">
                  {!prefersReduced && (
                    <span className="animate-beacon absolute inline-flex h-full w-full bg-white" />
                  )}
                  <span className="relative inline-flex h-2 w-2 bg-[#D4D4D4]" />
                </span>
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#F5F5F5]">
                  Realm Stronghold · Mumbai
                </span>
              </div>
            </div>
          </div>

          {/* Right Venue & Event Information Panel */}
          <aside
            data-location-reveal
            aria-label="Event venue and directions information"
            className="min-w-0 w-full lg:col-span-5 xl:col-span-4 stone-panel relative flex flex-col justify-between rounded-[4px] border-white/18 p-5 sm:p-6 lg:p-7"
          >
            <div>
              {/* Event Identity Header */}
              <div className="flex items-center justify-between gap-3 border-b border-white/12 pb-4">
                <div className="min-w-0">
                  <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#A3A3A3]">
                    Battlefield Coordinates
                  </span>
                  <h3 className="mt-1 font-display text-xl sm:text-2xl font-semibold uppercase tracking-[0.08em] text-cyan-gradient">
                    {EVENT_CONFIG.name.toUpperCase()}
                  </h3>
                </div>
                <div
                  aria-hidden="true"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[4px] border border-white/22 bg-[#080808] text-[#E5E5E5]"
                >
                  <Compass className="h-5 w-5" />
                </div>
              </div>

              {/* Venue Name & Address Block */}
              <div className="mt-5 sm:mt-6">
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-[3px] border border-white/20 bg-[#080808] text-[#E5E5E5]">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#8A8A8A]">
                      Venue
                    </p>
                    <p className="mt-1 font-display text-sm sm:text-base font-semibold uppercase tracking-[0.05em] leading-snug text-[#F5F5F5]">
                      {venue.name}
                    </p>
                    <p className="mt-0.5 text-xs text-[#BDBDBD]">
                      {EVENT_CONFIG.trustName}
                    </p>

                    {venue.addressLines && venue.addressLines.length > 0 ? (
                      <address className="mt-2.5 not-italic text-xs sm:text-sm leading-relaxed text-[#B8B8B8]">
                        {venue.addressLines.map((line) => (
                          <span key={line} className="block">
                            {line}
                          </span>
                        ))}
                        {venue.hallDetail && (
                          <span className="mt-1 block text-[#E5E5E5]">
                            {venue.hallDetail}
                          </span>
                        )}
                      </address>
                    ) : (
                      <p className="mt-2.5 rounded-[3px] border border-dashed border-white/20 bg-[#080808] px-3 py-2 text-xs leading-relaxed text-[#A3A3A3]">
                        Full street address &amp; campus hall details will be updated here once confirmed by the organizing council.
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* Confirmed Event Dates & 24-Hour Duration */}
              <dl className="mt-5 sm:mt-6 grid grid-cols-2 gap-3 border-t border-white/12 pt-5">
                <div className="rounded-[4px] border border-white/14 bg-[#080808] p-3 sm:p-3.5">
                  <dt className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#8A8A8A]">
                    <Calendar className="h-3.5 w-3.5 text-[#D4D4D4] shrink-0" aria-hidden="true" />
                    <span>Event Dates</span>
                  </dt>
                  <dd className="mt-1.5 font-display text-sm sm:text-base font-semibold tracking-[0.04em] text-[#F5F5F5]">
                    {EVENT_CONFIG.datesDisplay}
                  </dd>
                </div>

                <div className="rounded-[4px] border border-white/14 bg-[#080808] p-3 sm:p-3.5">
                  <dt className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#8A8A8A]">
                    <Clock className="h-3.5 w-3.5 text-[#D4D4D4] shrink-0" aria-hidden="true" />
                    <span>Duration</span>
                  </dt>
                  <dd className="mt-1.5 font-display text-sm sm:text-base font-semibold tracking-[0.04em] text-[#F5F5F5]">
                    {EVENT_CONFIG.durationHours} Hours
                  </dd>
                </div>
              </dl>
            </div>

            {/* Get Directions Action */}
            <div className="mt-6 sm:mt-7 border-t border-white/12 pt-5">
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
              <p className="mt-2.5 text-center font-mono text-[10px] uppercase tracking-[0.16em] text-[#8A8A8A]">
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
