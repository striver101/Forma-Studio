import HeroSection from "@/components/sections/HeroSection";
import PrinciplesSection from "@/components/sections/PrinciplesSection";
import AboutSection from "@/components/sections/AboutSection";
import ServicesSection from "@/components/sections/ServicesSection";
import ProjectsSection from "@/components/sections/ProjectsSection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import ContactSection from "@/components/sections/ContactSection";
import CtaBand from "@/components/CtaBand";
import FloatingContact from "@/components/FloatingContact";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      {/* <PrinciplesSection /> */}
      <AboutSection />
      <ServicesSection />
      <ProjectsSection />
      <TestimonialsSection />
      <CtaBand />
      <ContactSection />
      <FloatingContact />
    </>
  );
}
