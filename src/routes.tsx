import { useEffect, useState } from "react";
import { Route, Routes } from "react-router-dom";
import { AboutSection } from "@/components/AboutSection";
import { ApproachSection } from "@/components/ApproachSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { HeroSection } from "@/components/HeroSection";
import { Navbar } from "@/components/Navbar";
import { ServiceDetailsSection } from "@/components/ServiceDetailsSection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { WhatWeDoSection } from "@/components/WhatWeDoSection";
import { WorkSection } from "@/components/WorkSection";
import type { ServiceCategory } from "@/data/ssiContent";

function LandingPage() {
  const [activeSection, setActiveSection] = useState("services");
  const [selectedService, setSelectedService] =
    useState<ServiceCategory>("Not sure yet");

  useEffect(() => {
    const sectionIds = ["services", "approach", "about", "contact"];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: "-35% 0px -50% 0px" }
    );

    for (const el of elements) {
      observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-[#080D17] text-slate-100">
      <Navbar activeSection={activeSection} />
      <main>
        <HeroSection />
        <WhatWeDoSection />
        <ServiceDetailsSection onEnquireService={setSelectedService} />
        <ApproachSection />
        <WorkSection />
        <TestimonialsSection />
        <AboutSection />
        <ContactSection
          selectedService={selectedService}
          onServiceChange={setSelectedService}
        />
      </main>
      <Footer />
    </div>
  );
}

/** Top-level route definitions for SSI Technology Solutions. */
export function AppRoutes() {
  return (
    <Routes>
      <Route path="*" element={<LandingPage />} />
    </Routes>
  );
}
