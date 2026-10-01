import React from "react";
import { Link } from "react-router-dom";
import Reveal from "@/components/ui/Reveal";
import SectionHeader from "@/components/ui/SectionHeader";
import OwnersPhoto from "./OwnersPhoto";

const FACTS = [["1974", "Meisterbetrieb seit"], ["2002", "in zweiter Generation"], ["3.", "Generation im Betrieb"]];

export default function FamilySection() {
  return (
    <section className="bg-sand section">
      <div className="container-x grid gap-10 lg:gap-16 lg:grid-cols-12 lg:items-center">
        <Reveal className="lg:col-span-6"><OwnersPhoto /></Reveal>
        <Reveal className="lg:col-span-6" delay={0.1}>
          <SectionHeader label="Familienbetrieb" title="Markus und Patrick Stöcker – beide Meister, beide auf der Baustelle." />
          <p className="mt-5 text-stone text-lg">1974 hat Bernhard Stöcker den Betrieb gegründet, 2002 haben seine Söhne übernommen. Heute arbeiten mit Philip und Noah Stöcker bereits die Enkel mit. Wer bei uns berät, steht später auch selbst auf der Baustelle.</p>
          <dl className="mt-8 grid grid-cols-3 gap-4 border-t border-anthracite/10 pt-6">
            {FACTS.map(([n, l]) => (
              <div key={l}>
                <dt className="text-xs uppercase tracking-[0.12em] text-stone">{l}</dt>
                <dd className="mt-1 font-heading font-bold text-xl md:text-2xl">{n}</dd>
              </div>
            ))}
          </dl>
          <Link to="/ueber-uns" className="btn-outline mt-9">Über Fliesen Stöcker</Link>
        </Reveal>
      </div>
    </section>
  );
}