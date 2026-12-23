import { useRef } from 'react';
import { ArrowUp, MapPin, Phone, Shield } from 'lucide-react';
import codecellLogoImg from '../../assets/images/rgit_codecell_logo.webp';
import { EVENT_CONFIG, NAV_LINKS, ORGANIZER_CONTACTS } from '../../data/event';
import { HOUSE_TRACKS } from '../../data/tracks';
import { useChapterReveal } from '../../lib/animations/scrollEffects';
import type { HouseSigilId } from '../../types/hackathon';

interface FooterProps {
  onOpenRegister: (preferredHouse?: HouseSigilId) => void;
}

const FOOTER_NAV_ITEMS = [
  ...NAV_LINKS,
  { id: 'sponsors', label: 'Royal Alliance', href: '#sponsors' },
  { id: 'faq', label: 'FAQ', href: '#faq' },
];

export function Footer({ onOpenRegister }: FooterProps) {
  const footerRef = useRef<HTMLElement>(null);
  useChapterReveal(footerRef, {
    selector: '[data-footer-reveal]',
    ruleSelector: '[data-footer-rule]',
    stagger: 0.06,
  });

  return (
    <footer
      id="site-footer"
      ref={footerRef}
      aria-label="Site footer"
      className="relative z-10 overflow-hidden border-t border-white/[0.08] bg-[radial-gradient(ellipse_at_top,#101016_0%,#08080c_42%,#050505_100%)] text-[#B8B8B8]"
    >
      {/* Subtle Top Metallic Hairline */}
      <div
        data-footer-rule
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px origin-center bg-gradient-to-r from-transparent via-white/35 to-transparent will-change-transform"
      />

      {/* Monumental Faint "VIII" Watermark Behind Centerpiece */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute left-1/2 top-2 -translate-x-1/2 font-display font-black leading-none tracking-[0.2em] text-[clamp(5.5rem,16vw,10rem)] text-white/[0.032]"
      >
        VIII
      </div>

      {/* Wide Open Full-Width Layout (No Outer Box, No Vertical Dividers) */}
      <div className="relative mx-auto w-full max-w-[1400px] px-5 sm:px-8 lg:px-12 py-10 sm:py-12">
        {/* 1. Open Centered Branding Header */}
        <div
          data-footer-reveal
          className="relative flex flex-col items-center text-center"
        >
          <a
            href="#top"
            className="inline-flex flex-col items-center gap-2 text-[#D4D4D4] transition-opacity hover:opacity-90"
          >
            <img
              src={codecellLogoImg}
              alt="RGIT CodeCell"
              loading="lazy"
              decoding="async"
              className="h-11 sm:h-12 w-auto object-contain select-none invert mix-blend-screen"
            />
            <span className="font-mono text-[10px] uppercase tracking-[0.26em]">
              Edition VIII · {EVENT_CONFIG.datesDisplay} · {EVENT_CONFIG.durationDisplay}
            </span>
          </a>

          <h2 className="mt-2.5 font-display font-black uppercase tracking-[0.12em] leading-none text-[clamp(1.85rem,4.2vw,3rem)] bg-gradient-to-b from-white via-[#E5E5E5] to-[#8F8F8F] bg-clip-text text-transparent">
            RECURSION 8.0
          </h2>

          <p className="mt-2 font-editorial italic text-base sm:text-lg text-[#D4D4D4]">
            &ldquo;{EVENT_CONFIG.tagline}&rdquo;
          </p>

          <p className="mt-1 inline-flex items-center justify-center gap-1.5 text-xs text-[#8A8A8A]">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-[#BDBDBD]" aria-hidden="true" />
            <span>
              {EVENT_CONFIG.organizersDisplay} · {EVENT_CONFIG.institutionName}
            </span>
          </p>
        </div>

        {/* 2. Open Wide Horizontal Grid — Navigation, Five Kingdoms & Minimal Council Leads */}
        <div
          data-footer-reveal
          className="relative mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start"
        >
          {/* Left: Open Navigation Pills + Five Kingdoms Accent Pills */}
          <div className="lg:col-span-6 space-y-5">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#7A7A7A]">
                Navigation
              </p>
              <nav
                aria-label="Footer navigation"
                className="mt-2.5 flex flex-wrap gap-2"
              >
                {FOOTER_NAV_ITEMS.map((link) => (
                  <a
                    key={link.id}
                    href={link.href}
                    className="rounded-full border border-white/[0.09] bg-white/[0.025] px-3.5 py-1 text-xs font-medium text-[#C4C4C4] transition-all duration-200 hover:border-white/35 hover:bg-white/[0.07] hover:text-white"
                  >
                    {link.label}
                  </a>
                ))}
              </nav>
            </div>

            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#7A7A7A]">
                The Five Kingdoms
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {HOUSE_TRACKS.map((house) => (
                  <button
                    key={house.id}
                    type="button"
                    onClick={() => onOpenRegister(house.id)}
                    style={{ borderLeftColor: house.accentHex }}
                    className="group inline-flex items-center gap-1.5 rounded-[4px] border border-white/[0.07] border-l-2 bg-white/[0.02] px-3 py-1.5 text-left transition-all duration-200 hover:border-white/25 hover:bg-white/[0.06] cursor-pointer"
                  >
                    <span className="font-display text-[11px] font-semibold uppercase tracking-[0.05em] text-[#F0F0F0] group-hover:text-white">
                      {house.houseName}
                    </span>
                    <span
                      className="font-mono text-[9px] uppercase"
                      style={{ color: house.accentHex }}
                    >
                      · {house.realmTitle.split('–')[0].split('&')[0].trim()}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Open Minimal Council Leads Grid (No Nested Heavy Boxes) */}
          <div className="lg:col-span-6">
            <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#7A7A7A]">
              Council Leads
            </p>
            <ul className="mt-2.5 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5">
              {ORGANIZER_CONTACTS.map((contact) => (
                <li
                  key={contact.phone}
                  className="flex items-center justify-between gap-3 py-1.5 border-b border-white/[0.06]"
                >
                  <div className="min-w-0">
                    <div className="text-xs font-medium text-[#F5F5F5] leading-snug truncate">
                      {contact.name}
                    </div>
                    <div className="text-[11px] text-[#8A8A8A] leading-snug">
                      {contact.role}
                    </div>
                  </div>
                  <a
                    href={`tel:${contact.phone}`}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.1] bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] tabular-nums text-[#D4D4D4] transition-all hover:border-white/40 hover:bg-white/10 hover:text-white shrink-0"
                  >
                    <Phone className="h-3 w-3 text-[#A3A3A3] shrink-0" aria-hidden="true" />
                    <span>{contact.phone}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* 3. Open Bottom Bar */}
        <div
          data-footer-reveal
          className="relative mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/[0.08] pt-5"
        >
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3">
            <button
              type="button"
              onClick={() => onOpenRegister()}
              className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/[0.06] px-4 py-1.5 font-display text-[11px] font-semibold uppercase tracking-[0.14em] text-white transition-all hover:border-white/55 hover:bg-white/12 cursor-pointer"
            >
              <Shield className="h-3.5 w-3.5 text-[#D4D4D4]" aria-hidden="true" />
              Register Now
            </button>

            <a
              href="#top"
              aria-label="Back to top"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.1] bg-white/[0.02] px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#A3A3A3] transition-colors hover:border-white/35 hover:text-white"
            >
              <span>Back to Top</span>
              <ArrowUp className="h-3 w-3" aria-hidden="true" />
            </a>
          </div>

          <p className="text-center sm:text-right text-[11px] leading-relaxed text-[#7A7A7A]">
            {EVENT_CONFIG.name} · {EVENT_CONFIG.organizersDisplay}, {EVENT_CONFIG.institutionName}. Original dark-fantasy creative direction.
          </p>
        </div>
      </div>
    </footer>
  );
}
