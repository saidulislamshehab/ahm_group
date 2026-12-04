"use client";

import { useState } from "react";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { BuildingDevelopmentShowcase } from "@/components/sections/BuildingDevelopmentShowcase";
import { InteriorDesignShowcase } from "@/components/sections/InteriorDesignShowcase";
import { IdentitySection } from "@/components/sections/IdentitySection";
import { LandmarkStatementSection } from "@/components/sections/LandmarkStatementSection";
import { StepsSection } from "@/components/sections/StepsSection";
import { ClientReviewsSection } from "@/components/sections/ClientReviewsSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { FindPropertiesModal } from "@/components/modals/FindPropertiesModal";

export default function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <SiteHeader />
      <main>
        <HeroSection
          isModalOpen={isModalOpen}
          onOpenModal={() => setIsModalOpen(true)}
        />
        <AboutSection />
        <BuildingDevelopmentShowcase />
        <InteriorDesignShowcase />
        <IdentitySection />
        <LandmarkStatementSection />
        <StepsSection onOpenModal={() => setIsModalOpen(true)} />
        <ClientReviewsSection />
        <ServicesSection onOpenModal={() => setIsModalOpen(true)} />
      </main>
      <Footer />
      <FindPropertiesModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </>
  );
}
