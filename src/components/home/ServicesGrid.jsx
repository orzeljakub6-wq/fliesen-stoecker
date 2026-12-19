import React from "react";
import { Link } from "react-router-dom";
import SectionHeader from "@/components/ui/SectionHeader";
import ServiceTile from "./ServiceTile";
import { SERVICES } from "@/lib/siteData";

export default function ServicesGrid({ title = "Von der einzelnen Fläche bis zur kompletten Sanierung." }) {
  return (
    <section id="leistungen" className="section">
      <div className="container-x">
        <div className="mb-12 flex flex-col gap-6 md:mb-14 md:flex-row md:items-end md:justify-between">
          <SectionHeader label="Leistungen" title={title} />
          <Link to="/leistungen" className="text-link shrink-0 md:mb-2">Alle Leistungen <span aria-hidden="true">→</span></Link>
        </div>
        <ul className="grid gap-8 sm:grid-cols-2 md:gap-6 lg:grid-cols-4">
          {SERVICES.map((s, i) => (
            <li key={s.slug} className={i === 0 ? "sm:col-span-2" : ""}>
              <ServiceTile service={s} aspect={i === 0 ? "aspect-[4/3] lg:aspect-[16/9.4]" : "aspect-[4/3]"} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}