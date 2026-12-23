import { Suspense, lazy, useCallback, useState } from 'react';
import { useLenisScroll } from './lib/animations/useLenisScroll';
import { GlobalThreeStage } from './components/three/GlobalThreeStage';
import { SkipToContent } from './components/layout/SkipToContent';
import { Navbar } from './components/layout/Navbar';
import { ChapterRail } from './components/layout/ChapterRail';
import { ViewportHud } from './components/layout/ViewportHud';
import { Footer } from './components/layout/Footer';
import { SoundControl } from './components/audio/SoundControl';
import { CinematicPreloader } from './components/motion/CinematicPreloader';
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
import type { HouseSigilId } from './types/hackathon';

const RegistrationModal = lazy(() =>
  import('./components/registration/RegistrationModal').then((module) => ({
    default: module.RegistrationModal,
  }))
);

export default function App() {
  const [introReady, setIntroReady] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedHouse, setSelectedHouse] = useState<HouseSigilId>('aethelgard');
  const [heroVideo, setHeroVideo] = useState<HTMLVideoElement | null>(null);
  const [heroVisible, setHeroVisible] = useState(true);

  useLenisScroll(modalOpen);

  const handleOpenRegister = (preferredHouse?: HouseSigilId) => {
    if (preferredHouse) {
      setSelectedHouse(preferredHouse);
    }
    setModalOpen(true);
  };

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
    <div id="top" className="relative min-h-screen bg-[#040406] text-[#F5F2EB]">
      {/* Global Continuous Three.js "One Thread" 3D World ("No Cuts" across all 8 chapters) */}
      <GlobalThreeStage />

      {/* Minimalist Technical HUD Frame, Grid Guides & Live Scroll Telemetry */}
      <ViewportHud />

      {/* Theatrical Filmic Preloader + Split Curtain Wipe */}
      <CinematicPreloader onComplete={handlePreloaderComplete} />

      <SkipToContent />
      <Navbar onOpenRegister={() => handleOpenRegister()} />
      <ChapterRail />

      <main id="main-content" className="relative z-10">
        {/* Chapter I — The Realm */}
        <HeroSection
          introReady={introReady}
          onOpenRegister={() => handleOpenRegister()}
          onVideoRef={handleVideoRef}
          onHeroVisibilityChange={handleHeroVisibility}
        />
        <AnnouncementStrip onOpenRegister={() => handleOpenRegister()} />

        {/* Chapter II — The Royal Proclamation */}
        <AboutSection />

        {/* Chapter III — The Great Houses */}
        <TracksSection onSelectHouseRegister={(houseId) => handleOpenRegister(houseId)} />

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

      {/* Opt-In Atmospheric Sound Control (Muted by Default) */}
      <SoundControl heroVideo={heroVideo} heroVisible={heroVisible} />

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
