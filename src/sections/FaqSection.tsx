import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Mail, MessageSquare, Phone, Plus } from 'lucide-react';
import { Container } from '../components/ui/Container';
import { SectionHeader } from '../components/ui/SectionHeader';
import { EVENT_CONFIG, ORGANIZER_CONTACTS } from '../data/event';
import { FAQ_CATEGORIES, FAQ_ITEMS } from '../data/faq';
import {
  GSAP_EASE,
  SCROLL_DEFAULTS,
  ensureGsapRegistered,
  gsap,
} from '../lib/animations/gsapConfig';
import { SOVEREIGN_EASE } from '../lib/animations/motionVariants';
import { useReducedMotion } from '../lib/animations/useReducedMotion';
import type { FaqCategory } from '../types/hackathon';

export function FaqSection() {
  const [activeCategory, setActiveCategory] = useState<FaqCategory>('All');
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  const filteredItems =
    activeCategory === 'All'
      ? FAQ_ITEMS
      : FAQ_ITEMS.filter((item) => item.category === activeCategory);

  useEffect(() => {
    ensureGsapRegistered();
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-faq-reveal]',
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.07,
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

  const handleCategoryChange = (category: FaqCategory) => {
    setActiveCategory(category);
    const nextList =
      category === 'All'
        ? FAQ_ITEMS
        : FAQ_ITEMS.filter((item) => item.category === category);
    setOpenId(nextList[0]?.id ?? null);
  };

  return (
    <section
      id="faq"
      ref={sectionRef}
      aria-labelledby="faq-heading"
      className="relative bg-[#0A0B0F] grain-overlay py-[var(--section-py)]"
    >
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Sticky Header + Category Filters + Direct Support */}
          <div className="lg:col-span-4 lg:sticky lg:top-[104px]">
            <div data-faq-reveal>
              <SectionHeader
                headingId="faq-heading"
                eyebrow="VII · Archive Counsel"
                title="Frequently Asked Questions"
                subtitle="Clear answers on eligibility, logistics, House switching, and intellectual property before you swear your oath."
              />
            </div>

            {/* Category Filter Pills */}
            <div
              data-faq-reveal
              role="group"
              aria-label="Filter FAQ by category"
              className="mt-7 flex flex-wrap gap-2"
            >
              {FAQ_CATEGORIES.map((category) => {
                const isSelected = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => handleCategoryChange(category)}
                    className={`rounded-[3px] px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.15em] transition-all duration-200 cursor-pointer ${
                      isSelected
                        ? 'border border-[#E3C580]/70 bg-[#C8A45D]/18 text-[#E3C580]'
                        : 'border border-[#C8A45D]/18 bg-[#12141B] text-[#857F75] hover:border-[#C8A45D]/40 hover:text-[#F2ECE1]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            {/* Direct Envoy Support Box (Official Banner Contacts) */}
            <div
              data-faq-reveal
              className="mt-8 stone-panel rounded-[4px] p-5"
            >
              <div className="flex items-center gap-2.5 text-[#E3C580]">
                <MessageSquare className="h-4 w-4 text-[#C8A45D]" aria-hidden="true" />
                <span className="font-display text-xs font-semibold uppercase tracking-[0.14em]">
                  Organizing Council Contacts
                </span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[#BEB6A7]">
                Reach the {EVENT_CONFIG.organizersDisplay} leads directly for team or event queries.
              </p>
              <ul className="mt-4 space-y-2.5 border-t border-[#C8A45D]/14 pt-3.5">
                {ORGANIZER_CONTACTS.slice(0, 3).map((contact) => (
                  <li
                    key={contact.phone}
                    className="flex items-center justify-between gap-2 text-xs"
                  >
                    <span className="text-[#F2ECE1]">
                      {contact.name}{' '}
                      <span className="text-[#857F75]">({contact.role})</span>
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
              {EVENT_CONFIG.contactEmail && (
                <a
                  href={`mailto:${EVENT_CONFIG.contactEmail}`}
                  className="mt-4 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#E3C580] hover:underline"
                >
                  <Mail className="h-3.5 w-3.5 text-[#C8A45D]" aria-hidden="true" />
                  {EVENT_CONFIG.contactEmail}
                </a>
              )}
            </div>
          </div>

          {/* Right Accessible Accordion List */}
          <div className="lg:col-span-8 space-y-3">
            {filteredItems.map((item) => {
              const isOpen = openId === item.id;
              const panelId = `faq-panel-${item.id}`;
              const triggerId = `faq-trigger-${item.id}`;

              return (
                <div
                  key={item.id}
                  data-faq-reveal
                  className={`rounded-[4px] border transition-colors duration-300 ${
                    isOpen
                      ? 'border-[#C8A45D]/48 bg-[#14161F] shadow-[0_14px_36px_rgba(0,0,0,0.45)]'
                      : 'border-[#C8A45D]/16 bg-[#0F1016]/90 hover:border-[#C8A45D]/34'
                  }`}
                >
                  <h3>
                    <button
                      id={triggerId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenId(isOpen ? null : item.id)}
                      className="flex w-full items-center justify-between gap-4 px-5 py-5 sm:px-6 text-left cursor-pointer"
                    >
                      <div className="flex flex-col gap-1">
                        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#857F75]">
                          {item.category}
                        </span>
                        <span
                          className={`font-display text-sm sm:text-base font-medium tracking-[0.03em] transition-colors ${
                            isOpen ? 'text-[#E3C580]' : 'text-[#F2ECE1]'
                          }`}
                        >
                          {item.question}
                        </span>
                      </div>

                      <span
                        aria-hidden="true"
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-[2px] border transition-all duration-300 ${
                          isOpen
                            ? 'border-[#E3C580]/55 bg-[#C8A45D]/15 text-[#E3C580] rotate-45'
                            : 'border-[#C8A45D]/20 bg-[#090A0E] text-[#BEB6A7]'
                        }`}
                      >
                        <Plus className="h-4 w-4" />
                      </span>
                    </button>
                  </h3>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        role="region"
                        aria-labelledby={triggerId}
                        initial={prefersReduced ? false : { height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={prefersReduced ? { opacity: 0 } : { height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: SOVEREIGN_EASE }}
                        className="overflow-hidden"
                      >
                        <div className="border-t border-[#C8A45D]/14 px-5 pt-4 pb-5 sm:px-6 text-sm leading-[1.75] text-[#BEB6A7]">
                          {item.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
