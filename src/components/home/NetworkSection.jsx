import React from "react";
import SectionHeader from "@/components/ui/SectionHeader";
import FeatureList from "@/components/ui/FeatureList";
import { useSiteSettings } from "@/hooks/useSiteSettings";

const POINTS = [
  { title: "Abgestimmte Gewerke", text: "Die Reihenfolge der Arbeiten wird vorab festgelegt – ohne Stillstand zwischen den Fachbetrieben." },
  { title: "Kurze Wege", text: "Sie sprechen mit uns. Wir sprechen mit den Partnerbetrieben." },
  { title: "Erfahrene Partner", text: "Sanitär, Elektrik, Trockenbau, Maler… Alle Gewerke rund ums Haus – Meisterbetriebe aus der Region, mit denen wir seit Jahren arbeiten." },
  { title: "Sauberer Projektablauf", text: "Termine, Übergaben und Schnittstellen werden koordiniert – bis zur gemeinsamen Abnahme." },
];

export default function NetworkSection() {
  const s = useSiteSettings();
  return (
    <section className="section">
      <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <SectionHeader label="Alles aus einer Hand" title="Gut vernetzt – als Teil des Netzwerks „Die Meister“." text="Eine Sanierung endet selten an der Fliese. Die weiteren Gewerke führen spezialisierte Meisterbetriebe aus unserem Netzwerk aus – wir koordinieren, Sie haben einen Ansprechpartner." />
          <a href={s.die_meister_url} target="_blank" rel="noopener noreferrer" className="mt-8 inline-block">
            <img src={s.logo_die_meister} alt="Die Meister – Handwerkerkooperation (zur Website)" className="h-16 w-auto" />
          </a>
        </div>
        <div className="lg:col-span-7">
          <FeatureList items={POINTS} cols="sm:grid-cols-2" />
        </div>
      </div>
    </section>
  );
}