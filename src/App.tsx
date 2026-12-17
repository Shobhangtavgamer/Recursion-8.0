import { useState } from 'react';
import { SkipToContent } from './components/layout/SkipToContent';
import { Navbar } from './components/layout/Navbar';
import { Container } from './components/ui/Container';
import { BrandCrest } from './assets/sigils/BrandCrest';
import { EVENT_META } from './data/event';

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

      <main id="main-content" className="pt-[76px]">
        <section className="min-h-[120vh] flex items-center justify-center py-24">
          <Container className="flex flex-col items-center text-center">
            <BrandCrest size={56} className="mb-6" />
            <p className="font-mono text-xs uppercase tracking-[0.24em] text-[#C8A45D]">
              {EVENT_META.edition} · Milestone 1 Verification
            </p>
            <h1 className="mt-3 font-display text-4xl uppercase tracking-[0.08em] text-gold-gradient">
              {EVENT_META.name}
            </h1>
            <p className="mt-3 font-editorial italic text-xl text-[#BEB6A7]">
              &ldquo;{EVENT_META.tagline}&rdquo;
            </p>
            {registerNotice && (
              <p
                role="status"
                className="mt-6 rounded-[3px] border border-[#C8A45D]/40 bg-[#161820] px-4 py-2 font-mono text-xs uppercase tracking-[0.16em] text-[#E3C580]"
              >
                Registration Chamber Triggered (Modal arrives in M11)
              </p>
            )}
          </Container>
        </section>
      </main>
    </div>
  );
}
