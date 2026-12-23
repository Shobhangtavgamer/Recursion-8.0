import { useEffect, useRef } from 'react';
import { ArrowRight, CheckCircle2, Scroll } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Container } from '../components/ui/Container';
import { OrnamentDivider } from '../components/ui/OrnamentDivider';
import { SectionHeader } from '../components/ui/SectionHeader';
import { CHARTER_RULES, PARTICIPATION_STEPS } from '../data/participation';
import {
  ensureGsapRegistered,
  gsap,
} from '../lib/animations/gsapConfig';
import { useChapterReveal } from '../lib/animations/scrollEffects';
import { useReducedMotion } from '../lib/animations/useReducedMotion';

interface ParticipationSectionProps {
  onOpenRegister: () => void;
}

export function ParticipationSection({ onOpenRegister }: ParticipationSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const connectorRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  useChapterReveal(sectionRef, { selector: '[data-participate-reveal]', stagger: 0.1 });

  useEffect(() => {
    ensureGsapRegistered();
    if (prefersReduced || !sectionRef.current || !connectorRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        connectorRef.current,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            end: 'top 35%',
            scrub: 0.5,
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
      className="relative z-10 bg-[#080808]/84 py-[var(--section-py)]"
    >
      <Container>
        <div data-participate-reveal>
          <SectionHeader
            headingId="participate-heading"
            eyebrow="Chapter VI · The Gathering"
            title="How to Enter the Citadel"
            subtitle="From guild formation to final live pitch, the path into Recursion 8.0 is deliberate, fair, and open to every builder ready to ship."
          />
        </div>

        {/* 4-Step Progressive Journey */}
        <div className="relative mt-12 sm:mt-14">
          {/* Desktop Connecting Silver Rule */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-[34px] left-[8%] right-[8%] h-px bg-white/14"
          >
            <div
              ref={connectorRef}
              className="h-full w-full origin-left bg-gradient-to-r from-white/75 via-[#BDBDBD] to-white/40 will-change-transform"
            />
          </div>

          <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {PARTICIPATION_STEPS.map((step) => (
              <li
                key={step.numeral}
                data-participate-reveal
                className="stone-panel relative flex flex-col justify-between rounded-[4px] p-6 transition-all duration-300 hover:border-white/30 hover:-translate-y-0.5"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-[3px] border border-white/25 bg-[#080808] font-display text-lg font-semibold text-[#F5F5F5] shadow-[0_0_20px_rgba(0,0,0,0.65)]">
                      {step.numeral}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#8A8A8A]">
                      {step.subtitle}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-lg font-semibold uppercase tracking-[0.06em] text-[#F5F5F5]">
                    {step.title}
                  </h3>

                  <p className="mt-2.5 text-xs sm:text-sm leading-[1.7] text-[#A3A3A3]">
                    {step.description}
                  </p>
                </div>

                <div className="mt-5 border-t border-white/12 pt-3.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#D4D4D4]">
                  {step.metric}
                </div>
              </li>
            ))}
          </ol>
        </div>

        {/* Charter & Eligibility Callout */}
        <div
          data-participate-reveal
          className="mt-8 sm:mt-10 rounded-[4px] border border-white/18 bg-gradient-to-r from-[#141414] via-[#0C0C0C] to-[#161616] p-6 sm:p-8"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#E5E5E5]">
                <Scroll className="h-3.5 w-3.5 text-[#D4D4D4]" aria-hidden="true" />
                <span>The Citadel Charter & Eligibility</span>
              </div>

              <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {CHARTER_RULES.map((rule) => (
                  <li
                    key={rule}
                    className="flex items-start gap-2.5 text-xs sm:text-sm leading-relaxed text-[#B8B8B8]"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#D4D4D4]"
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
