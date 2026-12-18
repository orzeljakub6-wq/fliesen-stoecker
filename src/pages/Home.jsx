import React from "react";
import { usePageMeta } from "@/hooks/usePageMeta";
import Hero from "@/components/home/Hero";
import ReviewsCarousel from "@/components/home/ReviewsCarousel";
import VisitSection from "@/components/home/VisitSection";
import ShowroomSection from "@/components/home/ShowroomSection";
import ServicesGrid from "@/components/home/ServicesGrid";
import CraftSection from "@/components/home/CraftSection";
import FamilySection from "@/components/home/FamilySection";
import NetworkSection from "@/components/home/NetworkSection";
import ProjectsGallery from "@/components/home/ProjectsGallery";
import FaqSection from "@/components/ui/FaqSection";
import ContactSection from "@/components/home/ContactSection";
import CtaBand from "@/components/ui/CtaBand";
import { HOME_FAQ } from "@/lib/siteData";

export default function Home() {
  usePageMeta(
    "Fliesenleger Recklinghausen – Meisterbetrieb | Fliesen Stöcker",
    "Fliesenleger-Meisterbetrieb seit 1974 in Recklinghausen: Fliesenausstellung, Groß- und Einzelhandel und eigene Verlegung für Bäder, Wohnraum und Terrassen."
  );
  return (
    <>
      <Hero />
      <ReviewsCarousel />
      <VisitSection />
      <ShowroomSection />
      <ServicesGrid />
      <CraftSection />
      <FamilySection />
      <NetworkSection />
      <ProjectsGallery />
      <FaqSection title="Fragen rund um Fliesen, Ausstellung und Verlegung in Recklinghausen" items={HOME_FAQ} />
      <ContactSection />
      <CtaBand />
    </>
  );
}