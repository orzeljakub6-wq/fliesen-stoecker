import React from "react";
import { usePageMeta } from "@/hooks/usePageMeta";
import { useJsonLd, breadcrumbLd } from "@/hooks/useJsonLd";
import PageHero from "@/components/ui/PageHero";
import PageBreadcrumb from "@/components/ui/PageBreadcrumb";
import Reveal from "@/components/ui/Reveal";
import SectionHeader from "@/components/ui/SectionHeader";
import ContactDetails from "@/components/contact/ContactDetails";
import MapEmbed from "@/components/contact/MapEmbed";
import ProjectForm from "@/components/lead/ProjectForm";
import ServiceReviews from "@/components/services/ServiceReviews";
import { IMG } from "@/lib/siteData";

const CRUMBS = [{ label: "Home", to: "/" }, { label: "Kontakt", to: "/kontakt" }];
const POINTS = ["Unverbindlich und kostenlos", "Termin in der Ausstellung möglich", "Fotos und Pläne können mitgeschickt werden"];

export default function Kontakt() {
  usePageMeta("Kontakt & Projektanfrage | Fliesen Stöcker Recklinghausen", "Kontaktieren Sie Fliesen Stöcker in Recklinghausen: Telefon, E-Mail, Adresse, Öffnungszeiten und mehrstufige Projektanfrage.");
  useJsonLd("breadcrumb", breadcrumbLd(CRUMBS));
  return (
    <>
      <PageHero image={IMG.meisterhaus_hecke} alt="Meisterhaus von Fliesen Stöcker an der Friedrich-Ebert-Straße" label="Kontakt" title="Sprechen wir über Ihr Projekt." text="Rufen Sie an, schreiben Sie uns oder nutzen Sie die Projektanfrage – wir melden uns persönlich." compact breadcrumb={<PageBreadcrumb items={CRUMBS} />} />

      <section className="section">
        <div className="container-x grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-5 min-w-0">
            <SectionHeader label="Kontaktdaten" title="So erreichen Sie uns." />
            <ContactDetails className="mt-8" showSocial />
          </Reveal>
          <Reveal className="lg:col-span-7" delay={0.1}><MapEmbed className="aspect-[4/3] lg:aspect-auto lg:h-full min-h-[340px]" /></Reveal>
        </div>
      </section>

      <section id="anfrage" className="bg-sand section">
        <div className="container-x grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <SectionHeader label="Projektanfrage" title="Beschreiben Sie Ihr Vorhaben in sechs Schritten." />
            <p className="mt-5 text-stone">Ein paar Angaben genügen, damit wir uns vorbereiten können. Sie erhalten keine Standardantwort, sondern einen persönlichen Rückruf – in der Regel innerhalb von zwei Werktagen.</p>
            <ul className="mt-6 space-y-2 text-[15px] text-stone">
              {POINTS.map((t) => <li key={t} className="flex items-center gap-3"><span className="h-1.5 w-1.5 rounded-full bg-bordeaux shrink-0" />{t}</li>)}
            </ul>
          </Reveal>
          <Reveal className="lg:col-span-8" delay={0.1}><ProjectForm /></Reveal>
        </div>
      </section>

      <ServiceReviews />
    </>
  );
}