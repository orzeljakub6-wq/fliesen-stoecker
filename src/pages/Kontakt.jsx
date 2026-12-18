import React from "react";
import { usePageMeta } from "@/hooks/usePageMeta";
import { useJsonLd, breadcrumbLd } from "@/hooks/useJsonLd";
import PageHero from "@/components/ui/PageHero";
import SectionHeader from "@/components/ui/SectionHeader";
import ContactDetails from "@/components/contact/ContactDetails";
import MapEmbed from "@/components/contact/MapEmbed";
import ContactForm from "@/components/contact/ContactForm";
import { IMG } from "@/lib/siteData";

const CRUMBS = [{ label: "Startseite", to: "/" }, { label: "Kontakt", to: "/kontakt" }];
const POINTS = ["Unverbindlich und kostenlos", "Termin in der Ausstellung möglich", "Telefonisch erreichen Sie uns zu den Öffnungszeiten"];

export default function Kontakt() {
  usePageMeta("Kontakt & Projektanfrage Recklinghausen | Fliesen Stöcker", "Kontakt zu Fliesen Stöcker in Recklinghausen: Telefon, E-Mail, Adresse, Öffnungszeiten und Anfrageformular für Ihr Fliesenprojekt.");
  useJsonLd("breadcrumb", breadcrumbLd(CRUMBS));
  return (
    <>
      <PageHero image={IMG.meisterhaus_hecke} alt="Meisterhaus von Fliesen Stöcker an der Friedrich-Ebert-Straße in Recklinghausen" label="Kontakt" title="Kontakt zum Fliesenleger in Recklinghausen: Sprechen wir über Ihr Projekt" text="Rufen Sie an, schreiben Sie uns oder nutzen Sie das Anfrageformular – wir melden uns persönlich." compact crumbs={CRUMBS} />

      <section id="anfrage" className="section scroll-mt-24">
        <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <SectionHeader label="Projektanfrage" title="Beschreiben Sie Ihr Vorhaben." text="Ein paar Angaben genügen, damit wir uns vorbereiten können. Sie erhalten keine Standardantwort, sondern eine persönliche Rückmeldung." />
            <ul className="text-stone mt-8 space-y-2 text-[15px]">
              {POINTS.map((t) => <li key={t} className="border-bordeaux/60 border-l-2 pl-3">{t}</li>)}
            </ul>
          </div>
          <div className="lg:col-span-8"><ContactForm /></div>
        </div>
      </section>

      <section className="section bg-sand">
        <div className="container-x grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <SectionHeader className="mb-8" label="Kontaktdaten" title="So erreichen Sie uns." />
            <ContactDetails />
          </div>
          <div className="lg:col-span-6">
            <h2 className="sr-only">Anfahrt</h2>
            <MapEmbed />
          </div>
        </div>
      </section>
    </>
  );
}