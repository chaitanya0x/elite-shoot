import { useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { BackToTop } from './components/BackToTop';
import { CollaborationsSection } from './components/CollaborationsSection';
import { ContactSection } from './components/ContactSection';
import { CustomCursor } from './components/CustomCursor';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { LoadingCurtain } from './components/LoadingCurtain';
import { Navbar } from './components/Navbar';
import { PortfolioSection } from './components/PortfolioSection';
import { ProcessSection } from './components/ProcessSection';
import { ServicesSection } from './components/ServicesSection';
import { VideoModal } from './components/VideoModal';
import { WhyChooseSection } from './components/WhyChooseSection';
import type { PortfolioProject } from './data/portfolio';

export default function App() {
  const [selectedProject, setSelectedProject] =
    useState<PortfolioProject | null>(null);
  const [preselectedService, setPreselectedService] = useState<string>('');

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleBookWithService = (serviceName: string) => {
    setPreselectedService(serviceName);
    scrollToSection('contact');
  };

  const handleBookSimilarFromModal = (category: string) => {
    const mappedService =
      category === 'Store Promotions'
        ? 'Business & Store Promotions'
        : category === 'Cinematic Reels'
        ? 'Instagram Reels Production'
        : category === 'Product Videos'
        ? 'Product Videography'
        : category === 'Personal Shoots'
        ? 'Personal Shoots'
        : category === 'Collaborations'
        ? 'Creator Collaborations'
        : 'Cinematic Shoots';
    handleBookWithService(mappedService);
  };

  return (
    <div className="min-h-screen bg-[#080808] text-white font-body">
      <LoadingCurtain />
      <CustomCursor />

      <Navbar onBookShootClick={() => scrollToSection('contact')} />

      <main>
        <HeroSection
          onExploreWork={() => scrollToSection('work')}
          onCollaborateClick={() =>
            handleBookWithService('Creator Collaborations')
          }
        />

        <AboutSection />

        <ServicesSection onSelectService={handleBookWithService} />

        <PortfolioSection onOpenProject={setSelectedProject} />

        <ProcessSection />

        <CollaborationsSection
          onCollaborateClick={() =>
            handleBookWithService('Creator Collaborations')
          }
        />

        <WhyChooseSection />

        <ContactSection preselectedService={preselectedService} />
      </main>

      <Footer />
      <BackToTop />

      <VideoModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onBookSimilar={handleBookSimilarFromModal}
      />
    </div>
  );
}
