import React from "react";
import { TIMELINE } from "@/lib/siteData";

// Chronik wie auf der Live-Website: senkrechte Linie mit Punkten.
export default function Timeline() {
  return (
    <ol className="border-bordeaux/30 relative ml-2 space-y-8 border-l md:ml-4">
      {TIMELINE.map((t) => (
        <li key={t.year} className="relative pl-7 md:pl-10">
          <span aria-hidden="true" className="bg-bordeaux absolute top-2 -left-[5px] h-2.5 w-2.5 rounded-full" />
          <p className="text-bordeaux font-heading text-sm font-bold tracking-wide">{t.year}</p>
          <h3 className="mt-1 text-lg md:text-xl">{t.title}</h3>
          <p className="text-stone mt-1 max-w-2xl text-[15px]">{t.text}</p>
        </li>
      ))}
    </ol>
  );
}