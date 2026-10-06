import React from "react";
import { Link } from "react-router-dom";
import { Image } from "@/components/ui/image";
import Reveal from "@/components/ui/Reveal";
import SectionHeader from "@/components/ui/SectionHeader";
import { IMG } from "@/lib/siteData";

const POINTS = [
  { title: "Großformate", text: "Auch Beläge größer als 1 m² – mit abgestimmten Verlegesystemen der Bindemittelhersteller." },
  { title: "Außenbereiche", text: "Drainage- bzw. Einkornmörtel – für einen sicheren und dauerhaften Bodenbelag ohne Frostschäden." },
  { title: "Naturstein & Cotto", text: "Materialgerechte Verlegung, Behandlung und Pflegehinweise für jeden Stein." },
];

export default function CraftSection() {
  return (
    <section id="verlegung" className="section">
      <div className="container-x grid gap-10 lg:gap-16 lg:grid-cols-12">
        <div className="lg:col-span-6 grid grid-cols-5 gap-4 md:gap-6 items-start">
          <Reveal className="col-span-3">
            <figure>
              <div className="aspect-[3/4] overflow-hidden rounded-[4px] bg-sand">
                <Image src={IMG.echt_verlegung} alt="Mit Glasmosaik geflieste Sitzbank auf großformatigem Bodenbelag – Kundenprojekt" loading="lazy" className="h-full w-full object-cover" />
              </div>
              <figcaption className="mt-2 text-xs text-stone">Mosaikbank auf Großformat – aus einem Kundenprojekt</figcaption>
            </figure>
          </Reveal>
          <Reveal className="col-span-2 mt-12 md:mt-20" delay={0.08}>
            <div className="aspect-[4/5] overflow-hidden rounded-[4px] bg-sand">
              <Image src={IMG.handwerk} alt="Großformatige Bodenfliesen während der Verlegung mit Nivelliersystem" loading="lazy" className="h-full w-full object-cover" />
            </div>
          </Reveal>
        </div>
        <Reveal className="lg:col-span-6 lg:pt-6" delay={0.1}>
          <SectionHeader label="Eigene Verlegung" title="Verlegung – wir wissen, wovon wir reden." />
          <p className="mt-5 text-lg text-stone">Wir sind nicht nur Fliesenhandel. Unsere eigenen Fliesenleger verlegen, was Sie in der Ausstellung aussuchen. Unser gesamtes Fliesenlegerteam besteht aus Mitgliedern der Familie Stöcker – Markus Stöcker ist zudem öffentlich bestellter und vereidigter Sachverständiger des Fliesenlegerhandwerks.</p>
          <ul className="mt-8 divide-y divide-anthracite/10 border-y border-anthracite/10">
            {POINTS.map((p) => (
              <li key={p.title} className="py-4 grid sm:grid-cols-3 gap-1 sm:gap-4">
                <span className="font-semibold">{p.title}</span>
                <span className="sm:col-span-2 text-[15px] text-stone">{p.text}</span>
              </li>
            ))}
          </ul>
          <Link to="/leistungen" className="btn-outline mt-9">Unsere Leistungen</Link>
        </Reveal>
      </div>
    </section>
  );
}