import React from "react";
import { Image } from "@/components/ui/image";
import Reveal from "@/components/ui/Reveal";
import SectionHeader from "@/components/ui/SectionHeader";
import { TEAM } from "@/lib/siteData";

export default function TeamSection() {
  if (TEAM.length === 0) return null;
  return (
    <section className="section">
      <div className="container-x">
        <Reveal><SectionHeader label="Team" title="Die Menschen hinter Fliesen Stöcker." className="mb-12" /></Reveal>
        <div className="grid gap-6 sm:grid-cols-2">
          {TEAM.map((m, i) => (
            <Reveal key={m.name} delay={(i % 4) * 0.06}>
              <div className="aspect-[4/3] overflow-hidden rounded-[4px] bg-sand">
                <Image src={m.photo_url} alt={m.name} loading="lazy" className="h-full w-full object-cover" />
              </div>
              <p className="mt-4 font-semibold">{m.name}</p>
              {m.role && <p className="text-sm text-stone">{m.role}</p>}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
