import React, { useState } from "react";
import { Image } from "@/components/ui/image";
import SectionHeader from "@/components/ui/SectionHeader";
import Lightbox from "@/components/ui/Lightbox";
import { PROJECTS } from "@/lib/siteData";

export default function ProjectsGallery() {
  const [active, setActive] = useState(null);
  return (
    <section className="section bg-sand">
      <div className="container-x">
        <SectionHeader className="mb-12" label="Projekte & Inspiration" title="Bäder, Böden, Treppen und Terrassen." text="Beispiele aus den Bereichen, in denen wir täglich arbeiten – vom Bad über Außenbereiche bis zum kompletten Umbau." />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 md:gap-5">
          {PROJECTS.map((p, i) => (
            <li key={`${p.src}-${i}`}>
              <figure className="h-full">
                <button type="button" onClick={() => setActive(i)} className="group bg-sand relative block w-full cursor-zoom-in overflow-hidden rounded-[4px] aspect-[4/3]" aria-label={`Bild vergrößern: ${p.title}`}>
                  <Image src={p.src} alt={p.alt} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]" />
                  <span className="from-anthracite/80 text-bone absolute inset-x-0 bottom-0 flex items-baseline justify-between gap-4 bg-gradient-to-t to-transparent p-4 pt-12 text-left">
                    <span className="font-medium">{p.title}</span>
                    <span className="text-bone/85 shrink-0 text-xs tracking-[0.12em] uppercase">{p.category}</span>
                  </span>
                </button>
              </figure>
            </li>
          ))}
        </ul>
      </div>
      <Lightbox items={PROJECTS} index={active} onChange={setActive} onClose={() => setActive(null)} />
    </section>
  );
}