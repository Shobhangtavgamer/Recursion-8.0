import { useRef } from 'react';
import { ArrowUp, MapPin, Phone, Shield } from 'lucide-react';
import { BrandCrest } from '../../assets/sigils/BrandCrest';
import { Container } from '../ui/Container';
import { EVENT_CONFIG, NAV_LINKS, ORGANIZER_CONTACTS } from '../../data/event';
import { HOUSE_TRACKS } from '../../data/tracks';
import { useChapterReveal } from '../../lib/animations/scrollEffects';
import type { HouseSigilId } from '../../types/hackathon';

interface FooterProps {
  onOpenRegister: (preferredHouse?: HouseSigilId) => void;
}

export function Footer({ onOpenRegister }: FooterProps) {
  const footerRef = useRef<HTMLElement>(null);
  useChapterReveal(footerRef, {
    selector: '[data-footer-reveal]',
    ruleSelector: '[data-footer-rule]',
    stagger: 0.08,
  });

  return (
    <footer
      ref={footerRef}
      aria-label="Site footer"
      className="relative z-10 overflow-hidden border-t border-[#F5F2EB]/10 bg-[#040406]/88 backdrop-blur-md text-[#BEB6A7]"
    >
      {/* Subtle Top Highlight */}
      <div
        data-footer-rule
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px origin-center bg-gradient-to-r from-transparent via-[#C8A45D]/55 to-transparent will-change-transform"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-[radial-gradient(ellipse_60%_100%_at_50%_0%,rgba(201,164,92,0.06)_0%,transparent_75%)]"
      />

      <Container className="relative py-14 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Column 1: Brand & Official Institution */}
          <div data-footer-reveal className="lg:col-span-4">
            <a href="#top" className="inline-flex items-center gap-3">
              <BrandCrest size={38} />
              <div>
                <div className="font-display text-base font-semibold uppercase tracking-[0.14em] text-[#F2ECE1]">
                  Recursion <span className="text-[#C8A45D]">8.0</span>
                </div>
                <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#857F75]">
                  {EVENT_CONFIG.datesDisplay} · {EVENT_CONFIG.durationDisplay}
                </div>
              </div>
            </a>

            <p className="mt-4 font-editorial italic text-base leading-relaxed text-[#E3C580]">
              &ldquo;{EVENT_CONFIG.tagline}&rdquo;
            </p>

            <p className="mt-3 flex items-start gap-2 text-xs leading-relaxed text-[#857F75]">
              <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C8A45D]" aria-hidden="true" />
              <span>
                {EVENT_CONFIG.organizersDisplay} · {EVENT_CONFIG.institutionName}
              </span>
            </p>
          </div>

          {/* Column 2: Navigation */}
          <div data-footer-reveal className="lg:col-span-2">
            <h2 className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#C8A45D]">
              Navigation
            </h2>
            <ul className="mt-4 space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.href}
                    className="text-xs sm:text-sm text-[#BEB6A7] transition-colors hover:text-[#E3C580]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#sponsors"
                  className="text-xs sm:text-sm text-[#BEB6A7] transition-colors hover:text-[#E3C580]"
                >
                  Royal Alliance
                </a>
              </li>
              <li>
                <a
                  href="#faq"
                  className="text-xs sm:text-sm text-[#BEB6A7] transition-colors hover:text-[#E3C580]"
                >
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: The Five Houses */}
          <div data-footer-reveal className="lg:col-span-3">
            <h2 className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#C8A45D]">
              The Five Houses
            </h2>
            <ul className="mt-4 space-y-2.5">
              {HOUSE_TRACKS.map((house) => (
                <li key={house.id}>
                  <button
                    type="button"
                    onClick={() => onOpenRegister(house.id)}
                    className="group inline-flex items-baseline gap-2 text-left text-xs sm:text-sm text-[#BEB6A7] transition-colors hover:text-[#E3C580] cursor-pointer"
                  >
                    <span className="font-medium">{house.houseName}</span>
                    <span className="font-mono text-[10px] text-[#857F75] group-hover:text-[#C8A45D]">
                      · {house.realmTitle.split('&')[0].trim()}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Official Organizing Leads (from Banner) */}
          <div data-footer-reveal className="lg:col-span-3 flex flex-col justify-between gap-6">
            <div>
              <h2 className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#C8A45D]">
                Council Leads
              </h2>
              <ul className="mt-4 space-y-2 text-xs">
                {ORGANIZER_CONTACTS.map((contact) => (
                  <li
                    key={contact.phone}
                    className="flex items-center justify-between gap-2"
                  >
                    <span className="text-[#BEB6A7] truncate">
                      {contact.name}{' '}
                      <span className="text-[#857F75]">· {contact.role}</span>
                    </span>
                    <a
                      href={`tel:${contact.phone}`}
                      className="inline-flex items-center gap-1 font-mono text-[11px] text-[#E3C580] hover:underline shrink-0"
                    >
                      <Phone className="h-3 w-3 text-[#C8A45D]" aria-hidden="true" />
                      {contact.phone}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex items-center justify-between gap-3 border-t border-[#C8A45D]/12 pt-4">
              <button
                type="button"
                onClick={() => onOpenRegister()}
                className="inline-flex items-center gap-2 font-display text-xs font-semibold uppercase tracking-[0.14em] text-[#E3C580] hover:text-[#F2ECE1] transition-colors cursor-pointer"
              >
                <Shield className="h-3.5 w-3.5 text-[#C8A45D]" aria-hidden="true" />
                Register Now
              </button>

              <a
                href="#top"
                aria-label="Back to top"
                className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#857F75] hover:text-[#E3C580] transition-colors"
              >
                <span>Top</span>
                <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Original IP Notice */}
        <div
          data-footer-reveal
          className="mt-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-t border-[#C8A45D]/14 pt-6 text-[11px] leading-relaxed text-[#857F75]"
        >
          <p>
            {EVENT_CONFIG.name} · {EVENT_CONFIG.organizersDisplay}, {EVENT_CONFIG.institutionName}.
          </p>
          <p className="max-w-lg sm:text-right">
            Original medieval-fantasy creative direction crafted for {EVENT_CONFIG.name}. Not affiliated with or endorsed by any television series or entertainment franchise.
          </p>
        </div>
      </Container>
    </footer>
  );
}
