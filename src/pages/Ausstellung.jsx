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
import TourEmbed from "@/components/contact/TourEmbed";
import OwnersPhoto from "@/components/home/OwnersPhoto";
import ShowroomImages from "@/components/showroom/ShowroomImages";
import ShowroomGallery from "@/components/showroom/ShowroomGallery";
import ContactSection from "@/components/home/ContactSection";
import { IMG } from "@/lib/siteData";

const CRUMBS = [{ label: "Home", to: "/" }, { label: "Ausstellung", to: "/ausstellung" }];
const AREAS = [
  { title: "Wandfliesen", text: "Für Bad, Küche und Wohnbereich – von klassischen Formaten bis zu großen, ruhigen Flächen." },
  { title: "Bodenfliesen", text: "Feinsteinzeug in Stein-, Beton- und Holzoptik für innen und außen." },
  { title: "Großformate", text: "Platten bis 120 × 120 cm und größer – als Musterflächen im Raum zu sehen." },
  { title: "Naturstein", text: "Marmor, Travertin, Kalkstein und Schiefer – auf Wunsch mit Auswahl direkt beim Natursteinhändler." },
  { title: "Cotto", text: "Handgeformte Tonfliesen mit natürlicher Oberfläche – eines unserer Themen seit 1987." },
  { title: "Formate & Oberflächen", text: "Matt, poliert oder strukturiert, klein oder groß – direkt nebeneinander vergleichen." },
];

export default function Ausstellung() {
  usePageMeta("Fliesenausstellung in Recklinghausen | Fliesen Stöcker", "Die Fliesenausstellung von Fliesen Stöcker in Recklinghausen: Wandfliesen, Bodenfliesen, Großformate, Naturstein und Cotto – mit persönlicher Beratung und virtuellem Rundgang.");
  useJsonLd("breadcrumb", breadcrumbLd(CRUMBS));
  return (
    <>
      <PageHero image={IMG.echt_showroom} alt="Fliesenausstellung von Fliesen Stöcker mit Musterständern" label="Ausstellung" title="Unsere Fliesenausstellung im Meisterhaus." text="Eine große, gut sortierte Auswahl an Wand- und Bodenfliesen, Großformaten, Naturstein und Cotto – mit Beratung von Fliesenlegermeistern." breadcrumb={<PageBreadcrumb items={CRUMBS} />}>
        <Link to="/kontakt#anfrage" className="btn-primary">Beratung vereinbaren</Link>
        <a href="#rundgang" className="btn-ghost-light">Virtueller Rundgang</a>
      </PageHero>

      <section className="section">
        <div className="container-x grid gap-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-5"><SectionHeader label="Die Ausstellung" title="Große Auswahl, echte Musterflächen." /></Reveal>
          <Reveal className="lg:col-span-7 space-y-5 text-lg text-stone" delay={0.1}>
            <p>Seit 1987 haben wir eine eigene Fliesenausstellung, 2007 ist sie ins Meisterhaus an der Friedrich-Ebert-Straße gezogen und 2015 um ein weiteres Gebäude mit 300 m² gewachsen. Hier sehen Sie Fliesen und Platten für innen und außen, für Wohn- und Geschäftsbereiche, klassisch oder modern.</p>
            <p>Fast alle Fliesen und Platten beziehen wir direkt ab Werk. Als eingetragener Groß- und Einzelhandel beliefern wir Privatkunden und Objekte bundesweit – und auch andere Fliesenverlegebetriebe. Sie müssen bei uns gekaufte Materialien selbstverständlich nicht von uns verlegen lassen.</p>
          </Reveal>
        </div>
      </section>

      <section className="pb-16 md:pb-24"><div className="container-x"><ShowroomImages /><ShowroomGallery /></div></section>

      <section className="bg-sand section">
        <div className="container-x">
          <Reveal><SectionHeader label="Sortiment" title="Was Sie bei uns sehen." className="mb-12" /></Reveal>
          <FeatureList items={AREAS} cols="sm:grid-cols-2 lg:grid-cols-3" />
        </div>
      </section>

      <section className="section">
        <div className="container-x grid gap-10 lg:gap-16 lg:grid-cols-12 lg:items-center">
          <Reveal className="lg:col-span-6"><OwnersPhoto /></Reveal>
          <Reveal className="lg:col-span-6" delay={0.1}>
            <SectionHeader label="Beratung" title="Beratung aus der Praxis – nicht aus dem Katalog." />
            <p className="mt-5 text-lg text-stone">Bei der großen Materialvielfalt hilft eine erfahrene Beratung. Als Fliesenlegermeister vor Ort und als Sachverständige geben wir Ihnen praktische Tipps – zu Material, Aufbau und Pflege, aber auch zu Gestaltungsfragen. Bringen Sie Grundriss oder Fotos mit; auf Wunsch planen wir Ihr Bad in 3D.</p>
            <Link to="/kontakt#anfrage" className="btn-primary mt-8">Beratung vereinbaren</Link>
          </Reveal>
        </div>
      </section>

      <section id="rundgang" className="bg-anthracite text-bone section">
        <div className="container-x">
          <Reveal className="grid gap-6 lg:grid-cols-12 lg:items-end mb-10">
            <SectionHeader className="lg:col-span-7" label="Virtueller Rundgang" title="Ausstellung virtuell entdecken" light />
            <p className="lg:col-span-5 text-lg text-bone/80">Sie möchten sich schon vor Ihrem Besuch einen Eindruck verschaffen? Mit unserem virtuellen Rundgang können Sie sich direkt durch unsere Ausstellung bewegen.</p>
          </Reveal>
          <Reveal><TourEmbed /></Reveal>
        </div>
      </section>

      <ContactSection label="Anfahrt & Öffnungszeiten" title="So finden Sie uns." buttons={false} />

      <CtaBand title="Vereinbaren Sie einen Beratungstermin in der Ausstellung." primary={{ label: "Beratung vereinbaren", to: "/kontakt#anfrage" }} secondary={{ label: "Leistungen ansehen", to: "/leistungen" }} />
    </>
  );
}