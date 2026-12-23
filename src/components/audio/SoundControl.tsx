import { useEffect, useState } from 'react';
import { VolumeX } from 'lucide-react';
import { ambientSound } from '../../lib/audio/ambientSound';

interface SoundControlProps {
  heroVideo: HTMLVideoElement | null;
  heroVisible: boolean;
}

const TARGET_VIDEO_VOLUME = 0.85;
const AMBIENT_WITH_VIDEO_VOLUME = 0.38;
const AMBIENT_SOLO_VOLUME = 0.78;

/**
 * Opt-in atmospheric sound controller.
 * - Strictly muted/disabled on initial page load (never autoplays audio).
 * - Unlocks AudioContext and unmutes heroVideo SYNCHRONOUSLY inside onClick so
 *   strict browser autoplay policies always permit immediate audible playback.
 */
export function SoundControl({ heroVideo, heroVisible }: SoundControlProps) {
  const [soundEnabled, setSoundEnabled] = useState(false);

  // Sync audio output whenever heroVideo or heroVisible changes while enabled
  useEffect(() => {
    if (!soundEnabled) {
      if (heroVideo) {
        heroVideo.muted = true;
      }
      ambientSound.stop();
      return;
    }

    const useHeroTrack = Boolean(heroVideo && heroVisible);
    if (heroVideo) {
      heroVideo.volume = TARGET_VIDEO_VOLUME;
      heroVideo.muted = !useHeroTrack;
      if (useHeroTrack && heroVideo.paused) {
        void heroVideo.play().catch(() => {});
      }
    }

    ambientSound.setTargetVolume(
      useHeroTrack ? AMBIENT_WITH_VIDEO_VOLUME : AMBIENT_SOLO_VOLUME
    );
  }, [heroVideo, heroVisible, soundEnabled]);

  // Mute cleanly when user switches browser tabs
  useEffect(() => {
    const handleVisibility = () => {
      if (!soundEnabled) return;
      if (document.hidden) {
        if (heroVideo) heroVideo.muted = true;
        ambientSound.stop();
      } else {
        const useHeroTrack = Boolean(heroVideo && heroVisible);
        if (heroVideo) {
          heroVideo.muted = !useHeroTrack;
        }
        ambientSound.setTargetVolume(
          useHeroTrack ? AMBIENT_WITH_VIDEO_VOLUME : AMBIENT_SOLO_VOLUME
        );
      }
    };

    document.addEventListener('visibilitychange', handleVisibility);
    return () => document.removeEventListener('visibilitychange', handleVisibility);
  }, [heroVideo, heroVisible, soundEnabled]);

  const handleToggle = () => {
    const nextEnabled = !soundEnabled;
    setSoundEnabled(nextEnabled);

    if (nextEnabled) {
      const useHeroTrack = Boolean(heroVideo && heroVisible);
      // Synchronous user-gesture unlock!
      ambientSound.unlockFromGesture(
        useHeroTrack ? AMBIENT_WITH_VIDEO_VOLUME : AMBIENT_SOLO_VOLUME
      );
      if (heroVideo) {
        heroVideo.volume = TARGET_VIDEO_VOLUME;
        heroVideo.muted = !useHeroTrack;
        if (useHeroTrack) {
          void heroVideo.play().catch(() => {});
        }
      }
    } else {
      if (heroVideo) {
        heroVideo.muted = true;
      }
      ambientSound.stop();
    }
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-pressed={soundEnabled}
      aria-label={
        soundEnabled
          ? 'Mute atmospheric sound'
          : 'Enable atmospheric sound (muted by default)'
      }
      className={`fixed bottom-5 left-5 z-40 inline-flex items-center gap-2.5 rounded-[3px] border px-3.5 py-2.5 backdrop-blur-md transition-all duration-300 cursor-pointer shadow-[0_12px_32px_rgba(0,0,0,0.82)] ${
        soundEnabled
          ? 'border-white/50 bg-[#141414]/95 text-white shadow-[0_0_20px_rgba(255,255,255,0.12)]'
          : 'border-white/18 bg-[#0A0A0A]/92 text-[#A3A3A3] hover:border-white/45 hover:text-[#F5F5F5]'
      }`}
    >
      {soundEnabled ? (
        <span
          aria-hidden="true"
          className="flex h-3.5 items-end gap-[2px] px-0.5"
        >
          <span
            className="animate-sound-bar h-3 w-[2px] bg-white"
            style={{ animationDelay: '0ms' }}
          />
          <span
            className="animate-sound-bar h-3.5 w-[2px] bg-[#D4D4D4]"
            style={{ animationDelay: '220ms' }}
          />
          <span
            className="animate-sound-bar h-2.5 w-[2px] bg-[#8A8A8A]"
            style={{ animationDelay: '440ms' }}
          />
        </span>
      ) : (
        <VolumeX className="h-3.5 w-3.5 text-[#8A8A8A]" aria-hidden="true" />
      )}

      <span className="font-mono text-[10px] uppercase tracking-[0.2em]">
        {soundEnabled ? 'Sound On' : 'Sound Off'}
      </span>
    </button>
  );
}
