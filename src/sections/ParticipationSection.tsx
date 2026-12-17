import { useEffect, useRef } from 'react';
import { ArrowRight, CheckCircle2, Scroll } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Container } from '../components/ui/Container';
import { OrnamentDivider } from '../components/ui/OrnamentDivider';
import { SectionHeader } from '../components/ui/SectionHeader';
import { CHARTER_RULES, PARTICIPATION_STEPS } from '../data/participation';
import {
  GSAP_EASE,
  SCROLL_DEFAULTS,
  ensureGsapRegistered,
  gsap,
} from '../lib/animations/gsapConfig';
import { useReducedMotion } from '../lib/animations/useReducedMotion';

interface ParticipationSectionProps {
  onOpenRegister: () => void;
}

export function ParticipationSection({ onOpenRegister }: ParticipationSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const connectorRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    ensureGsapRegistered();
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      if (connectorRef.current) {
        gsap.fromTo(
          connectorRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 1.05,
            ease: GSAP_EASE.sovereign,
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 76%',
              once: true,
            },
          }
        );
      }

      gsap.fromTo(
        '[data-participate-reveal]',
        { y: 22, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.72,
          stagger: 0.1,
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

  return (
    <section
      id="participate"
      ref={sectionRef}
      aria-labelledby="participate-heading"
      className="relative bg-[#0A0B0F] grain-overlay py-[var(--section-py)]"
    >
      <Container>
        <div data-participate-reveal>
          <SectionHeader
            headingId="participate-heading"
            eyebrow="V · Swear the Oath"
            title="How to Enter the Citadel"
            subtitle="From guild formation to final live pitch, the path into Recursion 8.0 is deliberate, fair, and open to every builder ready to ship."
          />
        </div>

        {/* 4-Step Progressive Journey */}
        <div className="relative mt-12 sm:mt-14">
          {/* Desktop Connecting Gold Rule */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-[34px] left-[8%] right-[8%] h-px bg-[#C8A45D]/14"
          >
            <div
              ref={connectorRef}
              className="h-full w-full origin-left bg-gradient-to-r from-[#C8A45D]/70 via-[#E3C580] to-[#8F1D24]/80 will-change-transform"
            />
          </div>

          <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {PARTICIPATION_STEPS.map((step) => (
              <li
                key={step.numeral}
                data-participate-reveal
                className="stone-panel relative flex flex-col justify-between rounded-[4px] p-6 transition-all duration-300 hover:border-[#C8A45D]/45 hover:-translate-y-0.5"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-[3px] border border-[#C8A45D]/50 bg-[#070709] font-display text-lg font-semibold text-[#E3C580] shadow-[0_0_20px_rgba(200,164,93,0.12)]">
                      {step.numeral}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#857F75]">
                      {step.subtitle}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-lg font-semibold uppercase tracking-[0.06em] text-[#F2ECE1]">
                    {step.title}
                  </h3>

                  <p className="mt-2.5 text-xs sm:text-sm leading-[1.7] text-[#BEB6A7]">
                    {step.description}
                  </p>
                </div>

                <div className="mt-5 border-t border-[#C8A45D]/14 pt-3.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#C8A45D]">
                  {step.metric}
                </div>
              </li>
            ))}
          </ol>
        </div>

        {/* Charter & Eligibility Callout */}
        <div
          data-participate-reveal
          className="mt-8 sm:mt-10 rounded-[4px] border border-[#C8A45D]/26 bg-gradient-to-r from-[#13151D] via-[#0F1117] to-[#141013] p-6 sm:p-8"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#E3C580]">
                <Scroll className="h-3.5 w-3.5 text-[#C8A45D]" aria-hidden="true" />
                <span>The Citadel Charter & Eligibility</span>
              </div>

              <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {CHARTER_RULES.map((rule) => (
                  <li
                    key={rule}
                    className="flex items-start gap-2.5 text-xs sm:text-sm leading-relaxed text-[#BEB6A7]"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#C8A45D]"
                      aria-hidden="true"
                    />
                    <span>{rule}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-4 flex lg:justify-end">
              <Button
                variant="primary"
                size="lg"
                onClick={onOpenRegister}
                className="w-full sm:w-auto"
              >
                <span>Begin Application</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </div>
        </div>

        <OrnamentDivider className="mt-16 sm:mt-20" />
      </Container>
    </section>
  );
}
