import React from "react";
import Reveal from "@/components/ui/Reveal";
import SectionHeader from "@/components/ui/SectionHeader";
import { Image } from "@/components/ui/image";
import { SWF_COLLECTIONS } from "@/lib/swfContent";

// Zeilen-Galerie: Jedes Bild behält sein Originalformat (kein Beschnitt),
// Breite proportional zum Seitenverhältnis, Reihenfolge von links nach rechts.
export default function SwfCollections() {
  return (
    <section id="kollektionen" className="section bg-bone">
      <div className="container-x">
        <Reveal>
          <SectionHeader
            label="Kollektionen"
            title="Entdecken Sie die Kollektionen von SCHÖNER WOHNEN-Fliesen"
            text="Stein, Holz oder Beton: Wählen Sie die Optik, die zu Ihnen passt. Welche Fliese in Ihren Raum gehört, zeigen wir Ihnen in unserer Ausstellung."
          />
        </Reveal>
        <ul className="mt-12 md:mt-16 flex flex-wrap gap-x-4 gap-y-8 md:gap-x-6 md:gap-y-10 [--row-h:150px] md:[--row-h:180px] lg:[--row-h:200px]">
          {SWF_COLLECTIONS.map((item, i) => {
            const r = item.width / item.height;
            return (
              <li key={item.name} className="min-w-0" style={{ flex: `${r} 1 calc(${r} * var(--row-h))` }}>
                <Image src={item.src} originWidth={item.width} originHeight={item.height} alt={item.alt} loading="lazy" className="block w-full" />
                <h3 className="mt-3 flex items-baseline gap-3 text-base md:text-lg font-semibold text-anthracite">
                  <span className="text-xs font-medium tabular-nums text-stone" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                  {item.name}
                </h3>
              </li>
            );
          })}
          <li aria-hidden="true" className="h-0" style={{ flex: "100 1 0px" }} />
        </ul>
      </div>
    </section>
  );
}