"use client";

import React, { useState } from "react";
import { Header } from "./Header";
import { HeroSection } from "./HeroSection";
import { TrustStrip } from "./TrustStrip";
import { ServicesSection } from "./ServicesSection";
import { WhyChooseSection } from "./WhyChooseSection";
import { PortfolioSection } from "./PortfolioSection";
import { ProcessSection } from "./ProcessSection";
import { TestimonialsSection } from "./TestimonialsSection";
import { FaqSection } from "./FaqSection";
import { ContactSection } from "./ContactSection";
import { Footer } from "./Footer";
import { FloatingActions } from "./FloatingActions";
import { LeadModalProvider } from "./LeadModalProvider";

export function HomePageClient() {
  const [selectedService, setSelectedService] = useState<string>("");

  return (
    <LeadModalProvider>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-[#2563EB] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <Header />

      <main id="main-content">
        <HeroSection />
        <TrustStrip />
        <ServicesSection onSelectService={setSelectedService} />
        <WhyChooseSection />
        <PortfolioSection />
        <ProcessSection />
        <TestimonialsSection />
        <FaqSection />
        <ContactSection selectedService={selectedService} />
      </main>

      <Footer />
      <FloatingActions />
    </LeadModalProvider>
  );
}
