import React from "react";
import { Link } from "react-router-dom";
import { Image } from "@/components/ui/image";
import Reveal from "@/components/ui/Reveal";
import SectionHeader from "@/components/ui/SectionHeader";
import { IMG, telHref } from "@/lib/siteData";
import { useSiteSettings } from "@/hooks/useSiteSettings";

export default function VisitSection() {
  const s = useSiteSettings();
  return (
    <section id="besuch" className="section">
      <div className="container-x grid gap-10 lg:gap-14 lg:grid-cols-12 lg:items-center">
        <Reveal className="lg:col-span-7">
          <div className="aspect-[4/3] overflow-hidden rounded-[4px] bg-sand">
            <Image src={IMG.echt_exterior} alt="Das Meisterhaus von Fliesen Stöcker in Recklinghausen von außen" loading="lazy" className="h-full w-full object-cover" />
          </div>
        </Reveal>
        <Reveal className="lg:col-span-5" delay={0.1}>
          <SectionHeader label="Besuchen Sie uns in Recklinghausen" title="Ausstellung, Beratung und Handwerk unter einem Dach." />
          <p className="mt-5 text-lg text-stone">Neben dem Meisterhaus an der Friedrich-Ebert-Straße finden Sie unsere Fliesenausstellung, den Groß- und Einzelhandel und die Menschen, die Ihre Fliesen später auch verlegen.</p>
          <address className="mt-8 not-italic border-y border-anthracite/10 py-6 grid sm:grid-cols-2 gap-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-stone">Adresse</p>
              <p className="mt-2 font-medium leading-snug">Fliesen-Stöcker<br />{s.street}<br />{s.zip} {s.city}</p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-stone">Telefon</p>
              <a href={telHref(s.phone)} className="mt-2 block font-medium hover:text-bordeaux">{s.phone}</a>
            </div>
          </address>
          <p className="mt-5 text-[15px] text-stone whitespace-pre-line">{s.opening_hours}</p>
          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <Link to="/ausstellung" className="btn-primary">Ausstellung entdecken</Link>
            <Link to="/kontakt" className="btn-outline">Anfahrt & Kontakt</Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}