import React from "react";
import { Link } from "react-router-dom";
import { usePageMeta } from "@/hooks/usePageMeta";
import { useJsonLd, breadcrumbLd } from "@/hooks/useJsonLd";
import PageHero from "@/components/ui/PageHero";
import SectionHeader from "@/components/ui/SectionHeader";
import FeatureList from "@/components/ui/FeatureList";
import CtaBand from "@/components/ui/CtaBand";
import { Image } from "@/components/ui/image";
import ServicesGrid from "@/components/home/ServicesGrid";
import ReviewsCarousel from "@/components/home/ReviewsCarousel";
import { LOCAL_PAGES } from "@/lib/localContent";

export default function LocalPage({ cityKey }) {
  const p = LOCAL_PAGES[cityKey];
  const crumbs = [{ label: "Startseite", to: "/" }, { label: `Fliesenleger ${p.city}`, to: p.path }];
  usePageMeta(p.seoTitle, p.seoDescription);
  useJsonLd("breadcrumb", breadcrumbLd(crumbs));
  const highlightsTitle = cityKey === "recklinghausen" ? "Was uns in Recklinghausen auszeichnet." : `Was Sie in ${p.city} von uns erwarten können.`;
  return (
    <>
      <PageHero image={p.image} alt={`Fliesen Stöcker – Fliesenleger für ${p.city}`} label={`Fliesenleger ${p.city}`} title={p.h1} text={p.intro} crumbs={crumbs}>
        <Link to="/kontakt#anfrage" className="btn-light">Projekt anfragen</Link>
        <Link to="/ausstellung" className="btn-ghost-light">Ausstellung ansehen</Link>
      </PageHero>

      <section className="section">
        <div className="container-x grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="text-stone space-y-5 text-lg lg:col-span-7">{p.paragraphs.map((t) => <p key={t.slice(0, 40)}>{t}</p>)}</div>
          <div className="lg:col-span-5">
            <div className="bg-sand relative aspect-[4/3] overflow-hidden rounded-[4px]">
              <Image src={p.image} alt={`Fliesenausstellung von Fliesen Stöcker, erreichbar aus ${p.city}`} loading="lazy" className="h-full w-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-sand">
        <div className="container-x">
          <SectionHeader className="mb-12" label="Ihre Vorteile" title={highlightsTitle} />
          <FeatureList items={p.highlights} cols="sm:grid-cols-3" />
        </div>
      </section>

      <ServicesGrid title={`Unsere Leistungen für ${p.city}`} />
      <ReviewsCarousel />

      <section className="section">
        <div className="container-x">
          <SectionHeader className="mb-8" label="Weitere Orte" title="Wir sind auch hier für Sie da." />
          <ul className="flex flex-wrap gap-3">
            {p.others.map((k) => <li key={k}><Link to={LOCAL_PAGES[k].path} className="btn-outline">Fliesenleger {LOCAL_PAGES[k].city}</Link></li>)}
          </ul>
        </div>
      </section>

      <CtaBand />
    </>
  );
}