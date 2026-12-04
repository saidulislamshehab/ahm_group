"use client";

import { useState } from "react";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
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
      </main>
      <FindPropertiesModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </>
  );
}
