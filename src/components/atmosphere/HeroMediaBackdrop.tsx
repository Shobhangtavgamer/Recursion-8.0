import { useCallback, useEffect, useRef, useState, type RefObject } from 'react';
import { useReducedMotion } from '../../lib/animations/useReducedMotion';
import type { HeroVideoConfig } from '../../types/hackathon';

interface HeroMediaBackdropProps {
  videoConfig: HeroVideoConfig;
  mediaLayerRef: RefObject<HTMLDivElement | null>;
  onVideoRef?: (video: HTMLVideoElement | null) => void;
  onVisibilityChange?: (isVisible: boolean) => void;
}

/**
 * Video-ready 3D atmospheric hero background engineered for reliable autoplay & midnight palette:
 * - Synchronously enforces `defaultMuted = true` & `muted = true` when the video element attaches
 * - Uses `preload="auto"` and marks `videoReady` on `onLoadedData`, `onCanPlay`, `onPlaying`, or `readyState >= 2`
 * - Explicitly invokes `.play()` on mount and whenever Chapter I is visible
 * - Instant static poster underneath prevents black flash & layout shift
 */
export function HeroMediaBackdrop({
  videoConfig,
  mediaLayerRef,
  onVideoRef,
  onVisibilityChange,
}: HeroMediaBackdropProps) {
  const prefersReduced = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const mouseParallaxRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const [isMobileViewport, setIsMobileViewport] = useState<boolean>(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(max-width: 767px)').matches;
  });
  const [videoReady, setVideoReady] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(max-width: 767px)');
    const update = (event: MediaQueryListEvent) => setIsMobileViewport(event.matches);
    setIsMobileViewport(mq.matches);
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const hasVideoSource = Boolean(videoConfig.webm || videoConfig.mp4);
  const shouldPlayVideo =
    hasVideoSource && !isMobileViewport && !prefersReduced && !videoFailed;

  const markReady = useCallback(() => {
    setVideoReady(true);
  }, []);

  // Synchronous ref attachment: enforce muted/defaultMuted, check readyState >= 2, and trigger play immediately
  const attachVideoRef = useCallback(
    (el: HTMLVideoElement | null) => {
      videoRef.current = el;
      if (el) {
        el.defaultMuted = true;
        el.muted = true;
        if (el.readyState >= 2) {
          setVideoReady(true);
        }
        void el.play().catch(() => {
          // Poster remains visible underneath if autoplay is temporarily deferred
        });
      }
      onVideoRef?.(el && shouldPlayVideo ? el : null);
    },
    [onVideoRef, shouldPlayVideo]
  );

  // Ensure live video ref & explicit play attempt on mount/update
  useEffect(() => {
    const el = videoRef.current;
    if (!shouldPlayVideo || !el) {
      onVideoRef?.(null);
      return;
    }

    el.defaultMuted = true;
    el.muted = true;
    if (el.readyState >= 2) {
      setVideoReady(true);
    }
    onVideoRef?.(el);
    void el.play().catch(() => {});

    return () => {
      onVideoRef?.(null);
    };
  }, [onVideoRef, shouldPlayVideo]);

  // Subtle mouse-movement parallax on isolated wrapper (no GSAP conflict)
  useEffect(() => {
    if (prefersReduced || isMobileViewport || typeof window === 'undefined') return;
    if (!window.matchMedia('(pointer: fine)').matches) return;

    const target = mouseParallaxRef.current;
    if (!target) return;

    let tx = 0;
    let ty = 0;
    let cx = 0;
    let cy = 0;
    let rafId = 0;

    const onMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      tx = -nx * 10;
      ty = -ny * 7;
    };

    const tick = () => {
      cx += (tx - cx) * 0.06;
      cy += (ty - cy) * 0.06;
      target.style.transform = `translate3d(${cx.toFixed(2)}px, ${cy.toFixed(
        2
      )}px, 0) scale(1.03)`;
      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onMove);
      target.style.transform = '';
    };
  }, [isMobileViewport, prefersReduced]);

  // Pause video automatically when scrolled outside Chapter I viewport and resume on re-entry
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries[0]?.isIntersecting ?? false;
        onVisibilityChange?.(visible);

        const video = videoRef.current;
        if (!video || !shouldPlayVideo) return;

        if (visible) {
          if (video.readyState >= 2) {
            setVideoReady(true);
          }
          void video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.08 }
    );

    observer.observe(container);
    return () => observer.disconnect();
  }, [onVisibilityChange, shouldPlayVideo]);

  return (
    <div
      ref={containerRef}
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden bg-transparent"
    >
      {/* Outer GSAP Scroll/Zoom Layer -> Inner Mouse Parallax Layer */}
      <div
        ref={mediaLayerRef}
        className="absolute inset-0 h-full w-full will-change-transform"
      >
        <div
          ref={mouseParallaxRef}
          className="absolute inset-0 h-full w-full will-change-transform"
        >
          {/* Instant Poster & Mobile/Reduced-Motion Static Fallback */}
          <img
            src={videoConfig.poster}
            alt=""
            aria-hidden="true"
            fetchPriority="high"
            decoding="async"
            className={`h-full w-full object-cover object-[70%_35%] md:object-center transition-opacity duration-1000 ${
              shouldPlayVideo && videoReady ? 'opacity-15' : 'opacity-78'
            }`}
          />

          {/* Desktop Cinematic Castle Video (brought forward with crisp contrast & balanced scrim) */}
          {shouldPlayVideo && (
            <video
              ref={attachVideoRef}
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              poster={videoConfig.poster}
              onLoadedData={markReady}
              onCanPlay={markReady}
              onPlaying={markReady}
              onError={() => setVideoFailed(true)}
              aria-hidden="true"
              className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-1000 [filter:contrast(1.1)_saturate(1.06)_brightness(1.04)] ${
                videoReady ? 'opacity-95' : 'opacity-0'
              }`}
            >
              {videoConfig.webm && <source src={videoConfig.webm} type="video/webm" />}
              {videoConfig.mp4 && <source src={videoConfig.mp4} type="video/mp4" />}
            </video>
          )}
        </div>
      </div>

      {/* Balanced Obsidian Overlays — keeps text crisp while letting the video shine through */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#050505]/74 via-[#0A0A0A]/38 to-[#050505]/18"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#050505]/88 via-transparent to-[#050505]/42"
      />

      {/* Subtle Architectural Texture & Soft Edge Vignette */}
      <div
        aria-hidden="true"
        className="grain-overlay absolute inset-0 opacity-35"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 shadow-[inset_0_0_90px_rgba(0,0,0,0.62)]"
      />

      {/* Subtle Obsidian Horizon Wash */}
      <div
        data-hero-atmosphere
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#050505]/72 via-[#121212]/20 to-transparent"
      />
    </div>
  );
}
