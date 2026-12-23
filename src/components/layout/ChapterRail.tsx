import { useEffect, useState } from 'react';
import { STORY_CHAPTERS } from '../../data/event';

/**
 * Minimal desktop-only right-edge Chapter Thread Rail inspired by continuous
 * cinematic storytelling. Displays active story chapter (I–VIII) and live scroll
 * progression without hijacking native browser scrolling.
 */
export function ChapterRail() {
  const [activeId, setActiveId] = useState<string>(STORY_CHAPTERS[0].id);
  const [scrollProgress, setScrollProgress] = useState<number>(0);

  useEffect(() => {
    const updateProgress = () => {
      const scrollable =
        document.documentElement.scrollHeight - window.innerHeight;
      if (scrollable <= 0) {
        setScrollProgress(0);
        return;
      }
      setScrollProgress(Math.min(1, Math.max(0, window.scrollY / scrollable)));
    };

    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, []);

  useEffect(() => {
    const elements = STORY_CHAPTERS.map((ch) => document.getElementById(ch.id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-30% 0px -50% 0px',
        threshold: [0.1, 0.35, 0.6],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <nav
      aria-label="Story chapters"
      className="hidden 2xl:flex fixed right-6 top-1/2 -translate-y-1/2 z-30 flex-col items-end gap-3.5"
    >
      {/* Continuous Vertical Thread Track */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[5px] top-2 bottom-2 w-px bg-[#C9A45C]/18"
      >
        <div
          style={{ transform: `scaleY(${scrollProgress})` }}
          className="h-full w-full origin-top bg-gradient-to-b from-[#E3C580] via-[#C9A45C] to-[#762B32] transition-transform duration-150"
        />
      </div>

      {STORY_CHAPTERS.map((chapter) => {
        const isActive = activeId === chapter.id;
        return (
          <a
            key={chapter.id}
            href={chapter.href}
            aria-current={isActive ? 'location' : undefined}
            className="group relative flex items-center gap-3 py-0.5"
          >
            <span
              className={`font-mono text-[10px] uppercase tracking-[0.2em] transition-all duration-300 ${
                isActive
                  ? 'opacity-100 translate-x-0 text-[#E3C580]'
                  : 'opacity-0 translate-x-2 text-[#8C959E] group-hover:opacity-100 group-hover:translate-x-0 group-focus-visible:opacity-100 group-focus-visible:translate-x-0'
              }`}
            >
              {chapter.numeral} · {chapter.label}
            </span>

            <span
              aria-hidden="true"
              className={`relative z-10 flex h-[11px] w-[11px] rotate-45 items-center justify-center border transition-all duration-300 ${
                isActive
                  ? 'border-[#E3C580] bg-[#C9A45C] shadow-[0_0_14px_rgba(201,164,92,0.75)] scale-110'
                  : 'border-[#C9A45C]/45 bg-[#090A0D] group-hover:border-[#E3C580]'
              }`}
            />
          </a>
        );
      })}
    </nav>
  );
}
