import { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Mail, MessageSquare, Phone, Plus } from 'lucide-react';
import { Container } from '../components/ui/Container';
import { SectionHeader } from '../components/ui/SectionHeader';
import { EVENT_CONFIG, ORGANIZER_CONTACTS } from '../data/event';
import { FAQ_CATEGORIES, FAQ_ITEMS } from '../data/faq';
import { useChapterReveal } from '../lib/animations/scrollEffects';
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

  useChapterReveal(sectionRef, { selector: '[data-faq-reveal]', stagger: 0.07 });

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
      className="relative z-10 bg-[#080808]/84 py-[var(--section-py)]"
    >
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Sticky Header + Category Filters + Direct Support */}
          <div className="lg:col-span-4 lg:sticky lg:top-[104px]">
            <div data-faq-reveal>
              <SectionHeader
                headingId="faq-heading"
                eyebrow="Archive Counsel"
                title="Frequently Asked Questions"
                subtitle="Clear answers on eligibility, logistics, Kingdom tracks, and intellectual property before you swear your oath."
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
                        ? 'border border-white/55 bg-white/14 text-[#F5F5F5]'
                        : 'border border-white/14 bg-[#121212] text-[#8A8A8A] hover:border-white/35 hover:text-[#F5F5F5]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            {/* Direct Envoy Support Box (Official Banner Contacts — cleanly aligned on mobile) */}
            <div
              data-faq-reveal
              className="mt-8 stone-panel rounded-[4px] p-5"
            >
              <div className="flex items-center gap-2.5 text-[#E5E5E5]">
                <MessageSquare className="h-4 w-4 text-[#D4D4D4]" aria-hidden="true" />
                <span className="font-display text-xs font-semibold uppercase tracking-[0.14em]">
                  Organizing Council Contacts
                </span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[#A3A3A3]">
                Reach the {EVENT_CONFIG.organizersDisplay} leads directly for team or event queries.
              </p>
              <ul className="mt-4 divide-y divide-white/10 border-t border-white/12 pt-2">
                {ORGANIZER_CONTACTS.slice(0, 3).map((contact) => (
                  <li
                    key={contact.phone}
                    className="flex items-center justify-between gap-3 py-2.5 last:pb-0 text-xs"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="font-medium text-[#F5F5F5] leading-snug">
                        {contact.name}
                      </div>
                      <div className="text-[11px] text-[#8A8A8A] leading-snug">
                        {contact.role}
                      </div>
                    </div>
                    <a
                      href={`tel:${contact.phone}`}
                      className="inline-flex items-center gap-1.5 rounded-[3px] border border-white/14 bg-[#0D0D0D] px-2.5 py-1 font-mono text-[11px] tabular-nums text-[#E5E5E5] transition-colors hover:border-white/35 hover:text-white shrink-0"
                    >
                      <Phone className="h-3 w-3 text-[#A3A3A3] shrink-0" aria-hidden="true" />
                      <span>{contact.phone}</span>
                    </a>
                  </li>
                ))}
              </ul>
              {EVENT_CONFIG.contactEmail && (
                <a
                  href={`mailto:${EVENT_CONFIG.contactEmail}`}
                  className="mt-4 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#E5E5E5] hover:underline"
                >
                  <Mail className="h-3.5 w-3.5 text-[#BDBDBD]" aria-hidden="true" />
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
                      ? 'border-white/35 bg-[#141414] shadow-[0_14px_36px_rgba(0,0,0,0.68)]'
                      : 'border-white/12 bg-[#0C0C0C]/92 hover:border-white/25'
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
                        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#8A8A8A]">
                          {item.category}
                        </span>
                        <span
                          className={`font-display text-sm sm:text-base font-medium tracking-[0.03em] transition-colors ${
                            isOpen ? 'text-white' : 'text-[#E5E5E5]'
                          }`}
                        >
                          {item.question}
                        </span>
                      </div>

                      <span
                        aria-hidden="true"
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-[2px] border transition-all duration-300 ${
                          isOpen
                            ? 'border-white/45 bg-white/12 text-white rotate-45'
                            : 'border-white/15 bg-[#080808] text-[#A3A3A3]'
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
                        <div className="border-t border-white/12 px-5 pt-4 pb-5 sm:px-6 text-sm leading-[1.75] text-[#B8B8B8]">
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
