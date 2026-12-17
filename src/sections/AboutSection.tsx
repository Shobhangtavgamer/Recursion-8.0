import { useEffect, useRef } from 'react';
import { Cpu, Scale, Users } from 'lucide-react';
import warTableImg from '../assets/images/about-war-table.jpg';
import { Container } from '../components/ui/Container';
import { OrnamentDivider } from '../components/ui/OrnamentDivider';
import { SectionHeader } from '../components/ui/SectionHeader';
import { ABOUT_STATS } from '../data/event';
import {
  GSAP_EASE,
  SCROLL_DEFAULTS,
  ensureGsapRegistered,
  gsap,
} from '../lib/animations/gsapConfig';
import { useReducedMotion } from '../lib/animations/useReducedMotion';

const CHRONICLE_PILLARS = [
  {
    icon: Cpu,
    title: 'Shipped Systems Over Slides',
    description:
      'Every guild is judged on live architecture, engineering depth, and real user craft—never vaporware pitch decks.',
  },
  {
    icon: Users,
    title: 'Council of Industry Masters',
    description:
      'Principal engineers, founders, and security architects walk the floor through the night to sharpen your design.',
  },
  {
    icon: Scale,
    title: 'Transparent Trial by Demo',
    description:
      'Multi-stage technical evaluation with standardized rubrics across innovation, execution, resilience, and presentation.',
  },
] as const;

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    ensureGsapRegistered();
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-about-reveal]',
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.78,
          stagger: 0.1,
          ease: GSAP_EASE.sovereign,
          clearProps: 'transform',
          scrollTrigger: {
            trigger: sectionRef.current,
            ...SCROLL_DEFAULTS,
          },
        }
      );

      // Subtle number count-up on stat monoliths
      const statNodes = sectionRef.current?.querySelectorAll<HTMLElement>('[data-stat-value]');
      statNodes?.forEach((node) => {
        const target = Number(node.dataset.statValue ?? '0');
        const counter = { value: 0 };
        gsap.to(counter, {
          value: target,
          duration: 1.25,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: node,
            start: 'top 90%',
            once: true,
          },
          onUpdate: () => {
            node.textContent = String(Math.round(counter.value));
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReduced]);

  return (
    <section
      id="about"
      ref={sectionRef}
      aria-labelledby="about-heading"
      className="relative bg-[#0A0B0F] grain-overlay py-[var(--section-py)]"
    >
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Editorial Narrative Column */}
          <div className="lg:col-span-6">
            <div data-about-reveal>
              <SectionHeader
                headingId="about-heading"
                eyebrow="I · The Chronicle"
                title="Built for Builders Who Refuse Ordinary"
                subtitle="Recursion 8.0 convenes the sharpest collegiate and independent technologists for thirty-six relentless hours inside the Citadel—where raw prototypes are tempered into enduring software."
              />
            </div>

            <p
              data-about-reveal
              className="mt-5 text-sm sm:text-[15px] leading-[1.8] text-[#BEB6A7]"
            >
              Unlike sprawling generic hackathons, Recursion 8.0 is structured as an alliance of five distinct Houses. Each House carries its own technical frontier, dedicated domain mentors, and sovereign bounty—culminating in a live grand hall defense before our final Council.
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

          {/* Framed War-Table Visual Plate */}
          <div data-about-reveal className="lg:col-span-6">
            <div className="relative rounded-[4px] border border-[#C8A45D]/28 bg-[#12141B] p-2.5 sm:p-3 shadow-[0_28px_70px_rgba(0,0,0,0.72)]">
              {/* Architectural Corner Brackets */}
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

              <figure className="relative overflow-hidden rounded-[2px]">
                <img
                  src={warTableImg}
                  alt="Obsidian strategy table inside a vaulted stone chamber featuring a gilded brass astrolabe and geometric map lines"
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/3] w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070709]/88 via-transparent to-[#070709]/20"
                />
                <figcaption className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-4 border-t border-[#C8A45D]/20 bg-[#070709]/78 px-4 py-3 backdrop-blur-sm">
                  <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-[#E3C580]">
                    The Strategy Chamber
                  </span>
                  <span className="font-editorial italic text-xs sm:text-sm text-[#BEB6A7]">
                    Precision forged under pressure
                  </span>
                </figcaption>
              </figure>
            </div>
          </div>
        </div>

        {/* Stat Monoliths */}
        <div className="mt-14 sm:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {ABOUT_STATS.map((stat) => (
            <div
              key={stat.id}
              data-about-reveal
              className="stone-panel rounded-[4px] p-5 sm:p-6 transition-colors duration-300 hover:border-[#C8A45D]/40"
            >
              <div className="font-display text-3xl sm:text-4xl font-bold tracking-[0.04em] text-gold-gradient tabular-nums">
                {stat.prefix ?? ''}
                <span data-stat-value={stat.value}>{stat.value}</span>
                {stat.suffix ?? ''}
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
