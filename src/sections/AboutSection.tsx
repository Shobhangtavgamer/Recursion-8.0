import { useEffect, useRef } from 'react';
import { Cpu, Scale, Users } from 'lucide-react';
import officialInvitationImg from '../assets/images/invitation.webp';
import { Container } from '../components/ui/Container';
import { OrnamentDivider } from '../components/ui/OrnamentDivider';
import { SectionHeader } from '../components/ui/SectionHeader';
import { EVENT_CONFIG } from '../data/event';
import {
  ensureGsapRegistered,
  gsap,
} from '../lib/animations/gsapConfig';
import { useReducedMotion } from '../lib/animations/useReducedMotion';

const CHRONICLE_PILLARS = [
  {
    icon: Cpu,
    title: 'Shipped Code Over Pitch Decks',
    description:
      'Every guild is evaluated on live working prototypes, technical architecture, and real execution within the 24-hour trial.',
  },
  {
    icon: Users,
    title: 'Guided by Faculty & Industry Mentors',
    description:
      'Faculty council members, alumni engineers, and domain specialists mentor teams throughout the hackathon.',
  },
  {
    icon: Scale,
    title: 'Fair Trial by Live Demonstration',
    description:
      'Transparent multi-criteria judging across engineering depth, originality, resilience, and user craft.',
  },
] as const;

