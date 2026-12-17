import { useEffect, useRef, useState } from 'react';
import { ArrowRight, ScrollText } from 'lucide-react';
import { Container } from '../components/ui/Container';
import { EVENT_META } from '../data/event';
import {
  GSAP_EASE,
  SCROLL_DEFAULTS,
  ensureGsapRegistered,
  gsap,
} from '../lib/animations/gsapConfig';
import { useReducedMotion } from '../lib/animations/useReducedMotion';

interface AnnouncementStripProps {
  onOpenRegister: () => void;
}

interface TimeRemaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  expired: boolean;
}

function calculateRemaining(targetIso: string): TimeRemaining {
  const diff = new Date(targetIso).getTime() - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, expired: true };
  }

  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return { days, hours, minutes, seconds, expired: false };
}

function pad(value: number): string {
  return String(value).padStart(2, '0');
}

export function AnnouncementStrip({ onOpenRegister }: AnnouncementStripProps) {
  const stripRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();
  const [remaining, setRemaining] = useState<TimeRemaining>(() =>
    calculateRemaining(EVENT_META.startIso)
  );

  useEffect(() => {
    const timer = window.setInterval(() => {
      setRemaining(calculateRemaining(EVENT_META.startIso));
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    ensureGsapRegistered();
    if (prefersReduced || !stripRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-strip-item]',
        { y: 14, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.08,
          ease: GSAP_EASE.sovereign,
          clearProps: 'transform',
          scrollTrigger: {
            trigger: stripRef.current,
            ...SCROLL_DEFAULTS,
          },
        }
      );
    }, stripRef);

    return () => ctx.revert();
  }, [prefersReduced]);

  const timeUnits = [
    { label: 'Days', value: pad(remaining.days) },
    { label: 'Hrs', value: pad(remaining.hours) },
    { label: 'Min', value: pad(remaining.minutes) },
    { label: 'Sec', value: pad(remaining.seconds) },
  ];

  return (
    <section
      id="announcement"
      ref={stripRef}
      aria-label="Event announcement and countdown"
      className="relative overflow-hidden border-y border-[#C8A45D]/22 bg-[#0B0C10]"
    >
      {/* Subtle Royal Crimson Accent Wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-[#8F1D24]/24 via-[#8F1D24]/8 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-[#8F1D24]/80 via-[#C8A45D]/55 to-transparent"
      />

      <Container className="relative py-5 sm:py-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 lg:gap-8">
          {/* Decree Notice */}
          <div data-strip-item className="flex items-start sm:items-center gap-3.5 max-w-xl">
            <span className="mt-0.5 sm:mt-0 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[3px] border border-[#8F1D24]/60 bg-[#8F1D24]/22 text-[#E3C580]">
              <ScrollText className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.22em] text-[#E3C580]">
                  Royal Decree · Phase I Live
                </span>
                <span className="text-[#7E6638]" aria-hidden="true">
                  •
                </span>
                <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.16em] text-[#BEB6A7]">
                  Closes {EVENT_META.registrationDeadlineDisplay}
                </span>
              </div>
              <p className="mt-1 text-xs sm:text-sm leading-relaxed text-[#F2ECE1]">
                Shortlisted Guilds gain early access to House problem briefs, cloud grants, and mentor council office hours.
              </p>
            </div>
          </div>

          {/* Live Countdown + Quick Action */}
          <div
            data-strip-item
            className="flex flex-wrap items-center justify-between lg:justify-end gap-4 sm:gap-6"
          >
            {remaining.expired ? (
              <span className="rounded-[3px] border border-[#C8A45D]/40 bg-[#161820] px-3.5 py-2 font-mono text-xs uppercase tracking-[0.2em] text-[#E3C580]">
                The Citadel Gates Are Open
              </span>
            ) : (
              <div
                aria-label={`Countdown to event start: ${remaining.days} days, ${remaining.hours} hours, ${remaining.minutes} minutes`}
                className="flex items-center gap-1.5 sm:gap-2"
              >
                {timeUnits.map((unit) => (
                  <div
                    key={unit.label}
                    className="flex min-w-[52px] sm:min-w-[58px] flex-col items-center rounded-[3px] border border-[#C8A45D]/20 bg-[#13151D] px-2 py-1.5 shadow-[inset_0_1px_0_rgba(227,197,128,0.08)]"
                  >
                    <span className="font-mono text-sm sm:text-base font-medium tabular-nums leading-none text-[#F2ECE1]">
                      {unit.value}
                    </span>
                    <span className="mt-1 font-mono text-[9px] uppercase tracking-[0.18em] text-[#857F75]">
                      {unit.label}
                    </span>
                  </div>
                ))}
              </div>
            )}

            <button
              type="button"
              onClick={onOpenRegister}
              className="group inline-flex items-center gap-2 rounded-[3px] border border-[#C8A45D]/40 bg-[#161820]/90 px-4 py-2.5 font-display text-[11px] sm:text-xs font-semibold uppercase tracking-[0.16em] text-[#E3C580] transition-all duration-300 hover:border-[#E3C580] hover:bg-[#1E212C] cursor-pointer"
            >
              <span>Lock Your Guild</span>
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </button>
          </div>
        </div>
      </Container>
    </section>
  );
}
