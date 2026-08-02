import { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { Steps } from './components/Steps';
import { Coverage } from './components/Coverage';
import { Assurance } from './components/Assurance';
import { Pricing } from './components/Pricing';
import { Reviews } from './components/Reviews';
import { Faq } from './components/Faq';
import { Booking } from './components/Booking';
import { Footer } from './components/Footer';
import type { SearchState } from './components/SearchPanel';
import { useReveal } from './lib/useReveal';
import { useSearchMorph } from './lib/useSearchMorph';

export default function App() {
  const [search, setSearch] = useState<SearchState>({ postcode: '', symptom: '', when: '' });

  useReveal();
  useSearchMorph();

  const goToBooking = () => {
    document.getElementById('book')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      <a className="sr-only" href="#services">
        Skip to content
      </a>
      <Header search={search} onSearch={setSearch} onSubmit={goToBooking} />
      <main>
        <Hero />
        <Services />
        <Steps />
        <Coverage />
        <Assurance />
        <Pricing />
        <Reviews />
        <Faq />
        <Booking search={search} />
      </main>
      <Footer />
    </>
  );
}
