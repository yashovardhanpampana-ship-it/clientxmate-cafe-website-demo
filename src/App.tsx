/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrandIntro } from './components/BrandIntro';
import { ContactSection } from './components/ContactSection';
import { DemoOrderDrawer } from './components/DemoOrderDrawer';
import { ExperienceSection } from './components/ExperienceSection';
import { FloatingOrderBar } from './components/FloatingOrderBar';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { HeroSection } from './components/HeroSection';
import { MenuSection } from './components/MenuSection';
import { Navbar } from './components/Navbar';
import { ReservationsSection } from './components/ReservationsSection';
import { SectionSeparator } from './components/SectionSeparator';
import { StorySection } from './components/StorySection';
import { DemoOrderProvider } from './context/DemoOrderContext';

export default function App() {
  return (
    <DemoOrderProvider>
      <div className="min-h-screen bg-[#171411] text-[#F8F5EF]">
        <a
          href="#home"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-[#A47B50] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-[#171411]"
        >
          Skip to content
        </a>

        <BrandIntro />

        <Navbar />

        <main>
          <HeroSection />
          <SectionSeparator tone="light" />
          <StorySection />
          <SectionSeparator tone="dark" />
          <MenuSection />
          <SectionSeparator tone="light" />
          <ExperienceSection />
          <SectionSeparator tone="dark" />
          <GallerySection />
          <SectionSeparator tone="light" />
          <ReservationsSection />
          <SectionSeparator tone="dark" />
          <ContactSection />
        </main>

        <Footer />

        <FloatingOrderBar />
        <DemoOrderDrawer />
      </div>
    </DemoOrderProvider>
  );
}
