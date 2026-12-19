import React from "react";
import { usePageMeta } from "@/hooks/usePageMeta";
import { useJsonLd, breadcrumbLd } from "@/hooks/useJsonLd";
import PageHero from "@/components/ui/PageHero";
import SectionHeader from "@/components/ui/SectionHeader";
import FeatureList from "@/components/ui/FeatureList";
import CtaBand from "@/components/ui/CtaBand";
import Timeline from "@/components/about/Timeline";
import TeamSection from "@/components/about/TeamSection";
import MeisterSection from "@/components/about/MeisterSection";
import ReviewsCarousel from "@/components/home/ReviewsCarousel";
import { IMG } from "@/lib/siteData";

const CRUMBS = [{ label: "Startseite", to: "/" }, { label: "Über uns", to: "/ueber-uns" }];
const VALUES = [
  { title: "Erfahrung", text: "Seit 1974 Fliesenhandwerk in der Familie – mit Kenntnis der Bausubstanz in der Region." },
  { title: "Fachwissen", text: "Ständige Weiterbildung, Sachverständigenseminare und Zertifizierung für barrierefreies Wohnen." },
  { title: "Persönliche Beratung", text: "Sie sprechen mit denen, die Ihr Projekt auch umsetzen – von der Ausstellung bis zur Abnahme." },
  { title: "Regionale Verbundenheit", text: "Zu Hause in Recklinghausen, zwischen Ruhrgebiet und Münsterland. Kurze Wege, verlässliche Partner." },
];
const AREAS = ["Recklinghausen", "Herne", "Gelsenkirchen", "Kreis Recklinghausen", "Ruhrgebiet"];

export default function UeberUns() {
  usePageMeta("Über uns – Familienbetrieb seit 1974 | Fliesen Stöcker", "Fliesen Stöcker ist ein Fliesenleger-Meisterbetrieb aus Recklinghausen, seit 1974 in Familienhand – geführt von Markus und Patrick Stöcker.");
  useJsonLd("breadcrumb", breadcrumbLd(CRUMBS));
  return (
    <>
      <PageHero image="/images/familie-stoecker-treppe.jpg" alt="Familie Stöcker vor dem Meisterhaus in Recklinghausen" label="Über uns" title="Fliesenleger-Meisterbetrieb in Recklinghausen: ein Familienbetrieb seit 1974" text="Fliesenleger-Meisterbetrieb, Fliesenhandel und Ausstellung – geführt von Markus und Patrick Stöcker, mit der dritten Generation im Team." crumbs={CRUMBS} />

      <section className="section">
        <div className="container-x grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <img src={IMG.echt_owners} alt="Markus und Patrick Stöcker, Geschäftsführer von Fliesen Stöcker" loading="lazy" className="h-auto w-full rounded-[4px]" />
          </div>
          <div className="lg:col-span-7">
            <SectionHeader label="Geschäftsführung" title="Markus und Patrick Stöcker." />
            <div className="text-stone mt-6 max-w-2xl space-y-4 text-lg">
              <p>Beide sind gelernte Fliesenleger, haben 2001 ihre Meisterprüfung abgelegt und 2002 den Betrieb von ihrem Vater Bernhard Stöcker übernommen. Patrick Stöcker ist bis heute selbst auf den Baustellen tätig und zusätzlich Geschäftsführer der Handwerkerkooperation „Die Meister“.</p>
              <p>Markus Stöcker ist auch öffentlich bestellter und vereidigter Sachverständiger für das Fliesen-, Platten- und Mosaiklegerhandwerk.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-sand">
        <div className="container-x">
          <SectionHeader className="mb-12" label="Wer wir sind" title="Ein mittelständisches Familienunternehmen zwischen Ruhrgebiet und Münsterland." text="Gute Innengestaltung, hohe Qualität, Sicherheit, technischer Pfiff und termingerechte Ausführung – daran richten wir unsere Arbeit seit Jahrzehnten aus. Mit Philip, Noah und Robin Stöcker arbeitet inzwischen die dritte Generation im Betrieb mit." />
          <FeatureList items={VALUES} cols="sm:grid-cols-2 lg:grid-cols-4" />
        </div>
      </section>

      <section className="section">
        <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4"><SectionHeader label="Chronik" title="Stationen seit 1974." /></div>
          <div className="lg:col-span-8"><Timeline /></div>
        </div>
      </section>

      <TeamSection />
      <MeisterSection />
      <ReviewsCarousel />

      <section className="section">
        <div className="container-x grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5"><SectionHeader label="Einsatzgebiet" title="Hier sind wir für Sie im Einsatz." /></div>
          <ul className="flex flex-wrap content-start gap-2 lg:col-span-7">
            {AREAS.map((a) => <li key={a} className="border-anthracite/15 rounded-[4px] border px-4 py-2 text-[15px]">{a}</li>)}
          </ul>
        </div>
      </section>

      <CtaBand title="Lernen Sie uns persönlich kennen." text="In unserer Ausstellung in Recklinghausen oder bei einem Ortstermin – wir nehmen uns Zeit für Ihr Projekt." />
    </>
  );
}