const CONFIRMED_HIGHLIGHTS = [
  {
    value: '24h',
    label: 'Hackathon Duration',
    caption: 'Continuous round-the-clock engineering sprint.',
  },
  {
    value: '5–6',
    label: 'March Schedule',
    caption: 'Two days of building, mentorship, and live demos.',
  },
  {
    value: '5',
    label: 'Fantasy Houses',
    caption: 'Distinct technology domains to pledge your guild.',
  },
  {
    value: EVENT_CONFIG.prizePoolDisplay,
    label: 'Official Prize Pool',
    caption: 'Total prize pool featured on the Recursion VIII banner.',
  },
] as const;

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const invitationFrameRef = useRef<HTMLDivElement>(null);
  const invitationImgRef = useRef<HTMLImageElement>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    ensureGsapRegistered();
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      const items = Array.from(
        sectionRef.current?.querySelectorAll<HTMLElement>('[data-about-reveal]') ?? []
      );
      items.forEach((item, idx) => {
        gsap.fromTo(
          item,
          {
            y: 48,
            x: idx < 5 ? -24 : 0,
            opacity: 0.08,
            scale: 0.94,
            rotateX: 6,
            transformPerspective: 1200,
          },
          {
            y: 0,
            x: 0,
            opacity: 1,
            scale: 1,
            rotateX: 0,
            transformPerspective: 1200,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: item,
              start: 'top 94%',
              end: 'top 58%',
              scrub: 0.55,
            },
          }
        );
      });

      // Live scroll-scrubbed golden ornamental borders
      gsap.fromTo(
        '[data-proclamation-rule]',
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: 'none',
          stagger: 0.1,
          scrollTrigger: {
            trigger: invitationFrameRef.current,
            start: 'top 90%',
            end: 'top 52%',
            scrub: 0.5,
          },
        }
      );

      // Live scroll-scrubbed 3D parchment unroll on official invitation.webp
      if (invitationFrameRef.current) {
        gsap.fromTo(
          invitationFrameRef.current,
          {
            clipPath: 'inset(88% 0% 0% 0%)',
            opacity: 0.25,
            y: 56,
            rotateX: 10,
            scale: 0.92,
            transformPerspective: 1300,
          },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            opacity: 1,
            y: 0,
            rotateX: 0,
            scale: 1,
            transformPerspective: 1300,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: invitationFrameRef.current,
              start: 'top 92%',
              end: 'top 38%',
              scrub: 0.65,
            },
          }
        );
      }

      if (invitationImgRef.current) {
        gsap.fromTo(
          invitationImgRef.current,
          { scale: 1.12 },
          {
            scale: 1.0,
            ease: 'none',
            scrollTrigger: {
              trigger: invitationFrameRef.current,
              start: 'top 92%',
              end: 'top 35%',
              scrub: 0.65,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReduced]);

  return (
    <section
      id="about"
      ref={sectionRef}
      aria-labelledby="about-heading"
      className="relative z-10 bg-[#040406]/50 py-[var(--section-py)]"
    >
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left Editorial Chronicle Column */}
          <div className="lg:col-span-6">
            <div data-about-reveal>
              <SectionHeader
                headingId="about-heading"
                eyebrow="Chapter II · The Royal Proclamation"
                title="Twenty-Four Hours of Relentless Engineering"
                subtitle={`Presented by ${EVENT_CONFIG.organizersDisplay} at ${EVENT_CONFIG.institutionName}, ${EVENT_CONFIG.name} (${EVENT_CONFIG.subtitleBadge}) unites ambitious builders on ${EVENT_CONFIG.datesDisplay} to forge working software under pressure.`}
              />
            </div>

            <p
              data-about-reveal
              className="mt-5 text-sm sm:text-[15px] leading-[1.8] text-[#BEB6A7]"
            >
              Structured around five competing realms of technology, every guild enters with an idea, builds from scratch across 24 unbroken hours, and defends its architecture live before judges and mentors.
            </p>

            {/* Three Core Pillars */}
            <ul className="mt-8 space-y-5">
              {CHRONICLE_PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <li
                    key={pillar.title}
                    data-about-reveal
                    className="flex items-start gap-4 border-l border-[#C8A45D]/25 pl-4"
                  >
                    <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[3px] border border-[#C8A45D]/30 bg-[#14161E] text-[#C8A45D]">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-display text-sm sm:text-[15px] font-semibold uppercase tracking-[0.08em] text-[#F2ECE1]">
                        {pillar.title}
                      </h3>
                      <p className="mt-1 text-xs sm:text-sm leading-relaxed text-[#BEB6A7]">
                        {pillar.description}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Right Column: Official Event Invitation (Uncropped Native 760x1088 Ratio) */}
          <div className="lg:col-span-6 flex flex-col items-center">
            <div className="w-full max-w-[440px]">
              {/* Top Animated Golden Ornamental Rule */}
              <div className="mb-3 flex items-center gap-3">
                <span
                  data-proclamation-rule
                  aria-hidden="true"
                  className="h-px flex-1 origin-right bg-gradient-to-l from-[#C8A45D]/70 to-transparent"
                />
                <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#C8A45D]">
                  Official Invitation Scroll
                </span>
                <span
                  data-proclamation-rule
                  aria-hidden="true"
                  className="h-px flex-1 origin-left bg-gradient-to-r from-[#C8A45D]/70 to-transparent"
                />
              </div>

              {/* Parchment Reveal Frame */}
              <div
                ref={invitationFrameRef}
                className="relative rounded-[4px] border border-[#C8A45D]/36 bg-[#0B0B0D] p-2.5 sm:p-3 shadow-[0_30px_75px_rgba(0,0,0,0.82),inset_0_1px_0_rgba(227,197,128,0.18)]"
              >
                {/* Forged Corner Brackets */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-px -left-px h-5 w-5 border-t-2 border-l-2 border-[#E3C580]"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-px -right-px h-5 w-5 border-t-2 border-r-2 border-[#E3C580]"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-px -left-px h-5 w-5 border-b-2 border-l-2 border-[#E3C580]"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-px -right-px h-5 w-5 border-b-2 border-r-2 border-[#E3C580]"
                />

                <figure className="relative overflow-hidden rounded-[2px] bg-[#08080A] aspect-[760/1088]">
                  <img
                    ref={invitationImgRef}
                    src={officialInvitationImg}
                    alt="Official Recursion 8.0 Game of Codes Royal Proclamation invitation from CESS and RGIT CodeCell team for 5–6 March"
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-contain will-change-transform"
                  />
                </figure>
              </div>

              {/* Bottom Animated Golden Ornamental Rule */}
              <div className="mt-3 flex items-center justify-center">
                <span
                  data-proclamation-rule
                  aria-hidden="true"
                  className="h-px w-full origin-center bg-gradient-to-r from-transparent via-[#C8A45D]/50 to-transparent"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Confirmed Key Figures Grid */}
        <div className="mt-14 sm:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {CONFIRMED_HIGHLIGHTS.map((stat) => (
            <div
              key={stat.label}
              data-about-reveal
              className="stone-panel rounded-[4px] p-5 sm:p-6 transition-colors duration-300 hover:border-[#C8A45D]/40"
            >
              <div className="font-display text-3xl sm:text-4xl font-bold tracking-[0.04em] text-gold-gradient tabular-nums">
                {stat.value}
              </div>
              <div className="mt-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#F2ECE1]">
                {stat.label}
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[#857F75]">
                {stat.caption}
              </p>
            </div>
          ))}
        </div>

        <OrnamentDivider className="mt-16 sm:mt-20" />
      </Container>
    </section>
  );
}
