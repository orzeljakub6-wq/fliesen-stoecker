import React, { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { base44 } from "@/api/base44Client";
import { Image } from "@/components/ui/image";
import Reveal from "@/components/ui/Reveal";
import SectionHeader from "@/components/ui/SectionHeader";
import Lightbox from "@/components/ui/Lightbox";
import { PROJECTS } from "@/lib/siteData";

const SPANS = ["md:col-span-7 aspect-[4/3]", "md:col-span-5 aspect-[4/3] md:aspect-auto md:h-full", "md:col-span-4 aspect-[4/5]", "md:col-span-4 aspect-[4/5]", "md:col-span-4 aspect-[4/5]", "md:col-span-12 aspect-[21/9]"];

export default function ProjectsGallery() {
  const [active, setActive] = useState(null);
  const { data } = useQuery({
    queryKey: ["project-images-home"],
    queryFn: () => base44.entities.ProjectImage.filter({ visible: true, show_on_home: true }, "sort_order", 12),
  });
  const items = data?.length ? data.map((p) => ({ title: p.title, category: p.category, src: p.image_url, alt: p.alt || p.title || "Projektbild" })) : PROJECTS;

  return (
    <section id="projekte" className="section">
      <div className="container-x">
        <Reveal><SectionHeader label="Projekte & Inspiration" title="Bäder, Böden, Treppen und Terrassen." text="Beispiele aus den Bereichen, in denen wir täglich arbeiten – vom Bad über Außenbereiche bis zum kompletten Umbau." className="mb-12" /></Reveal>
        <div className="grid gap-4 md:gap-6 md:grid-cols-12">
          {items.map((p, i) => (
            <Reveal key={`${p.src}-${i}`} delay={(i % 3) * 0.06} className={`relative overflow-hidden rounded-[4px] bg-sand ${SPANS[i % SPANS.length]}`}>
              <button type="button" onClick={() => setActive(i)} className="group absolute inset-0 w-full h-full cursor-zoom-in" aria-label={`Bild vergrößern: ${p.title || p.alt}`}>
                <Image src={p.src} alt={p.alt} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]" />
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-anthracite/80 to-transparent p-4 pt-12 flex items-baseline justify-between gap-4 text-bone text-left">
                  <span className="font-medium">{p.title}</span>
                  <span className="text-xs uppercase tracking-[0.12em] text-bone/85 shrink-0">{p.category}</span>
                </span>
              </button>
            </Reveal>
          ))}
        </div>
      </div>
      <Lightbox items={items} index={active} onChange={setActive} onClose={() => setActive(null)} />
    </section>
  );
}