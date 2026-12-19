import React from "react";
import { usePageMeta } from "@/hooks/usePageMeta";
import { useJsonLd, breadcrumbLd } from "@/hooks/useJsonLd";
import PageHero from "@/components/ui/PageHero";
import SectionHeader from "@/components/ui/SectionHeader";
import FeatureList from "@/components/ui/FeatureList";
import CtaBand from "@/components/ui/CtaBand";
import { Image } from "@/components/ui/image";
import TourEmbed from "@/components/contact/TourEmbed";
import ShowroomImages from "@/components/showroom/ShowroomImages";
import ShowroomGallery from "@/components/showroom/ShowroomGallery";
import ContactSection from "@/components/home/ContactSection";
import ReviewsCarousel from "@/components/home/ReviewsCarousel";
import { IMG } from "@/lib/siteData";

const CRUMBS = [{ label: "Startseite", to: "/" }, { label: "Ausstellung", to: "/ausstellung" }];
const AREAS = [
  { title: "Wandfliesen, Mosaik & Riemchen", text: "Für Bad, Küche und Wohnbereich – ob im klassischen Design oder auch modern bis extravagant." },
  { title: "Bodenfliesen", text: "Feinsteinzeug in Stein-, Beton-, Holz- oder Jugendstil-Optik für innen und außen." },
  { title: "Großformate", text: "Platten bis 120 × 270 cm – als Musterflächen im Raum zu sehen." },
  { title: "Naturstein", text: "Marmor, Travertin, Kalkstein und Schiefer – auf Wunsch mit Auswahl direkt beim Natursteinhändler." },
  { title: "Cotto", text: "Handgeformte Tonfliesen mit natürlicher Oberfläche – eines unserer Themen seit 1987." },
  { title: "Formate & Oberflächen", text: "Matt, poliert oder strukturiert, klein oder groß – direkt nebeneinander vergleichen." },
];

export default function Ausstellung() {
  usePageMeta("Fliesenausstellung in Recklinghausen | Fliesen Stöcker", "Die Fliesenausstellung von Fliesen Stöcker in Recklinghausen: Wandfliesen, Bodenfliesen, Großformate, Naturstein und Cotto – mit persönlicher Beratung und virtuellem Rundgang.");
  useJsonLd("breadcrumb", breadcrumbLd(CRUMBS));
  return (
    <>
      <PageHero image={IMG.echt_showroom} alt="Überblick über die Fliesenausstellung von Fliesen Stöcker" label="Ausstellung" title="Fliesenausstellung in Recklinghausen am Meisterhaus" text="Eine große, gut sortierte Auswahl an Wand- und Bodenfliesen, Großformaten, Naturstein und Cotto – mit Beratung von qualifizierten Mitarbeitern und Fliesenlegermeistern." crumbs={CRUMBS} />

      <section className="section">
        <div className="container-x grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeader label="Die Ausstellung" title="Große Auswahl, echte Musterflächen." text="Seit 1987 haben wir eine eigene Fliesenausstellung, 2007 ist sie ins Meisterhaus an der Friedrich-Ebert-Straße gezogen und 2015 um ein weiteres Gebäude mit 300 m² gewachsen. Hier sehen Sie Fliesen und Platten für innen und außen, für Wohn- und Geschäftsbereiche, klassisch oder modern." />
          </div>
          <ShowroomImages />
        </div>
      </section>

      <section className="section bg-sand">
        <div className="container-x">
          <SectionHeader className="mb-12" label="Sortiment" title="Was Sie bei uns sehen." />
          <FeatureList items={AREAS} cols="sm:grid-cols-2 lg:grid-cols-3" />
        </div>
      </section>

      <section className="section">
        <div className="container-x grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <SectionHeader label="Beratung" title="Beratung aus der Praxis – nicht aus dem Katalog." text="Bei der großen Materialvielfalt hilft eine erfahrene Beratung. Als Fliesenlegermeister vor Ort und als Sachverständige geben wir Ihnen praktische Tipps – zu Material, Aufbau und Pflege, aber auch zu Gestaltungsfragen. Bringen Sie Grundriss oder Fotos mit; auf Wunsch planen wir Ihr Bad in 3D." />
          </div>
          <div className="lg:col-span-6">
            <div className="bg-sand relative aspect-[4/3] overflow-hidden rounded-[4px]">
              <Image src={IMG.naturstein} alt="Natursteinmuster aus Travertin, Kalkstein, Schiefer und Marmor" loading="lazy" className="h-full w-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      <section id="rundgang" className="bg-anthracite text-bone section scroll-mt-24">
        <div className="container-x">
          <SectionHeader className="mb-10" label="Virtueller Rundgang" title="Fliesenausstellung virtuell entdecken" text="Sie möchten sich schon vor Ihrem Besuch einen Eindruck verschaffen? Mit unserem virtuellen Rundgang können Sie sich direkt durch unsere Ausstellung bewegen." light />
          <TourEmbed />
        </div>
      </section>

      <section className="section">
        <div className="container-x">
          <SectionHeader className="mb-12" label="Eindrücke" title="Ein Blick in die Ausstellung." />
          <ShowroomGallery />
        </div>
      </section>

      <ReviewsCarousel />
      <ContactSection label="Anfahrt & Öffnungszeiten" title="So finden Sie uns." />
      <CtaBand title="Vereinbaren Sie einen Beratungstermin in der Ausstellung." text="Unverbindlich anfragen – wir melden uns persönlich und besprechen die nächsten Schritte." primaryLabel="Beratung vereinbaren" />
    </>
  );
}