import { useState } from 'react';
import { SkipToContent } from './components/layout/SkipToContent';
import { Navbar } from './components/layout/Navbar';
import { RegistrationModal } from './components/registration/RegistrationModal';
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
import type { HouseSigilId } from './types/hackathon';

export default function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedHouse, setSelectedHouse] = useState<HouseSigilId>('aethelgard');

  const handleOpenRegister = (preferredHouse?: HouseSigilId) => {
    if (preferredHouse) {
      setSelectedHouse(preferredHouse);
    }
    setModalOpen(true);
  };

  return (
    <div id="top" className="min-h-screen bg-[#070709] text-[#F2ECE1]">
      <SkipToContent />
      <Navbar onOpenRegister={() => handleOpenRegister()} />

      <main id="main-content">
        <HeroSection onOpenRegister={() => handleOpenRegister()} />
        <AnnouncementStrip onOpenRegister={() => handleOpenRegister()} />
        <AboutSection />
        <TracksSection onSelectHouseRegister={(houseId) => handleOpenRegister(houseId)} />
        <TimelineSection />
        <PrizesSection />
        <ParticipationSection onOpenRegister={() => handleOpenRegister()} />
        <SponsorsSection />
        <FaqSection />
        <FinalCtaSection onOpenRegister={() => handleOpenRegister()} />
      </main>

      <RegistrationModal
        isOpen={modalOpen}
        initialHouse={selectedHouse}
        onClose={() => setModalOpen(false)}
      />
    </div>
  );
}
