/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ServicesMarquee } from './components/ServicesMarquee';
import { ServicesSection } from './components/ServicesSection';
import { AboutSection } from './components/AboutSection';
import { ToolsSection } from './components/ToolsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ProcessSection } from './components/ProcessSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ProjectModal } from './components/ProjectModal';
import { ServiceModal } from './components/ServiceModal';
import { CvModal } from './components/CvModal';
import { ProjectData, ServiceData, SERVICES_DATA } from './data/portfolioData';

export default function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectData | null>(null);
  const [selectedService, setSelectedService] = useState<ServiceData | null>(null);
  const [isCvModalOpen, setIsCvModalOpen] = useState<boolean>(false);
  const [inquiryDetails, setInquiryDetails] = useState<string>('');

  const scrollToContact = (customDetails?: string) => {
    if (customDetails) {
      setInquiryDetails(customDetails);
    }
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToProjects = () => {
    const projectsEl = document.getElementById('projects');
    if (projectsEl) {
      projectsEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToServices = () => {
    const servicesEl = document.getElementById('services');
    if (servicesEl) {
      servicesEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F8F5] text-[#252525] flex flex-col font-sans selection:bg-[#F5B900] selection:text-[#193A29]">
      
      {/* SECTION 1: NAVIGATION BAR */}
      <Navbar onContactClick={() => scrollToContact()} />

      {/* Main Content Sections */}
      <main className="flex-1">
        {/* SECTION 2: HERO SECTION */}
        <HeroSection
          onViewPortfolio={scrollToProjects}
          onHireMe={() => scrollToContact('Hi Pratik, I would like to hire you for a new website project.')}
        />

        {/* SECTION 3: SERVICE MARQUEE */}
        <ServicesMarquee />

        {/* SECTION 4: SERVICES I PROVIDE */}
        <ServicesSection
          onSelectService={(service) => setSelectedService(service)}
          onViewAllClick={() => setSelectedService(SERVICES_DATA[0])}
        />

        {/* SECTION 5: ABOUT ME */}
        <AboutSection onDownloadCv={() => setIsCvModalOpen(true)} />

        {/* SECTION 6: MY FAVORITE TOOLS */}
        <ToolsSection />

        {/* SECTION 7: FEATURED PROJECTS */}
        <ProjectsSection
          onViewProject={(project) => setSelectedProject(project)}
        />

        {/* SECTION 8: MY WORKING PROCESS */}
        <ProcessSection />

        {/* SECTION 9: TESTIMONIALS */}
        <TestimonialsSection onStartProject={() => scrollToContact()} />

        {/* SECTION 10: CONTACT SECTION */}
        <ContactSection initialDetails={inquiryDetails} />
      </main>

      {/* SECTION 11: FOOTER */}
      <Footer />

      {/* Interactive Project Deep-Dive Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onInquire={(projectName) => {
          scrollToContact(`Hi Pratik, I saw your "${projectName}" project and would like to build a similar website for my clinic/business.`);
        }}
      />

      {/* Interactive Service Details Modal */}
      <ServiceModal
        service={selectedService}
        onClose={() => setSelectedService(null)}
        onSelectService={(serviceTitle) => {
          scrollToContact(`Hi Pratik, I'm interested in your ${serviceTitle} service for my business.`);
        }}
      />

      {/* Interactive CV Modal */}
      <CvModal
        isOpen={isCvModalOpen}
        onClose={() => setIsCvModalOpen(false)}
      />

    </div>
  );
}
