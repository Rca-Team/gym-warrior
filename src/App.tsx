/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Navigation } from './components/Navigation';
import { Hero } from './components/sections/Hero';
import { Stats } from './components/sections/Stats';
import { Features } from './components/sections/Features';
import { Services } from './components/sections/Services';
import { Gallery } from './components/sections/Gallery';
import { FitnessTools } from './components/sections/FitnessTools';
import { Testimonials } from './components/sections/Testimonials';
import { Pricing } from './components/sections/Pricing';
import { Contact } from './components/sections/Contact';
import { Footer } from './components/Footer';
import { FloatingActions } from './components/FloatingActions';
import { BmiPopup } from './components/BmiPopup';

export default function App() {
  return (
    <div className="bg-[#0A0A0A] min-h-screen text-white font-inter selection:bg-[#FF6B00] selection:text-white">
      <Navigation />
      
      <main>
        <Hero />
        <Stats />
        <Features />
        <Services />
        <Gallery />
        <FitnessTools />
        <Testimonials />
        <Pricing />
        <Contact />
      </main>

      <Footer />
      <FloatingActions />
      <BmiPopup />
    </div>
  );
}
