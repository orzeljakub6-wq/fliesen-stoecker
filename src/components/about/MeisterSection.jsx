import React from "react";
import SectionHeader from "@/components/ui/SectionHeader";
import { useSiteSettings } from "@/hooks/useSiteSettings";

export default function MeisterSection() {
  const s = useSiteSettings();
  return (
    <section className="section">
      <div className="container-x grid gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-7">
          <SectionHeader label="Handwerkerkooperation" title="Handwerkerkooperation „Die Meister“" text="Fliesen Stöcker gehört zu den Mitbegründern der Kooperation und ist seit rund 25 Jahren Mitglied und Partner der Handwerkerkooperation „Die Meister“. „Die Meister“ verbindet selbstständige, erfahrene Meisterbetriebe zu einem eingespielten Team – für Bau, Umbau und Modernisierung aus einer Hand." />
          <p className="text-stone mt-4 max-w-xl text-lg">Als autorisierte SECOIN Berater sind wir außerdem Fachbetrieb für die Zementfliesenverlegung.</p>
          <a href={s.die_meister_url} target="_blank" rel="noopener noreferrer" className="text-link mt-6">Zur Website von „Die Meister“ <span aria-hidden="true">↗</span></a>
        </div>
        <div className="lg:col-span-5">
          <img src={s.logo_die_meister} alt="Die Meister – Handwerkerkooperation" loading="lazy" className="h-20 w-auto" />
        </div>
      </div>
    </section>
  );
}