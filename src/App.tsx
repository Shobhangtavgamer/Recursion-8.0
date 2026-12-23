import { Suspense, lazy, useCallback, useEffect, useState } from 'react';
import { useLenisScroll } from './lib/animations/useLenisScroll';
import { GlobalThreeStage } from './components/three/GlobalThreeStage';
import { SkipToContent } from './components/layout/SkipToContent';
import { Navbar } from './components/layout/Navbar';
import { ChapterRail } from './components/layout/ChapterRail';
import { ViewportHud } from './components/layout/ViewportHud';
import { Footer } from './components/layout/Footer';
import { SoundControl } from './components/audio/SoundControl';
import { CinematicPreloader } from './components/motion/CinematicPreloader';
import { ExplorerPortalModal } from './components/explorer/ExplorerPortalModal';
import { HeroSection } from './sections/HeroSection';
import { AnnouncementStrip } from './sections/AnnouncementStrip';
import { AboutSection } from './sections/AboutSection';
import { TracksSection } from './sections/TracksSection';
import { TimelineSection } from './sections/TimelineSection';
import { PrizesSection } from './sections/PrizesSection';
import { ParticipationSection } from './sections/ParticipationSection';
import { SponsorsSection } from './sections/SponsorsSection';
import { FaqSection } from './sections/FaqSection';
import { FinalCtaSection } from './sections/FinalCtaSection';
import { LocationSection } from './sections/LocationSection';
import { resolveTrackToHouseId } from './data/tracks';
import type { HouseSigilId } from './types/hackathon';

const RegistrationModal = lazy(() =>
  import('./components/registration/RegistrationModal').then((module) => ({
    default: module.RegistrationModal,
  }))
);

export default function App() {
  const [introReady, setIntroReady] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [explorerOpen, setExplorerOpen] = useState(false);
  const [selectedHouse, setSelectedHouse] = useState<HouseSigilId>('agentic-ai');
  const [heroVideo, setHeroVideo] = useState<HTMLVideoElement | null>(null);
  const [heroVisible, setHeroVisible] = useState(true);

  useLenisScroll(modalOpen || explorerOpen);

  // Support `?register=<trackId>` URL param when navigating from standalone `/explore.html`
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    const registerParam = params.get('register');
    if (registerParam) {
      setSelectedHouse(resolveTrackToHouseId(registerParam));
      setModalOpen(true);
      setIntroReady(true);
      // Clean URL query without losing hash or reloading
      params.delete('register');
      const nextSearch = params.toString();
      const nextUrl = `${window.location.pathname}${nextSearch ? `?${nextSearch}` : ''}${window.location.hash}`;
      window.history.replaceState({}, '', nextUrl);
    }
  }, []);

  const handleOpenRegister = useCallback((preferredHouse?: HouseSigilId) => {
    if (preferredHouse) {
      setSelectedHouse(preferredHouse);
    }
    setModalOpen(true);
  }, []);

  const handleOpenExplorer = useCallback(() => {
    setExplorerOpen(true);
  }, []);

  const handlePreloaderComplete = useCallback(() => {
    setIntroReady(true);
  }, []);

  const handleVideoRef = useCallback((video: HTMLVideoElement | null) => {
    setHeroVideo(video);
  }, []);

  const handleHeroVisibility = useCallback((visible: boolean) => {
    setHeroVisible(visible);
  }, []);

  return (
    <div id="top" className="relative min-h-screen bg-[#050505] text-[#F5F5F5]">
      {/* Global Continuous Three.js 3D World */}
      <GlobalThreeStage />

      {/* Minimalist Technical HUD Frame & Live Scroll Telemetry */}
      <ViewportHud />

      {/* Theatrical Filmic Preloader + Split Curtain Wipe */}
      <CinematicPreloader onComplete={handlePreloaderComplete} />

      <SkipToContent />
      <Navbar
        onOpenRegister={() => handleOpenRegister()}
        onOpenExplorer={handleOpenExplorer}
      />
      <ChapterRail />

      <main id="main-content" className="relative z-10">
        {/* Chapter I — The Realm */}
        <HeroSection
          introReady={introReady}
          onOpenRegister={() => handleOpenRegister()}
          onOpenExplorer={handleOpenExplorer}
          onVideoRef={handleVideoRef}
          onHeroVisibilityChange={handleHeroVisibility}
        />
        <AnnouncementStrip onOpenRegister={() => handleOpenRegister()} />

        {/* Chapter II — The Royal Proclamation */}
        <AboutSection />

        {/* Chapter III — The Five Kingdoms */}
        <TracksSection
          onSelectHouseRegister={(houseId) => handleOpenRegister(houseId)}
          onOpenExplorer={handleOpenExplorer}
        />

        {/* Chapter IV — The Royal Chronicles */}
        <TimelineSection />

        {/* Chapter V — The Rewards */}
        <PrizesSection />

        {/* Chapter VI — The Gathering */}
        <ParticipationSection onOpenRegister={() => handleOpenRegister()} />

        {/* Chapter VII — The Royal Alliance */}
        <SponsorsSection />
        <FaqSection />
        <FinalCtaSection onOpenRegister={() => handleOpenRegister()} />

        {/* Chapter VIII — Find the Realm */}
        <LocationSection />
      </main>

      <Footer onOpenRegister={(houseId) => handleOpenRegister(houseId)} />

      {/* Opt-In Atmospheric Sound Control (Muted by Default, Synchronous Gesture Unlock) */}
      <SoundControl heroVideo={heroVideo} heroVisible={heroVisible} />

      {/* Full-Screen Playable 3D Five Kingdoms Portal */}
      <ExplorerPortalModal
        isOpen={explorerOpen}
        onClose={() => setExplorerOpen(false)}
        onRequestRegisterTrack={(houseId) => handleOpenRegister(houseId)}
      />

      <Suspense fallback={null}>
        {modalOpen && (
          <RegistrationModal
            isOpen={modalOpen}
            initialHouse={selectedHouse}
            onClose={() => setModalOpen(false)}
          />
        )}
      </Suspense>
    </div>
  );
}
