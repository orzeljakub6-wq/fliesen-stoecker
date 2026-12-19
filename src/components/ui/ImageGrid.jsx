import React, { useState } from "react";
import { Image } from "@/components/ui/image";
import Lightbox from "@/components/ui/Lightbox";

// Bildergalerie wie auf der Live-Website: Bildtitel als Verlauf-Overlay, Klick öffnet die Großansicht.
export default function ImageGrid({ items, cols = "sm:grid-cols-2 lg:grid-cols-3", aspect = "aspect-[4/3]" }) {
  const [active, setActive] = useState(null);
  return (
    <>
      <ul className={`grid gap-4 md:gap-5 ${cols}`}>
        {items.map((item, i) => (
          <li key={`${item.src}-${i}`}>
            <figure className="h-full">
              <button type="button" onClick={() => setActive(i)} className={`group bg-sand relative block w-full cursor-zoom-in overflow-hidden rounded-[4px] ${aspect}`} aria-label={`Bild vergrößern: ${item.title || item.alt}`}>
                <Image src={item.src} alt={item.alt} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]" />
                {(item.title || item.category) && (
                  <span className="from-anthracite/80 text-bone absolute inset-x-0 bottom-0 flex items-baseline justify-between gap-4 bg-gradient-to-t to-transparent p-4 pt-12 text-left">
                    <span className="font-medium">{item.title}</span>
                    <span className="text-bone/85 shrink-0 text-xs tracking-[0.12em] uppercase">{item.category}</span>
                  </span>
                )}
              </button>
            </figure>
          </li>
        ))}
      </ul>
      <Lightbox items={items} index={active} onChange={setActive} onClose={() => setActive(null)} />
    </>
  );
}