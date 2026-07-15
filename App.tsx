import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Services } from "./components/Services";
import { Results } from "./components/Results";
import { Gallery } from "./components/Gallery";
import { Testimonials } from "./components/Testimonials";
import { Differentials } from "./components/Differentials";
import { Location } from "./components/Location";
import { FAQ } from "./components/FAQ";
import { Footer } from "./components/Footer";
import { FloatingWhatsApp } from "./components/FloatingWhatsApp";

export default function App() {
  return (
    <main className="min-h-screen bg-[var(--color-primary-bg)] selection:bg-[var(--color-primary-details)] selection:text-white">
      <Hero />
      <About />
      <Services />
      <div id="portfolio">
        <Results />
        <Gallery />
      </div>
      <div id="depoimentos">
        <Testimonials />
      </div>
      <Differentials />
      <Location />
      <FAQ />
      <Footer />
      <FloatingWhatsApp />
    </main>
  );
}
