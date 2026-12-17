import { ArrowUp, Github, Globe, Linkedin, Mail, MapPin, Shield } from 'lucide-react';
import { BrandCrest } from '../../assets/sigils/BrandCrest';
import { Container } from '../ui/Container';
import { EVENT_META, NAV_LINKS } from '../../data/event';
import { HOUSE_TRACKS } from '../../data/tracks';
import type { HouseSigilId } from '../../types/hackathon';

interface FooterProps {
  onOpenRegister: (preferredHouse?: HouseSigilId) => void;
}

export function Footer({ onOpenRegister }: FooterProps) {
  return (
    <footer
      aria-label="Site footer"
      className="relative border-t border-[#C8A45D]/18 bg-[#050507] text-[#BEB6A7]"
    >
      {/* Subtle Top Highlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#C8A45D]/55 to-transparent"
      />

      <Container className="py-14 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Column 1: Brand & Motto */}
          <div className="lg:col-span-4">
            <a href="#top" className="inline-flex items-center gap-3">
              <BrandCrest size={38} />
              <div>
                <div className="font-display text-base font-semibold uppercase tracking-[0.14em] text-[#F2ECE1]">
                  Recursion <span className="text-[#C8A45D]">8.0</span>
                </div>
                <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#857F75]">
                  {EVENT_META.edition} · {EVENT_META.datesDisplay}
                </div>
              </div>
            </a>

            <p className="mt-4 font-editorial italic text-base leading-relaxed text-[#E3C580]">
              &ldquo;{EVENT_META.tagline}&rdquo;
            </p>

            <p className="mt-3 flex items-start gap-2 text-xs leading-relaxed text-[#857F75]">
              <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C8A45D]" aria-hidden="true" />
              <span>{EVENT_META.venue}</span>
            </p>
          </div>

          {/* Column 2: Navigation */}
          <div className="lg:col-span-2">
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
                  Patrons
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: The Five Houses */}
          <div className="lg:col-span-3">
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

          {/* Column 4: Council Contact & Social */}
          <div className="lg:col-span-3 flex flex-col justify-between gap-6">
            <div>
              <h2 className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#C8A45D]">
                Council Dispatch
              </h2>
              <p className="mt-4 text-xs leading-relaxed text-[#857F75]">
                Questions regarding guild vetting, sponsorship tiers, or press credentials?
              </p>
              <a
                href={`mailto:${EVENT_META.contactEmail}`}
                className="mt-3 inline-flex items-center gap-2 font-mono text-xs text-[#E3C580] hover:underline"
              >
                <Mail className="h-3.5 w-3.5 text-[#C8A45D]" aria-hidden="true" />
                {EVENT_META.contactEmail}
              </a>

              <div className="mt-5 flex items-center gap-2.5">
                {[
                  { label: 'GitHub', href: '#top', icon: Github },
                  { label: 'LinkedIn', href: '#top', icon: Linkedin },
                  { label: 'Official Portal', href: '#top', icon: Globe },
                ].map((social) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      aria-label={`${EVENT_META.name} on ${social.label}`}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-[3px] border border-[#C8A45D]/20 bg-[#0E0F14] text-[#BEB6A7] transition-colors hover:border-[#E3C580]/60 hover:text-[#E3C580]"
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </a>
                  );
                })}
              </div>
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
        <div className="mt-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-t border-[#C8A45D]/14 pt-6 text-[11px] leading-relaxed text-[#857F75]">
          <p>
            © {new Date().getFullYear()} {EVENT_META.name} Organizing Council. All rights reserved.
          </p>
          <p className="max-w-lg sm:text-right">
            Original medieval-fantasy creative direction crafted exclusively for {EVENT_META.name}. Not affiliated with or endorsed by any television series or entertainment franchise.
          </p>
        </div>
      </Container>
    </footer>
  );
}
