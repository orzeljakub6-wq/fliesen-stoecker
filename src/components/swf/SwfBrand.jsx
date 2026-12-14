import React from "react";
import Reveal from "@/components/ui/Reveal";
import SectionHeader from "@/components/ui/SectionHeader";

const BLOCKS = [
  {
    title: "Über SCHÖNER WOHNEN",
    text: "SCHÖNER WOHNEN ist Europas größtes Wohnmagazin und die Marke rund um Einrichten und Wohnen. Das Magazin zeigt seit mehr als 60 Jahren Ideen für ein Zuhause, das zu Ihnen passt. Dahinter stehen Gestaltungskompetenz, Wertigkeit und ein Gespür für aktuelle Wohntrends.",
  },
  {
    title: "Über die SCHÖNER WOHNEN-Kollektion",
    text: "Unter dem Dach der SCHÖNER WOHNEN-Kollektion entstehen mit ausgewählten Herstellern Produkte für Zuhause, von Wandfarben über Tapeten bis zu Bodenbelägen. Jeder Partner bringt sein Handwerk und seine Materialkompetenz mit. Das Ergebnis: Produkte, die aufeinander abgestimmt sind und eine klare Designsprache teilen.",
  },
];

export default function SwfBrand() {
  return (
    <section className="section bg-anthracite text-bone">
      <div className="container-x">
        <Reveal><SectionHeader light label="Die Marke" title="Das steckt hinter dem Namen" /></Reveal>
        <div className="mt-12 md:mt-16 grid gap-10 md:grid-cols-2 md:gap-16">
          {BLOCKS.map((b, i) => (
            <Reveal key={b.title} delay={i * 0.1}>
              <div className="border-t border-brass pt-6">
                <h3 className="text-xl md:text-2xl text-bone">{b.title}</h3>
                <p className="mt-4 text-[17px] text-bone/80">{b.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}