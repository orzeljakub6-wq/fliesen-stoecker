import React from "react";
import { Image } from "@/components/ui/image";
import Reveal from "@/components/ui/Reveal";
import SectionHeader from "@/components/ui/SectionHeader";
import { TEAM } from "@/lib/siteData";

// Teamfoto im Originalformat (nicht beschnitten), mit Unterschrift.
export default function TeamSection() {
  if (TEAM.length === 0) return null;
  const member = TEAM[0];
  return (
    <section className="section">
      <div className="container-x grid gap-10 lg:gap-16 lg:grid-cols-12 lg:items-center">
        <Reveal className="lg:col-span-5">
          <figure className="rounded-[4px] bg-white border border-anthracite/10 overflow-hidden">
            <Image src={member.photo_url} alt={member.name} fittingType="fit" loading="lazy" className="w-full h-auto object-contain" />
            <figcaption className="px-4 py-3 text-sm text-stone">{member.name}</figcaption>
          </figure>
        </Reveal>
        <Reveal className="lg:col-span-7" delay={0.1}>
          <SectionHeader label="Team" title="Die Menschen hinter Fliesen Stöcker." />
          <p className="mt-5 text-lg text-stone">Fliesen Stöcker ist ein Familienbetrieb: Mit Markus und Patrick Stöcker, ihren Söhnen Philip, Noah und Robin sowie erfahrenen Mitarbeitern sind Sie von der Beratung in der Ausstellung bis zur Abnahme auf der Baustelle in guten Händen.</p>
        </Reveal>
      </div>
    </section>
  );
}
