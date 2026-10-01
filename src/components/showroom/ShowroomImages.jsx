import React, { useState } from "react";
import { Image } from "@/components/ui/image";
import Reveal from "@/components/ui/Reveal";
import Lightbox from "@/components/ui/Lightbox";
import { IMG } from "@/lib/siteData";

const ITEMS = [
  { src: IMG.echt_showroom, alt: "Musterständer, Musterdusche und Treppe in der Fliesenausstellung", caption: "Blick in die Ausstellung – Musterständer, Musterdusche und Treppenmuster", col: "md:col-span-12", aspect: "aspect-[16/9] md:aspect-[3/1]" },
  { src: IMG.echt_exterior, alt: "Meisterhaus von Fliesen Stöcker mit Ausstellung, Friedrich-Ebert-Str. 100", caption: "Das Meisterhaus mit Ausstellung und Parkplätzen direkt vor der Tür", col: "md:col-span-7", aspect: "aspect-[4/3]" },
  { src: IMG.naturstein, alt: "Natursteinmuster aus Travertin, Kalkstein, Schiefer und Marmor", col: "md:col-span-5", aspect: "aspect-[4/3] md:aspect-[4/5]" },
];

export default function ShowroomImages() {
  const [active, setActive] = useState(null);
  return (
    <div className="grid gap-4 md:gap-6 md:grid-cols-12 items-start">
      {ITEMS.map((it, i) => (
        <Reveal key={it.src} className={it.col} delay={i * 0.06}>
          <figure>
            <button type="button" onClick={() => setActive(i)} className={`group block w-full ${it.aspect} overflow-hidden rounded-[4px] bg-sand cursor-zoom-in`} aria-label={`Bild vergrößern: ${it.alt}`}>
              <Image src={it.src} alt={it.alt} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
            </button>
            {it.caption && <figcaption className="mt-2 text-xs text-stone">{it.caption}</figcaption>}
          </figure>
        </Reveal>
      ))}
      <Lightbox items={ITEMS} index={active} onChange={setActive} onClose={() => setActive(null)} />
    </div>
  );
}