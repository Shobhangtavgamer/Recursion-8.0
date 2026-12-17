import { useState } from 'react';
import { SkipToContent } from './components/layout/SkipToContent';
import { Navbar } from './components/layout/Navbar';
import { HeroSection } from './sections/HeroSection';
import { AnnouncementStrip } from './sections/AnnouncementStrip';
import { AboutSection } from './sections/AboutSection';
import { TracksSection } from './sections/TracksSection';
import { TimelineSection } from './sections/TimelineSection';
import { PrizesSection } from './sections/PrizesSection';
import { ParticipationSection } from './sections/ParticipationSection';
import { SponsorsSection } from './sections/SponsorsSection';
import { FaqSection } from './sections/FaqSection';
import type { HouseSigilId } from './types/hackathon';

export default function App() {
  const [registerNotice, setRegisterNotice] = useState<string | null>(null);

  const handleOpenRegister = (preferredHouse?: HouseSigilId) => {
    setRegisterNotice(
      preferredHouse
        ? `Registration Chamber queued for House ${preferredHouse.toUpperCase()} (Modal arrives in M11)`
        : 'Registration Chamber opens in Milestone 11'
    );
    window.setTimeout(() => setRegisterNotice(null), 3000);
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
      </main>

      {registerNotice && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 rounded-[3px] border border-[#C8A45D]/45 bg-[#0E0F14]/95 px-4 py-3 font-mono text-xs uppercase tracking-[0.14em] text-[#E3C580] shadow-[0_16px_40px_rgba(0,0,0,0.75)] backdrop-blur-md"
        >
          {registerNotice}
        </div>
      )}
    </div>
  );
}
