import React from "react";
import SectionHeader from "@/components/ui/SectionHeader";
import ContactDetails from "@/components/contact/ContactDetails";
import MapEmbed from "@/components/contact/MapEmbed";

export default function ContactSection({ label = "Kontakt & Standort", title = "Besuchen Sie unsere Ausstellung in Recklinghausen.", className = "" }) {
  return (
    <section className={`section ${className}`}>
      <div className="container-x grid gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-6">
          <SectionHeader className="mb-8" label={label} title={title} />
          <ContactDetails />
        </div>
        <div className="lg:col-span-6">
          <MapEmbed />
        </div>
      </div>
    </section>
  );
}