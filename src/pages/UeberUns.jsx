import React from "react";
import { Link } from "react-router-dom";
import { usePageMeta } from "@/hooks/usePageMeta";
import { useJsonLd, breadcrumbLd } from "@/hooks/useJsonLd";
import PageHero from "@/components/ui/PageHero";
import PageBreadcrumb from "@/components/ui/PageBreadcrumb";
import SectionHeader from "@/components/ui/SectionHeader";
import FeatureList from "@/components/ui/FeatureList";
import Reveal from "@/components/ui/Reveal";
import CtaBand from "@/components/ui/CtaBand";
import SplitSection from "@/components/ui/SplitSection";
import Timeline from "@/components/about/Timeline";
import TeamSection from "@/components/about/TeamSection";
import OwnersPhoto from "@/components/home/OwnersPhoto";
import ServiceReviews from "@/components/services/ServiceReviews";
import MeisterSection from "@/components/about/MeisterSection";
import { IMG } from "@/lib/siteData";

const CRUMBS = [{ label: "Home", to: "/" }, { label: "Über uns", to: "/ueber-uns" }];
const VALUES = [
  { title: "Erfahrung", text: "Seit 1974 Fliesenhandwerk in der Familie – mit Kenntnis der Bausubstanz in der Region." },
  { title: "Fachwissen", text: "Ständige Weiterbildung, Sachverständigenseminare und Zertifizierung für barrierefreies Wohnen." },
  { title: "Persönliche Beratung", text: "Sie sprechen mit denen, die Ihr Projekt auch umsetzen – von der Ausstellung bis zur Abnahme." },
  { title: "Regionale Verbundenheit", text: "Zu Hause in Recklinghausen, zwischen Ruhrgebiet und Münsterland. Kurze Wege, verlässliche Partner." },
];

export default function UeberUns() {
  usePageMeta("Über uns – Familienbetrieb seit 1974 | Fliesen Stöcker", "Fliesen Stöcker ist ein Fliesenleger-Meisterbetrieb aus Recklinghausen, seit 1974 in Familienhand – geführt von Markus und Patrick Stöcker.");
  useJsonLd("breadcrumb", breadcrumbLd(CRUMBS));
  return (
    <>
      <PageHero image={IMG.echt_exterior} alt="Meisterhaus von Fliesen Stöcker in Recklinghausen" label="Über uns" title="Ein Familienbetrieb, der seit 1974 Fliesen verlegt." text="Fliesenleger-Meisterbetrieb, Fliesenhandel und Ausstellung – geführt von Markus und Patrick Stöcker, mit der dritten Generation im Team." breadcrumb={<PageBreadcrumb items={CRUMBS} />} />

      <section className="section">
        <div className="container-x grid gap-10 lg:gap-16 lg:grid-cols-12 lg:items-center">
          <Reveal className="lg:col-span-7"><OwnersPhoto /></Reveal>
          <Reveal className="lg:col-span-5" delay={0.1}>
            <SectionHeader label="Geschäftsführung" title="Markus und Patrick Stöcker." />
            <p className="mt-5 text-lg text-stone">Beide sind gelernte Fliesenleger, haben 2001 ihre Meisterprüfung abgelegt und 2002 den Betrieb von ihrem Vater Bernhard Stöcker übernommen. Patrick Stöcker ist bis heute selbst auf den Baustellen tätig und zusätzlich Geschäftsführer der Handwerkerkooperation „Die Meister“.</p>
            <p className="mt-4 text-lg text-stone">Markus Stöcker ist auch öffentlich bestellter und vereidigter Sachverständiger für das Fliesen-, Platten- und Mosaiklegerhandwerk.</p>
          </Reveal>
        </div>
      </section>

      <SplitSection image={IMG.echt_showroom} alt="Fliesenausstellung im Meisterhaus" className="bg-sand" reverse>
        <SectionHeader label="Wer wir sind" title="Ein mittelständisches Familienunternehmen zwischen Ruhrgebiet und Münsterland." />
        <p className="mt-5 text-lg text-stone">Gute Innengestaltung, hohe Qualität, Sicherheit, technischer Pfiff und termingerechte Ausführung – daran richten wir unsere Arbeit seit Jahrzehnten aus. Mit Philip, Noah und Robin Stöcker arbeitet inzwischen die dritte Generation im Betrieb mit.</p>
        <Link to="/ausstellung" className="btn-outline mt-8">Zur Ausstellung</Link>
      </SplitSection>

      <section className="section">
        <div className="container-x">
          <Reveal><SectionHeader label="Worauf wir Wert legen" title="Unser Verständnis von guter Arbeit." className="mb-12" /></Reveal>
          <FeatureList items={VALUES} />
        </div>
      </section>

      <section className="bg-sand section">
        <div className="container-x">
          <Reveal><SectionHeader label="Chronik" title="Stationen seit 1974." className="mb-14" /></Reveal>
          <Timeline />
        </div>
      </section>

      <TeamSection />
      <MeisterSection />
      <ServiceReviews />
      <CtaBand title="Lernen Sie uns persönlich kennen." text="In unserer Ausstellung in Recklinghausen oder bei einem Ortstermin – wir nehmen uns Zeit für Ihr Projekt." />
    </>
  );
}