import React from "react";
import { Image } from "@/components/ui/image";
import SectionHeader from "@/components/ui/SectionHeader";
import { IMG } from "@/lib/siteData";

export default function TeamSection() {
  return (
    <section className="section bg-sand">
      <div className="container-x grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-6">
          <div className="bg-sand relative aspect-[4/3] overflow-hidden rounded-[4px]">
            <Image src={IMG.team_familie} alt="Mitarbeiter der Familie Stöcker" loading="lazy" focalPointY={0} className="h-full w-full object-cover object-top" />
          </div>
        </div>
        <div className="lg:col-span-6">
          <SectionHeader label="Team" title="Die Menschen hinter Fliesen Stöcker." text="Fliesen Stöcker ist ein Familienbetrieb: Mit Markus und Patrick Stöcker, ihren Söhnen Philip, Noah und Robin sowie erfahrenen Mitarbeitern sind Sie von der Beratung in der Ausstellung bis zur Abnahme auf der Baustelle in guten Händen." />
        </div>
      </div>
    </section>
  );
}