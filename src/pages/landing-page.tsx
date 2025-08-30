import React, { useCallback } from 'react';
import Navigation from '../components/ui/navigation';
import HeroSection from '../components/sections/hero-section';
import WhyChooseSection from '../components/sections/why-choose-section';
import CoursesSection from '../components/sections/courses-section';
import ResultsSection from '../components/sections/results-section';
import TestimonialsSection from '../components/sections/testimonials-section';
import ContactSection from '../components/sections/contact-section';
import FooterSection from '../components/sections/footer-section';
import FloatingWhatsApp from '../components/ui/floating-whatsapp';

const LandingPage: React.FC = () => {
  const scrollToSection = useCallback((sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const headerOffset = 80; // Account for fixed header
      const elementPosition = element.offsetTop;
      const offsetPosition = elementPosition - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  }, []);

  const scrollToContact = useCallback(() => {
    scrollToSection('contact');
  }, [scrollToSection]);

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <Navigation onScrollToSection={scrollToSection} />
      
      {/* Main Sections */}
      <main>
        <HeroSection onScrollToContact={scrollToContact} />
        <WhyChooseSection onScrollToContact={scrollToContact} />
        <CoursesSection onScrollToContact={scrollToContact} />
        <ResultsSection onScrollToContact={scrollToContact} />
        <TestimonialsSection onScrollToContact={scrollToContact} />
        <ContactSection />
      </main>

      {/* Footer */}
      <FooterSection onScrollToSection={scrollToSection} />

      {/* Floating WhatsApp Button */}
      <FloatingWhatsApp />
    </div>
  );
};

export default LandingPage;