import { useEffect, useState } from 'react';
import { VolumeX } from 'lucide-react';
import { ambientSound } from '../../lib/audio/ambientSound';

interface SoundControlProps {
  heroVideo: HTMLVideoElement | null;
  heroVisible: boolean;
}

const TARGET_VIDEO_VOLUME = 0.32;

/**
 * Opt-in atmospheric sound controller.
 * - Strictly muted/disabled on initial page load (never autoplays audio).
 * - Enables only after explicit user interaction.
 * - Smoothly syncs Chapter 1 trailer.mp4 audio when in view and crossfades to
 *   a gentle original ambient medieval wind/drone across lower chapters or mobile.
 */
export function SoundControl({ heroVideo, heroVisible }: SoundControlProps) {
  const [soundEnabled, setSoundEnabled] = useState(false);

  // Sync audio output when enabled state, hero video ref, or hero visibility changes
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
        void heroVideo.play().catch(() => {
          // Fallback cleanly to ambient sound if playback is blocked
        });
      }
    }

    // Duck ambient wind subtly under video soundtrack, or lift gently in lower chapters
    void ambientSound.setTargetVolume(useHeroTrack ? 0.04 : 0.14);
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
        void ambientSound.setTargetVolume(useHeroTrack ? 0.04 : 0.14);
      }
    };

    document.addEventListener('visibilitychange', handleVisibility);
    return () => document.removeEventListener('visibilitychange', handleVisibility);
  }, [heroVideo, heroVisible, soundEnabled]);

  const handleToggle = () => {
    setSoundEnabled((prev) => !prev);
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
      className={`fixed bottom-5 left-5 z-40 inline-flex items-center gap-2.5 rounded-[3px] border px-3.5 py-2.5 backdrop-blur-md transition-all duration-300 cursor-pointer shadow-[0_12px_32px_rgba(0,0,0,0.68)] ${
        soundEnabled
          ? 'border-[#E3C580]/65 bg-[#141720]/92 text-[#E3C580]'
          : 'border-[#C9A45C]/28 bg-[#090A0D]/88 text-[#D6C9AC] hover:border-[#C9A45C]/60 hover:text-[#F2ECE1]'
      }`}
    >
      {soundEnabled ? (
        <span
          aria-hidden="true"
          className="flex h-3.5 items-end gap-[2px] px-0.5"
        >
          <span
            className="animate-sound-bar h-3 w-[2px] bg-[#E3C580]"
            style={{ animationDelay: '0ms' }}
          />
          <span
            className="animate-sound-bar h-3.5 w-[2px] bg-[#C9A45C]"
            style={{ animationDelay: '220ms' }}
          />
          <span
            className="animate-sound-bar h-2.5 w-[2px] bg-[#E3C580]"
            style={{ animationDelay: '440ms' }}
          />
        </span>
      ) : (
        <VolumeX className="h-3.5 w-3.5 text-[#8C959E]" aria-hidden="true" />
      )}

      <span className="font-mono text-[10px] uppercase tracking-[0.2em]">
        {soundEnabled ? 'Sound On' : 'Sound Off'}
      </span>
    </button>
  );
}
