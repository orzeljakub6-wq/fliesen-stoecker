import React from "react";
import { Link } from "react-router-dom";
import SectionHeader from "@/components/ui/SectionHeader";
import { IMG } from "@/lib/siteData";

const FACTS = [["1974", "Meisterbetrieb seit"], ["2002", "in zweiter Generation"], ["3.", "Generation im Betrieb"]];

export default function FamilySection() {
  return (
    <section className="section bg-sand">
      <div className="container-x grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <img src={IMG.echt_owners} alt="Markus und Patrick Stöcker, Geschäftsführer von Fliesen Stöcker" loading="lazy" className="h-auto w-full rounded-[4px]" />
        </div>
        <div className="lg:col-span-7">
          <SectionHeader label="Familienbetrieb" title="Markus und Patrick Stöcker – beide Meister, beide auf der Baustelle." text="1974 hat Bernhard Stöcker den Betrieb gegründet, 2002 haben seine Söhne übernommen. Heute arbeiten mit Philip, Noah und Robin Stöcker bereits die Enkel mit, welche auch schon die Meisterschule besuchen." />
          <dl className="mt-10 grid max-w-xl grid-cols-3 gap-6">
            {FACTS.map(([n, l]) => (
              <div key={l} className="border-bordeaux/60 border-t-2 pt-4">
                <dt className="text-stone order-2 mt-1 text-xs tracking-[0.1em] uppercase">{l}</dt>
                <dd className="font-heading text-bordeaux text-3xl font-bold md:text-4xl">{n}</dd>
              </div>
            ))}
          </dl>
          <Link to="/ueber-uns" className="text-link mt-8">Mehr über uns <span aria-hidden="true">→</span></Link>
        </div>
      </div>
    </section>
  );
}