import { Container } from './components/ui/Container';
import { BrandCrest } from './assets/sigils/BrandCrest';
import { EVENT_META } from './data/event';

export default function App() {
  return (
    <div className="min-h-screen bg-[#070709] text-[#F2ECE1]">
      <main id="main-content" className="py-24">
        <Container className="flex flex-col items-center text-center">
          <BrandCrest size={56} className="mb-6" />
          <p className="font-mono text-xs uppercase tracking-[0.24em] text-[#C8A45D]">
            {EVENT_META.edition} · Foundation Ready
          </p>
          <h1 className="mt-3 font-display text-4xl uppercase tracking-[0.08em] text-gold-gradient">
            {EVENT_META.name}
          </h1>
          <p className="mt-3 font-editorial italic text-xl text-[#BEB6A7]">
            &ldquo;{EVENT_META.tagline}&rdquo;
          </p>
        </Container>
      </main>
    </div>
  );
}
