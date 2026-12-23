import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Calendar, Clock, ScrollText } from 'lucide-react';
import { Container } from '../components/ui/Container';
import { EVENT_CONFIG } from '../data/event';
import {
  GSAP_EASE,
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
  return {
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
    expired: false,
  };
}

function pad(value: number): string {
  return String(value).padStart(2, '0');
}

export function AnnouncementStrip({ onOpenRegister }: AnnouncementStripProps) {
  const stripRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();
  const countdownIso = EVENT_CONFIG.countdownTargetIso;

  const [remaining, setRemaining] = useState<TimeRemaining | null>(() =>
    countdownIso ? calculateRemaining(countdownIso) : null
  );

  useEffect(() => {
    if (!countdownIso) return;
    const timer = window.setInterval(() => {
      setRemaining(calculateRemaining(countdownIso));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [countdownIso]);

  useEffect(() => {
    ensureGsapRegistered();
    if (prefersReduced || !stripRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-strip-item]',
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.08,
          ease: GSAP_EASE.sovereign,
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: stripRef.current,
            start: 'top 95%',
            once: true,
          },
        }
      );
    }, stripRef);

    return () => ctx.revert();
  }, [prefersReduced]);

  return (
    <section
      id="announcement"
      ref={stripRef}
      aria-label="Event announcement"
      className="relative z-10 overflow-hidden border-y border-white/12 bg-[#0A0A0A]/90 backdrop-blur-md"
    >
      {/* Subtle Obsidian Gradient Wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-white/[0.04] via-white/[0.015] to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-white/40 via-white/20 to-transparent"
      />

      <Container className="relative py-5 sm:py-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 lg:gap-8">
          {/* Official Royal Decree */}
          <div data-strip-item className="flex items-start sm:items-center gap-3.5 max-w-2xl">
            <span className="mt-0.5 sm:mt-0 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[3px] border border-white/22 bg-[#141414] text-[#E5E5E5]">
              <ScrollText className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.22em] text-[#E5E5E5]">
                  Royal Decree · {EVENT_CONFIG.romanTitle}
                </span>
                <span className="text-[#737373]" aria-hidden="true">
                  •
                </span>
                <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.16em] text-[#A3A3A3]">
                  {EVENT_CONFIG.registrationDeadlineDisplay
                    ? `Closes ${EVENT_CONFIG.registrationDeadlineDisplay}`
                    : `${EVENT_CONFIG.datesDisplay} · ${EVENT_CONFIG.durationDisplay}`}
                </span>
              </div>
              <p className="mt-1 text-xs sm:text-sm leading-relaxed text-[#E5E5E5]">
                {EVENT_CONFIG.organizersDisplay} invites builders across realms to compete for the{' '}
                <span className="text-white font-semibold">{EVENT_CONFIG.prizePoolDisplay}</span>{' '}
                prize pool at {EVENT_CONFIG.institutionName}.
              </p>
            </div>
          </div>

          {/* Right Slot: Optional Configured Countdown OR Confirmed Schedule Pills + CTA */}
          <div
            data-strip-item
            className="flex flex-wrap items-center justify-between lg:justify-end gap-3.5 sm:gap-5"
          >
            {remaining && !remaining.expired ? (
              <div
                aria-label={`Countdown: ${remaining.days} days, ${remaining.hours} hours, ${remaining.minutes} minutes`}
                className="flex items-center gap-1.5 sm:gap-2"
              >
                {[
                  { label: 'Days', value: pad(remaining.days) },
                  { label: 'Hrs', value: pad(remaining.hours) },
                  { label: 'Min', value: pad(remaining.minutes) },
                  { label: 'Sec', value: pad(remaining.seconds) },
                ].map((unit) => (
                  <div
                    key={unit.label}
                    className="flex min-w-[52px] flex-col items-center rounded-[3px] border border-white/16 bg-[#141414] px-2 py-1.5"
                  >
                    <span className="font-mono text-sm font-medium tabular-nums leading-none text-[#F5F5F5]">
                      {unit.value}
                    </span>
                    <span className="mt-1 font-mono text-[9px] uppercase tracking-[0.18em] text-[#8A8A8A]">
                      {unit.label}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-[3px] border border-white/18 bg-[#141414] px-3 py-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#F5F5F5]">
                  <Calendar className="h-3.5 w-3.5 text-[#D4D4D4]" aria-hidden="true" />
                  {EVENT_CONFIG.datesDisplay}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-[3px] border border-white/18 bg-[#141414] px-3 py-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#D4D4D4]">
                  <Clock className="h-3.5 w-3.5 text-[#A3A3A3]" aria-hidden="true" />
                  {EVENT_CONFIG.durationHours} Hours
                </span>
              </div>
            )}

            <button
              type="button"
              onClick={onOpenRegister}
              className="group inline-flex items-center gap-2 rounded-[3px] border border-white/30 bg-[#141414]/95 px-4 py-2.5 font-display text-[11px] sm:text-xs font-semibold uppercase tracking-[0.16em] text-[#F5F5F5] transition-all duration-300 hover:border-white/60 hover:bg-[#1E1E1E] hover:text-white cursor-pointer"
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
