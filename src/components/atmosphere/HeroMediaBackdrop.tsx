import { useEffect, useState, type RefObject } from 'react';
import { AtmosphericCanvas } from './AtmosphericCanvas';
import { useReducedMotion } from '../../lib/animations/useReducedMotion';
import type { HeroVideoConfig } from '../../types/hackathon';

interface HeroMediaBackdropProps {
  videoConfig: HeroVideoConfig;
  mediaLayerRef: RefObject<HTMLDivElement | null>;
}

/**
 * Video-ready atmospheric hero background supporting:
 * - Optimized WebM and MP4 video sources (muted, autoplay, loop, playsInline)
 * - Static poster fallback while loading or on error
 * - Automatic mobile static-image fallback (< 768px) to save bandwidth
 * - Automatic prefers-reduced-motion static-image fallback
 */
export function HeroMediaBackdrop({
  videoConfig,
  mediaLayerRef,
}: HeroMediaBackdropProps) {
  const prefersReduced = useReducedMotion();
  const [isMobileViewport, setIsMobileViewport] = useState<boolean>(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(max-width: 767px)').matches;
  });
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

  return (
    <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden bg-[#070709]">
      {/* Parallax & Scale-Settle Atmospheric Media Layer */}
      <div
        ref={mediaLayerRef}
        className="absolute inset-0 h-full w-full will-change-transform"
      >
        {shouldPlayVideo ? (
          <video
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster={videoConfig.poster}
            onError={() => setVideoFailed(true)}
            aria-hidden="true"
            className="h-full w-full object-cover object-center opacity-55"
          >
            {videoConfig.webm && <source src={videoConfig.webm} type="video/webm" />}
            {videoConfig.mp4 && <source src={videoConfig.mp4} type="video/mp4" />}
          </video>
        ) : (
          <img
            src={videoConfig.poster}
            alt=""
            aria-hidden="true"
            fetchPriority="high"
            decoding="async"
            className="h-full w-full object-cover object-[70%_35%] md:object-center opacity-55"
          />
        )}
      </div>

      {/* Layered Cinematic Dark Overlays for Contrast */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#070709]/96 via-[#070709]/78 to-[#070709]/68"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#070709] via-[#070709]/35 to-[#070709]/75"
      />

      {/* Subtle Drifting Fog & Crimson/Gold Twilight Atmosphere */}
      <div
        data-hero-atmosphere
        aria-hidden="true"
        className="animate-mist-slow absolute -bottom-24 left-[12%] h-[400px] w-[72%] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(143,29,36,0.22)_0%,rgba(200,164,93,0.09)_46%,transparent_76%)] blur-3xl"
      />
      <div
        data-hero-atmosphere
        aria-hidden="true"
        className="animate-mist-slow absolute top-1/4 right-[8%] h-[340px] w-[40%] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(200,164,93,0.1)_0%,transparent_72%)] blur-3xl"
      />

      {/* Lightweight GPU-Friendly Rising Embers & Twilight Ash */}
      <div data-hero-atmosphere className="absolute inset-0">
        <AtmosphericCanvas density="hero" />
      </div>
    </div>
  );
}
