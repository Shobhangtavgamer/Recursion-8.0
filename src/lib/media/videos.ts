import realmTrailerMp4 from '../../assets/videos/realm-trailer-faststart.mp4';
import heroCitadelPoster from '../../assets/images/hero-citadel.jpg';
import type { HeroVideoConfig } from '../../types/hackathon';

export interface SceneVideoAsset extends HeroVideoConfig {
  id: string;
  label: string;
  resolution: string;
  aspectRatio: string;
  durationSeconds: number;
  hasEmbeddedAudio: boolean;
}

/**
 * Centralized manifest of verified cinematic video assets in the project.
 * Uses the losslessly remuxed faststart MP4 (moov atom placed at byte 32) so
 * browsers begin progressive playback immediately without waiting for the full file.
 * Dedicated exclusively to Chapter I — The Realm.
 */
export const VIDEO_ASSETS = {
  chapterOneRealm: {
    id: 'chapter-1-realm-trailer',
    label: 'Chapter I — The Realm Castle Trailer',
    mp4: realmTrailerMp4,
    webm: null,
    poster: heroCitadelPoster,
    resolution: '1920x1080',
    aspectRatio: '16:9',
    durationSeconds: 20.04,
    hasEmbeddedAudio: true,
  } satisfies SceneVideoAsset,
} as const;
