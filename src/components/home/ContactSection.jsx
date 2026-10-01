import React from "react";
import { Link } from "react-router-dom";
import Reveal from "@/components/ui/Reveal";
import SectionHeader from "@/components/ui/SectionHeader";
import ContactDetails from "@/components/contact/ContactDetails";
import MapEmbed from "@/components/contact/MapEmbed";

export default function ContactSection({ label = "Kontakt & Standort", title = "Besuchen Sie unsere Ausstellung in Recklinghausen.", buttons = true, className = "bg-sand" }) {
  return (
    <section id="kontakt" className={`section ${className}`}>
      <div className="container-x grid gap-10 lg:grid-cols-12">
        <Reveal className="lg:col-span-5 min-w-0">
          <SectionHeader label={label} title={title} />
          <ContactDetails className="mt-8" />
          {buttons && (
            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <Link to="/ausstellung" className="btn-primary">Ausstellung entdecken</Link>
              <Link to="/kontakt" className="btn-outline">Zur Kontaktseite</Link>
            </div>
          )}
        </Reveal>
        <Reveal className="lg:col-span-7" delay={0.1}>
          <MapEmbed className="aspect-[4/3] lg:aspect-auto lg:h-full min-h-[340px]" />
        </Reveal>
      </div>
    </section>
  );
}