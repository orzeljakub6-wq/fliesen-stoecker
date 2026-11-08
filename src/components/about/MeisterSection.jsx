import React from "react";
import { ArrowUpRight } from "lucide-react";
import { Image } from "@/components/ui/image";
import Reveal from "@/components/ui/Reveal";
import SectionHeader from "@/components/ui/SectionHeader";
import { useSiteSettings } from "@/hooks/useSiteSettings";

// Handwerkerkooperation „Die Meister“ – mit Logo und Link zur Kooperations-Website.
export default function MeisterSection() {
  const settings = useSiteSettings();
  return (
    <section id="die-meister" className="bg-sand section">
      <div className="container-x grid gap-10 lg:gap-16 lg:grid-cols-12 lg:items-center">
        <Reveal className="lg:col-span-7">
          <SectionHeader label="Handwerkerkooperation" title="Handwerkerkooperation „Die Meister“" />
          <p className="mt-5 text-lg text-stone">Fliesen Stöcker gehört zu den Mitbegründern der Kooperation und ist seit rund 25 Jahren Mitglied und Partner der Handwerkerkooperation „Die Meister“. „Die Meister“ verbindet selbstständige, erfahrene Meisterbetriebe zu einem eingespielten Team – für Bau, Umbau und Modernisierung aus einer Hand, mit abgestimmten Abläufen und einem zentralen Ansprechpartner.</p>
          <a href={settings.die_meister_url} target="_blank" rel="noopener noreferrer" className="btn-outline mt-8">Zur Website von „Die Meister“ <ArrowUpRight className="h-4 w-4" /></a>
        </Reveal>
        <Reveal className="lg:col-span-5" delay={0.1}>
          <a href={settings.die_meister_url} target="_blank" rel="noopener noreferrer" aria-label="Zur Website der Handwerkerkooperation „Die Meister“" className="flex items-center justify-center rounded-[4px] border border-anthracite/10 bg-white p-10">
            <Image src={settings.logo_die_meister} alt="Logo der Handwerkerkooperation „Die Meister“" fittingType="fit" className="h-auto w-full max-w-[320px] object-contain" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
