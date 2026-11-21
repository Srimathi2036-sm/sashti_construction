"use client";

import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import HeroCarousel from "@/components/HeroCarousel";
import AboutSection from "@/components/AboutSection";
import ServicesSection, { ServiceItem } from "@/components/ServicesSection";
import WhyChooseUsSection from "@/components/WhyChooseUsSection";
import ProcessSection from "@/components/ProcessSection";
import SalemSpotlightSection from "@/components/SalemSpotlightSection";
import FaqSection from "@/components/FaqSection";
import ContactSection from "@/components/ContactSection";
import MapSection from "@/components/MapSection";
import Footer from "@/components/Footer";
import ServiceModal from "@/components/ServiceModal";
import AboutModal from "@/components/AboutModal";
import ConsultationModal from "@/components/ConsultationModal";

export default function Home() {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
  const [aboutModalOpen, setAboutModalOpen] = useState(false);
  const [consultationOpen, setConsultationOpen] = useState(false);
  const [consultationDefaultService, setConsultationDefaultService] = useState<string | undefined>(undefined);

  const handleOpenConsultation = (serviceName?: string) => {
    setConsultationDefaultService(serviceName);
    setConsultationOpen(true);
  };

  const handleSelectService = (service: ServiceItem) => {
    setSelectedService(service);
  };

  const handleBookFromServiceModal = (serviceTitle: string) => {
    handleOpenConsultation(serviceTitle);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* 1. Navbar with Logo & 4 Navigation sections */}
      <Navbar onOpenConsultation={() => handleOpenConsultation()} />

      <main className="flex-1">
        {/* 2. Hero Section with Generated Carousel & Content */}
        <HeroCarousel onOpenConsultation={() => handleOpenConsultation()} />

        {/* 3. About Sashti Construction */}
        <AboutSection
          onOpenAboutModal={() => setAboutModalOpen(true)}
          onOpenConsultation={() => handleOpenConsultation()}
        />

        {/* 4. Our Construction and Design Services */}
        <ServicesSection onSelectService={handleSelectService} />

        {/* 5. Why Choose Sashti Construction? */}
        <WhyChooseUsSection onOpenConsultation={() => handleOpenConsultation()} />

        {/* 6. Our Construction Process */}
        <ProcessSection onOpenConsultation={() => handleOpenConsultation()} />

        {/* 7. Building Dreams Across Salem */}
        <SalemSpotlightSection onOpenConsultation={() => handleOpenConsultation()} />

        {/* 8. Frequently Asked Questions */}
        <FaqSection onOpenConsultation={() => handleOpenConsultation()} />

        {/* 9. Let's Build Something Exceptional Together (Contact & Quote Form) */}
        <ContactSection />

        {/* 10. Office Location & Full-Width Interactive Map Section (Before Footer) */}
        <MapSection />
      </main>

      {/* 10. Footer */}
      <Footer onOpenConsultation={() => handleOpenConsultation()} />

      {/* Interactive Modals */}
      <ServiceModal
        service={selectedService}
        onClose={() => setSelectedService(null)}
        onBookService={handleBookFromServiceModal}
      />

      <AboutModal
        isOpen={aboutModalOpen}
        onClose={() => setAboutModalOpen(false)}
        onOpenConsultation={() => handleOpenConsultation()}
      />

      <ConsultationModal
        isOpen={consultationOpen}
        onClose={() => setConsultationOpen(false)}
        defaultService={consultationDefaultService}
      />
    </div>
  );
}
