import { useEffect } from 'react';
import { ExternalLink, X } from 'lucide-react';
import { resolveTrackToHouseId } from '../../data/tracks';
import type { HouseSigilId } from '../../types/hackathon';

interface ExplorerPortalModalProps {
  isOpen: boolean;
  onClose: () => void;
  onRequestRegisterTrack: (houseId: HouseSigilId) => void;
}

/**
 * Full-screen interactive portal embedding the standalone Three.js 3D Five Kingdoms Explorer (`/explore.html`).
 * - Listens for `RECURSION_OPEN_REGISTER` postMessage from any 3D Kingdom Dossier, closes the 3D overlay,
 *   and opens RegistrationModal pre-selected to that exact Kingdom track.
 * - Listens for `RECURSION_CLOSE_EXPLORER` when user clicks "← Main Chronicle" inside the 3D HUD.
 */
export function ExplorerPortalModal({
  isOpen,
  onClose,
  onRequestRegisterTrack,
}: ExplorerPortalModalProps) {
  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleMessage = (event: MessageEvent) => {
      const data = event.data as
        | {
            type?: string;
            trackId?: string;
            trackLabel?: string;
            kingdomNumber?: string | number;
          }
        | null
        | undefined;
      if (!data || typeof data !== 'object') return;

      if (data.type === 'RECURSION_CLOSE_EXPLORER') {
        onClose();
      } else if (data.type === 'RECURSION_OPEN_REGISTER') {
        const resolved = resolveTrackToHouseId(
          data.trackId ?? data.trackLabel ?? data.kingdomNumber
        );
        onClose();
        onRequestRegisterTrack(resolved);
      }
    };

    window.addEventListener('message', handleMessage);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('message', handleMessage);
    };
  }, [isOpen, onClose, onRequestRegisterTrack]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Recursion 8.0 — The Five Kingdoms 3D Explorer"
      className="fixed inset-0 z-50 flex flex-col bg-[#050505]"
    >
      {/* Top Portal Control Bar */}
      <div className="flex h-12 shrink-0 items-center justify-between gap-3 border-b border-white/14 bg-[#0A0A0A]/96 px-4 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <span className="h-2 w-2 rotate-45 bg-white" aria-hidden="true" />
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#F5F5F5]">
            Recursion 8.0 · The Five Kingdoms 3D World
          </span>
        </div>

        <div className="flex items-center gap-2.5">
          <a
            href="/explore.html"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-[3px] border border-white/20 bg-[#141414] px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#B8B8B8] transition-colors hover:border-white/50 hover:text-white"
          >
            <span>Open Full Tab</span>
            <ExternalLink className="h-3 w-3 text-[#D4D4D4]" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 rounded-[3px] border border-white/30 bg-[#1C1C1C] px-3 py-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-[#F5F5F5] transition-colors hover:border-white/60 hover:bg-[#262626] cursor-pointer"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Exit 3D World</span>
          </button>
        </div>
      </div>

      {/* Embedded Live Standalone Three.js Explorer */}
      <iframe
        src="/explore.html"
        title="Recursion 8.0 — The Five Kingdoms 3D Explorer"
        className="h-full w-full flex-1 border-0 bg-[#050505]"
        allow="autoplay; fullscreen; pointer-lock"
      />
    </div>
  );
}
