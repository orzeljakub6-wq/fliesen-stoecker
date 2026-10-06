import React from "react";
import { ArrowUpRight } from "lucide-react";
import { Image } from "@/components/ui/image";
import Reveal from "@/components/ui/Reveal";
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
    <section className="section border-t border-anthracite/10">
      <div className="container-x">
        <Reveal className="grid gap-8 lg:grid-cols-12 lg:items-end mb-12">
          <SectionHeader className="lg:col-span-7" label="Alles aus einer Hand" title="Gut vernetzt – als Teil des Netzwerks „Die Meister“." />
          <div className="lg:col-span-5">
            <p className="text-stone text-lg">Eine Sanierung endet selten an der Fliese. Die weiteren Gewerke führen spezialisierte Meisterbetriebe aus unserem Netzwerk aus – wir koordinieren, Sie haben einen Ansprechpartner.</p>
            <div className="mt-4 flex flex-wrap items-center gap-5">
              {s.logo_die_meister ? (
                <Image src={s.logo_die_meister} alt="Logo der Handwerkerkooperation „Die Meister“" fittingType="fit" className="h-12 w-auto" />
              ) : null}
              <a href={s.die_meister_url} target="_blank" rel="noopener noreferrer" className="text-link">Zum Netzwerk „Die Meister“ <ArrowUpRight className="h-4 w-4" /></a>
            </div>
          </div>
        </Reveal>
        <FeatureList items={POINTS} numbered />
      </div>
    </section>
  );
}