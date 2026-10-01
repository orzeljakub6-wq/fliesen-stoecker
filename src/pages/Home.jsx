import React from "react";
import { usePageMeta } from "@/hooks/usePageMeta";
import Hero from "@/components/home/Hero";
import VisitSection from "@/components/home/VisitSection";
import ShowroomSection from "@/components/home/ShowroomSection";
import CraftSection from "@/components/home/CraftSection";
import FamilySection from "@/components/home/FamilySection";
import ServicesGrid from "@/components/home/ServicesGrid";
import BathroomSection from "@/components/home/BathroomSection";
import NetworkSection from "@/components/home/NetworkSection";
import ProjectsGallery from "@/components/home/ProjectsGallery";
import ReviewsSection from "@/components/home/ReviewsSection";
import LeadSection from "@/components/home/LeadSection";
import ContactSection from "@/components/home/ContactSection";

export default function Home() {
  usePageMeta(
    "Fliesen Stöcker – Fliesenleger Meisterbetrieb in Recklinghausen",
    "Fliesen Stöcker: Meisterbetrieb seit 1974 in Recklinghausen. Fliesenausstellung, Groß- und Einzelhandel und eigene Verlegung – Bäder, Wohnraum, Treppen, Terrassen, Naturstein und Cotto."
  );
  return (
    <>
      <Hero />
      <VisitSection />
      <ShowroomSection />
      <CraftSection />
      <FamilySection />
      <ServicesGrid />
      <BathroomSection />
      <NetworkSection />
      <ProjectsGallery />
      <ReviewsSection />
      <LeadSection />
      <ContactSection />
    </>
  );
}