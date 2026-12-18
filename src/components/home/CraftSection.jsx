import React from "react";
import SectionHeader from "@/components/ui/SectionHeader";
import FeatureList from "@/components/ui/FeatureList";

const POINTS = [
  { title: "Großformate", text: "Auch Beläge größer als 1 m² – mit abgestimmten Verlegesystemen der Bindemittelhersteller." },
  { title: "Außenbereiche", text: "Drainage- bzw. Einkornmörtel – für einen sicheren und dauerhaften Bodenbelag ohne Frostschäden." },
  { title: "Naturstein & Cotto", text: "Materialgerechte Verlegung, Behandlung und Pflegehinweise für jeden Stein." },
];

export default function CraftSection() {
  return (
    <section className="section">
      <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <SectionHeader label="Eigene Verlegung" title="Verlegung – wir wissen, wovon wir reden." text="Wir sind nicht nur Fliesenhandel. Unsere eigenen Fliesenleger verlegen, was Sie in der Ausstellung aussuchen. Unser gesamtes Fliesenlegerteam besteht aus Mitgliedern der Familie Stöcker – Markus Stöcker ist zudem öffentlich bestellter und vereidigter Sachverständiger des Fliesenlegerhandwerks." />
        </div>
        <div className="lg:col-span-7">
          <FeatureList items={POINTS} cols="sm:grid-cols-3" />
        </div>
      </div>
    </section>
  );
}