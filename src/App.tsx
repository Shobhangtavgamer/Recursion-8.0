import { useState } from 'react';
import { SkipToContent } from './components/layout/SkipToContent';
import { Navbar } from './components/layout/Navbar';
import { HeroSection } from './sections/HeroSection';
import { AnnouncementStrip } from './sections/AnnouncementStrip';
import { AboutSection } from './sections/AboutSection';

export default function App() {
  const [registerNotice, setRegisterNotice] = useState(false);

  const handleOpenRegister = () => {
    setRegisterNotice(true);
    window.setTimeout(() => setRegisterNotice(false), 3000);
  };

  return (
    <div id="top" className="min-h-screen bg-[#070709] text-[#F2ECE1]">
      <SkipToContent />
      <Navbar onOpenRegister={handleOpenRegister} />

      <main id="main-content">
        <HeroSection onOpenRegister={handleOpenRegister} />
        <AnnouncementStrip onOpenRegister={handleOpenRegister} />
        <AboutSection />
      </main>

      {registerNotice && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 rounded-[3px] border border-[#C8A45D]/45 bg-[#0E0F14]/95 px-4 py-3 font-mono text-xs uppercase tracking-[0.14em] text-[#E3C580] shadow-[0_16px_40px_rgba(0,0,0,0.75)] backdrop-blur-md"
        >
          Registration Chamber opens in Milestone 11
        </div>
      )}
    </div>
  );
}
