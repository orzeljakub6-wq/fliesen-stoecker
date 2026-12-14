import React from "react";
import Reveal from "@/components/ui/Reveal";
import SectionHeader from "@/components/ui/SectionHeader";
import { Image } from "@/components/ui/image";
import { SWF_COLLECTIONS } from "@/lib/swfContent";

// Gleichmäßiges Raster: einheitliches Bildformat 4:3, mittiger Zuschnitt ohne Verzerrung.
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
        <ul className="mt-10 md:mt-14 grid grid-cols-2 gap-x-3 gap-y-5 sm:grid-cols-3 md:gap-x-5 md:gap-y-7 lg:grid-cols-5">
          {SWF_COLLECTIONS.map((item) => (
            <li key={item.name} className="min-w-0">
              <Image src={item.src} alt={item.alt} loading="lazy" className="block w-full aspect-[4/3]" />
              <h3 className="mt-2 text-sm md:text-[15px] font-semibold leading-snug text-anthracite">{item.name}</h3>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}