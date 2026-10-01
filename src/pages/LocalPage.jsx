import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { usePageMeta } from "@/hooks/usePageMeta";
import { useJsonLd, breadcrumbLd } from "@/hooks/useJsonLd";
import PageHero from "@/components/ui/PageHero";
import PageBreadcrumb from "@/components/ui/PageBreadcrumb";
import SectionHeader from "@/components/ui/SectionHeader";
import FeatureList from "@/components/ui/FeatureList";
import Reveal from "@/components/ui/Reveal";
import CtaBand from "@/components/ui/CtaBand";
import ServiceTile from "@/components/home/ServiceTile";
import ReviewsSection from "@/components/home/ReviewsSection";
import ContactSection from "@/components/home/ContactSection";
import { SERVICES } from "@/lib/siteData";
import { LOCAL_PAGES } from "@/lib/localContent";

export default function LocalPage({ cityKey }) {
  const p = LOCAL_PAGES[cityKey];
  const crumbs = [{ label: "Home", to: "/" }, { label: `Fliesenleger ${p.city}`, to: p.path }];
  usePageMeta(p.seoTitle, p.seoDescription);
  useJsonLd("breadcrumb", breadcrumbLd(crumbs));
  return (
    <>
      <PageHero image={p.image} alt={`Fliesenarbeiten für ${p.city}`} label={`Fliesenleger · ${p.city}`} title={p.h1} text={p.intro} breadcrumb={<PageBreadcrumb items={crumbs} />}>
        <Link to="/kontakt#anfrage" className="btn-primary">Projekt anfragen</Link>
        <Link to="/ausstellung" className="btn-ghost-light">Ausstellung entdecken</Link>
      </PageHero>

      <section className="section">
        <div className="container-x grid gap-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-4"><SectionHeader label={p.city} title={`Fliesenarbeiten in ${p.city}`} /></Reveal>
          <Reveal className="lg:col-span-8 space-y-5 text-lg text-stone" delay={0.1}>{p.paragraphs.map((t) => <p key={t.slice(0, 40)}>{t}</p>)}</Reveal>
        </div>
      </section>

      <section className="bg-sand section">
        <div className="container-x">
          <Reveal><SectionHeader label="Darum Fliesen Stöcker" title={`Was Kunden aus ${p.city} bei uns erwartet.`} className="mb-12" /></Reveal>
          <FeatureList items={p.highlights} cols="md:grid-cols-3" />
        </div>
      </section>

      <section className="section">
        <div className="container-x">
          <Reveal className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
            <SectionHeader label="Leistungen" title={`Unsere Leistungen für ${p.city}.`} />
            <Link to="/leistungen" className="text-link shrink-0 md:mb-2">Alle Leistungen <ArrowRight className="h-4 w-4" /></Link>
          </Reveal>
          <div className="grid gap-8 md:gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICES.slice(0, 4).map((s, i) => <ServiceTile key={s.slug} service={s} index={i} />)}
          </div>
        </div>
      </section>

      <section className="border-t border-anthracite/10">
        <div className="container-x py-10 flex flex-wrap items-center gap-x-6 gap-y-2 text-[15px]">
          <span className="text-stone">Weitere Regionen:</span>
          {p.others.map((k) => <Link key={k} to={LOCAL_PAGES[k].path} className="text-link">Fliesenleger {LOCAL_PAGES[k].city}</Link>)}
          <Link to="/ueber-uns" className="text-link">Über Fliesen Stöcker</Link>
        </div>
      </section>

      <ReviewsSection limit={3} />
      <ContactSection className="bg-bone" />
      <CtaBand title={`Sie planen ein Projekt in ${p.city}?`} text="Beschreiben Sie Ihr Vorhaben – wir melden uns persönlich und vereinbaren einen Termin in der Ausstellung oder bei Ihnen vor Ort." />
    </>
  );
}