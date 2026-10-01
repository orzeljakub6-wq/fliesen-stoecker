import React, { useState } from "react";
import { Image } from "@/components/ui/image";
import Reveal from "@/components/ui/Reveal";
import Lightbox from "@/components/ui/Lightbox";

export default function ImageGrid({ items, cols = "md:grid-cols-3", aspect = "aspect-[4/3]" }) {
  const [active, setActive] = useState(null);
  return (
    <>
      <div className={`grid gap-4 md:gap-6 ${cols}`}>
        {items.map((item, i) => (
          <Reveal key={`${item.src}-${i}`} delay={(i % 3) * 0.06}>
            <figure>
              <button type="button" onClick={() => setActive(i)} className={`group block w-full ${aspect} overflow-hidden rounded-[4px] bg-sand cursor-zoom-in`} aria-label={`Bild vergrößern: ${item.alt}`}>
                <Image src={item.src} alt={item.alt} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]" />
              </button>
              {(item.title || item.category) && (
                <figcaption className="mt-3 flex items-baseline justify-between gap-4">
                  <span className="font-medium">{item.title}</span>
                  {item.category && <span className="text-xs uppercase tracking-[0.12em] text-bordeaux shrink-0">{item.category}</span>}
                </figcaption>
              )}
            </figure>
          </Reveal>
        ))}
      </div>
      <Lightbox items={items} index={active} onChange={setActive} onClose={() => setActive(null)} />
    </>
  );
}