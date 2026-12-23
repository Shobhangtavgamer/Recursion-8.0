import { useEffect, useRef, useState, type RefObject } from 'react';
import { useReducedMotion } from '../../lib/animations/useReducedMotion';
import type { HeroVideoConfig } from '../../types/hackathon';

interface HeroMediaBackdropProps {
  videoConfig: HeroVideoConfig;
  mediaLayerRef: RefObject<HTMLDivElement | null>;
  onVideoRef?: (video: HTMLVideoElement | null) => void;
  onVisibilityChange?: (isVisible: boolean) => void;
}

/**
 * Video-ready 3D atmospheric hero background engineered for immersion & performance:
 * - Full-bleed `object-cover` video blended seamlessly into the obsidian 3D environment
 * - Instant static poster image underneath prevents black flash & layout shift
 * - Smooth opacity crossfade once the video buffer is ready (`onCanPlay`)
 * - Subtle mouse-movement parallax on an isolated wrapper (zero GSAP conflict)
 * - Automatic mobile static-image fallback (< 768px) & prefers-reduced-motion fallback
 * - IntersectionObserver auto-pause when Chapter I scrolls out of view
 * - Three.js 3D embers & drifting fog depth via <AtmosphericStage />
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
  const videoRef = useRef<HTMLVideoElement>(null);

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

  // Expose live video ref to parent audio controller cleanly
  useEffect(() => {
    if (!onVideoRef) return;
    onVideoRef(shouldPlayVideo ? videoRef.current : null);
    return () => onVideoRef(null);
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

  // Pause video automatically when scrolled outside Chapter I viewport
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
          void video.play().catch(() => {
            // Ignore autoplay interruption; poster remains visible underneath
          });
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
              shouldPlayVideo && videoReady ? 'opacity-20' : 'opacity-60'
            }`}
          />

          {/* Desktop Cinematic Castle Video (fades in smoothly over poster) */}
          {shouldPlayVideo && (
            <video
              ref={videoRef}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              poster={videoConfig.poster}
              onCanPlay={() => setVideoReady(true)}
              onError={() => setVideoFailed(true)}
              aria-hidden="true"
              className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-1000 [filter:contrast(1.06)_saturate(0.88)_brightness(0.94)] ${
                videoReady ? 'opacity-74' : 'opacity-0'
              }`}
            >
              {videoConfig.webm && <source src={videoConfig.webm} type="video/webm" />}
              {videoConfig.mp4 && <source src={videoConfig.mp4} type="video/mp4" />}
            </video>
          )}
        </div>
      </div>

      {/* Layered Cinematic Dark Overlays Blending Seamlessly Into Global 3D Space */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#040406]/92 via-[#040406]/64 to-[#040406]/48"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#040406] via-transparent to-[#040406]/70"
      />

      {/* Subtle Cinematic Film Grain & Edge Vignette */}
      <div
        aria-hidden="true"
        className="grain-overlay absolute inset-0 opacity-65"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 shadow-[inset_0_0_130px_rgba(4,4,6,0.85)]"
      />

      {/* Linear Horizon Twilight Wash (Zero Circular Blobs) */}
      <div
        data-hero-atmosphere
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-[#762B32]/18 via-[#C9A45C]/05 to-transparent"
      />
    </div>
  );
}
