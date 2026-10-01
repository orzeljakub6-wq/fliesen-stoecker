import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import SectionHeader from "@/components/ui/SectionHeader";
import ServiceTile from "./ServiceTile";
import { SERVICES } from "@/lib/siteData";

export default function ServicesGrid() {
  const [first, ...rest] = SERVICES;
  return (
    <section id="leistungen" className="section">
      <div className="container-x">
        <Reveal className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12 md:mb-14">
          <SectionHeader label="Leistungen" title="Von der einzelnen Fläche bis zur kompletten Sanierung." />
          <Link to="/leistungen" className="text-link shrink-0 md:mb-2">Alle Leistungen <ArrowRight className="h-4 w-4" /></Link>
        </Reveal>
        <div className="grid gap-8 md:gap-6 md:grid-cols-2 lg:grid-cols-4">
          <div className="md:col-span-2"><ServiceTile service={first} index={0} aspect="aspect-[4/3] lg:aspect-[16/9.4]" /></div>
          {rest.slice(0, 2).map((s, i) => <ServiceTile key={s.slug} service={s} index={i + 1} />)}
        </div>
        <div className="mt-8 md:mt-10 grid gap-8 md:gap-6 md:grid-cols-2 lg:grid-cols-4">
          {rest.slice(2).map((s, i) => <ServiceTile key={s.slug} service={s} index={i + 3} />)}
        </div>
      </div>
    </section>
  );
}