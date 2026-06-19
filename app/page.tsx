import { AboutSection } from "@/components/AboutSection";
import { AdmissionsSection } from "@/components/AdmissionsSection";
import { ActivitiesSection } from "@/components/ActivitiesSection";
import { BackToTop } from "@/components/BackToTop";
import { BilingualSection } from "@/components/BilingualSection";
import { ChristCenteredSection } from "@/components/ChristCenteredSection";
import { ContactSection } from "@/components/ContactSection";
import { FAQSection } from "@/components/FAQSection";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { Footer } from "@/components/Footer";
import { GalleryCarousel } from "@/components/GalleryCarousel";
import { Hero } from "@/components/Hero";
import { LevelsSection } from "@/components/LevelsSection";
import { LocationSection } from "@/components/LocationSection";
import { Navbar } from "@/components/Navbar";
import { PillarsSection } from "@/components/PillarsSection";
import { StatsSection } from "@/components/StatsSection";
import { TestimonialsSection } from "@/components/TestimonialsSection";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="overflow-hidden">
        <Hero />
        <AboutSection />
        <LevelsSection />
        <PillarsSection />
        <BilingualSection />
        <ChristCenteredSection />
        <StatsSection />
        <GalleryCarousel />
        <ActivitiesSection />
        <TestimonialsSection />
        <AdmissionsSection />
        <FAQSection />
        <LocationSection />
        <ContactSection />
      </main>
      <Footer />
      <FloatingWhatsApp />
      <BackToTop />
    </>
  );
}
