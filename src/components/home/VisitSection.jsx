import React from "react";
import { Image } from "@/components/ui/image";
import SectionHeader from "@/components/ui/SectionHeader";
import { IMG } from "@/lib/siteData";

export default function VisitSection() {
  return (
    <section className="section">
      <div className="container-x grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <SectionHeader label="Besuchen Sie uns in Recklinghausen" title="Ausstellung, Beratung und Handwerk unter einem Dach." text="Neben dem Meisterhaus an der Friedrich-Ebert-Straße finden Sie unsere Fliesenausstellung, den Groß- und Einzelhandel und die Menschen, die Ihre Fliesen später auch verlegen." />
        </div>
        <div className="lg:col-span-7">
          <div className="bg-sand relative overflow-hidden rounded-[4px] aspect-[16/10]">
            <Image src={IMG.ausstellung_aussen} alt="Außenansicht der Fliesenausstellung von Fliesen Stöcker in Recklinghausen" loading="lazy" className="h-full w-full object-cover" />
          </div>
        </div>
      </div>
    </section>
  );
}