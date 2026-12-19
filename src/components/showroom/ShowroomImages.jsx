import React from "react";
import { Image } from "@/components/ui/image";
import { IMG } from "@/lib/siteData";

const ITEMS = [
  { src: IMG.echt_showroom, alt: "Überblick über die Fliesenausstellung", caption: "Blick in die Ausstellung" },
  { src: IMG.echt_exterior, alt: "Meisterhaus von Fliesen Stöcker mit Ausstellung, Friedrich-Ebert-Str. 100", caption: "Das Meisterhaus mit Ausstellung und Parkplätzen direkt vor der Tür" },
];

// Zwei Bilder im Einleitungsbereich der Ausstellungsseite (wie live).
export default function ShowroomImages() {
  return (
    <div className="grid grid-cols-2 gap-3 lg:col-span-7">
      {ITEMS.map((it) => (
        <figure key={it.src} className="col-span-2">
          <div className="bg-sand relative aspect-[16/9] overflow-hidden rounded-[4px]">
            <Image src={it.src} alt={it.alt} loading="lazy" className="h-full w-full object-cover" />
          </div>
          <figcaption className="text-stone mt-2 text-sm">{it.caption}</figcaption>
        </figure>
      ))}
    </div>
  );
}