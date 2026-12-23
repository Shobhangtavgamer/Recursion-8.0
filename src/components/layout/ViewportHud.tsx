import { useEffect, useRef, useState } from 'react';
import { EVENT_CONFIG, STORY_CHAPTERS } from '../../data/event';

/**
 * Minimalist technical viewport HUD overlay inspired by ysuriadesign.co:
 * - Razor-thin framed viewport border with corner crosshairs
 * - Live zero-rerender scroll telemetry readout (percentage + active chapter code)
 * - Auto-hides smoothly when the footer enters view so it never overlaps footer corners
 */
export function ViewportHud() {
  const pctRef = useRef<HTMLSpanElement>(null);
  const chapterRef = useRef<HTMLSpanElement>(null);
  const [hiddenAtFooter, setHiddenAtFooter] = useState(false);

  useEffect(() => {
    const chapterEls = STORY_CHAPTERS.map((c) => ({
      meta: c,
      el: document.getElementById(c.id),
    }));

    const updateTelemetry = () => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const pct = Math.min(100, Math.max(0, (window.scrollY / maxScroll) * 100));

      if (pctRef.current) {
        pctRef.current.textContent = `${pct.toFixed(1).padStart(4, '0')}%`;
      }

      const footerEl = document.getElementById('site-footer');
      const footerInView = footerEl
        ? footerEl.getBoundingClientRect().top < window.innerHeight * 0.94
        : false;
      setHiddenAtFooter(footerInView || pct >= 94);

      if (chapterRef.current) {
        const midY = window.innerHeight * 0.42;
        let current = STORY_CHAPTERS[0];
        for (let i = 0; i < chapterEls.length; i += 1) {
          const item = chapterEls[i];
          const el = item.el ?? document.getElementById(item.meta.id);
          if (el) {
            item.el = el;
            const rect = el.getBoundingClientRect();
            if (rect.top <= midY) {
              current = item.meta;
            }
          }
        }
        chapterRef.current.textContent = `CH.${current.numeral} // ${current.label.toUpperCase()}`;
      }
    };

    updateTelemetry();
    window.addEventListener('scroll', updateTelemetry, { passive: true });
    window.addEventListener('resize', updateTelemetry, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateTelemetry);
      window.removeEventListener('resize', updateTelemetry);
    };
  }, []);

  return (
    <>
      {/* Outer Viewport Technical HUD Frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-2.5 sm:inset-4 z-30 hidden md:block rounded-[2px] border border-white/[0.08]"
      >
        {/* 4 Corner Precision Crosshairs */}
        <span className="absolute -top-[5px] -left-[5px] font-mono text-[10px] leading-none text-white/45">
          +
        </span>
        <span className="absolute -top-[5px] -right-[5px] font-mono text-[10px] leading-none text-white/45">
          +
        </span>
        <span className="absolute -bottom-[5px] -left-[5px] font-mono text-[10px] leading-none text-white/45">
          +
        </span>
        <span className="absolute -bottom-[5px] -right-[5px] font-mono text-[10px] leading-none text-white/45">
          +
        </span>
      </div>

      {/* Live Bottom-Right Scroll & Chapter HUD Telemetry Pill (auto-hides at footer) */}
      <div
        aria-hidden="true"
        className={`pointer-events-none fixed bottom-5 right-6 z-40 hidden md:inline-flex items-center gap-3 rounded-[2px] border border-white/16 bg-[#0A0A0A]/90 px-3.5 py-2 backdrop-blur-md shadow-[0_12px_32px_rgba(0,0,0,0.82)] transition-all duration-400 ease-out ${
          hiddenAtFooter ? 'opacity-0 translate-y-4' : 'opacity-100 translate-y-0'
        }`}
      >
        <span className="h-1.5 w-1.5 rotate-45 bg-white animate-beacon" />
        <span
          ref={chapterRef}
          className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#F5F5F5]/90"
        >
          CH.I // THE REALM
        </span>
        <span className="text-white/25">|</span>
        <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#8A8A8A]">
          {EVENT_CONFIG.datesDisplay}
        </span>
        <span className="text-white/25">|</span>
        <span
          ref={pctRef}
          className="font-mono text-[10px] tabular-nums tracking-[0.16em] text-[#D4D4D4]"
        >
          00.0%
        </span>
      </div>
    </>
  );
}
