import React, { useState } from "react";
import Reveal from "@/components/ui/Reveal";
import SectionHeader from "@/components/ui/SectionHeader";
import Lightbox from "@/components/ui/Lightbox";
import { Image } from "@/components/ui/image";
import { SWF_COLLECTIONS } from "@/lib/swfContent";

// Großansicht zeigt das unveränderte Originalbild mit Kollektionsnamen.
const LIGHTBOX_ITEMS = SWF_COLLECTIONS.map((c) => ({ src: c.src, alt: c.alt, title: c.name }));

// Gleichmäßiges Raster: einheitliches Bildformat 4:3, mittiger Zuschnitt ohne Verzerrung.
export default function SwfCollections() {
  const [active, setActive] = useState(null);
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
          {SWF_COLLECTIONS.map((item, i) => (
            <li key={item.name} className="min-w-0">
              <button type="button" onClick={() => setActive(i)} className="group block w-full text-left cursor-zoom-in" aria-label={`${item.name} vergrößert ansehen`}>
                <div className="overflow-hidden">
                  <Image src={item.src} alt={item.alt} loading="lazy" className="block w-full aspect-[4/3] transition-transform duration-500 ease-out group-hover:scale-[1.03]" />
                </div>
                <h3 className="mt-2 text-sm md:text-[15px] font-semibold leading-snug text-anthracite group-hover:text-bordeaux transition-colors">{item.name}</h3>
              </button>
            </li>
          ))}
        </ul>
      </div>
      <Lightbox items={LIGHTBOX_ITEMS} index={active} onChange={setActive} onClose={() => setActive(null)} />
    </section>
  );
}