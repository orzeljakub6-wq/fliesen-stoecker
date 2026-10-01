import React from "react";
import Reveal from "@/components/ui/Reveal";
import SectionHeader from "@/components/ui/SectionHeader";
import ProjectForm from "@/components/lead/ProjectForm";

export default function LeadSection() {
  return (
    <section id="anfrage" className="section">
      <div className="container-x grid gap-10 lg:grid-cols-12">
        <Reveal className="lg:col-span-4">
          <SectionHeader label="Projektanfrage" title="In sechs Schritten zur persönlichen Rückmeldung." />
          <p className="mt-5 text-stone text-lg">Beschreiben Sie Ihr Vorhaben in wenigen Klicks. Wir sichten Ihre Angaben und melden uns persönlich – in der Regel innerhalb von zwei Werktagen.</p>
        </Reveal>
        <Reveal className="lg:col-span-8" delay={0.1}><ProjectForm /></Reveal>
      </div>
    </section>
  );
}