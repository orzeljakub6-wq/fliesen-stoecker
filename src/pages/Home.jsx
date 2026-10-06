import React from "react";
import { usePageMeta } from "@/hooks/usePageMeta";
import Hero from "@/components/home/Hero";
import ReviewsStrip from "@/components/home/ReviewsStrip";
import ReviewsCarousel from "@/components/home/ReviewsCarousel";
import VisitSection from "@/components/home/VisitSection";
import ShowroomSection from "@/components/home/ShowroomSection";
import CraftSection from "@/components/home/CraftSection";
import FamilySection from "@/components/home/FamilySection";
import ServicesGrid from "@/components/home/ServicesGrid";
import BathroomSection from "@/components/home/BathroomSection";
import NetworkSection from "@/components/home/NetworkSection";
import ProjectsGallery from "@/components/home/ProjectsGallery";
import BeforeAfterSection from "@/components/home/BeforeAfterSection";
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
      <ReviewsStrip />
      <VisitSection />
      <ShowroomSection />
      <CraftSection />
      <FamilySection />
      <ReviewsCarousel className="" />
      <ServicesGrid />
      <BathroomSection />
      <NetworkSection />
      <ProjectsGallery />
      <BeforeAfterSection className="bg-sand" limit={6} />
      <LeadSection />
      <ContactSection />
    </>
  );
}