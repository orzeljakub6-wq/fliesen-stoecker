import React from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { usePageMeta } from "@/hooks/usePageMeta";
import { useJsonLd, breadcrumbLd, AREA_SERVED } from "@/hooks/useJsonLd";
import PageHero from "@/components/ui/PageHero";
import PageBreadcrumb from "@/components/ui/PageBreadcrumb";
import SplitSection from "@/components/ui/SplitSection";
import FeatureList from "@/components/ui/FeatureList";
import ImageGrid from "@/components/ui/ImageGrid";
import SectionHeader from "@/components/ui/SectionHeader";
import Reveal from "@/components/ui/Reveal";
import CtaBand from "@/components/ui/CtaBand";
import { Image } from "@/components/ui/image";
import BeforeAfterSection from "@/components/home/BeforeAfterSection";
import ServiceNav from "@/components/services/ServiceNav";
import ServiceFaq from "@/components/services/ServiceFaq";
import { SERVICES, SITE_URL } from "@/lib/siteData";
import { SERVICE_PAGES } from "@/lib/servicesContent";

export default function ServiceDetail() {
  const { slug } = useParams();
  const service = SERVICES.find((s) => s.slug === slug);
  const page = SERVICE_PAGES[slug];
  const crumbs = service ? [{ label: "Home", to: "/" }, { label: "Leistungen", to: "/leistungen" }, { label: service.title, to: service.href }] : [];
  usePageMeta(page?.seoTitle || "Leistungen | Fliesen Stöcker", page?.seoDescription || "");
  useJsonLd("breadcrumb", service ? breadcrumbLd(crumbs) : null);
  useJsonLd("service", service ? {
    "@context": "https://schema.org", "@type": "Service", name: service.title, description: page.seoDescription, url: SITE_URL + service.href,
    provider: { "@type": "HomeAndConstructionBusiness", name: "Fliesen Stöcker", url: SITE_URL + "/" }, areaServed: AREA_SERVED,
  } : null);
  useJsonLd("faq", page ? {
    "@context": "https://schema.org", "@type": "FAQPage",
    mainEntity: page.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  } : null);
  if (!service || !page) return <Navigate to="/leistungen" replace />;
  const anfrage = `/kontakt?bereich=${service.bereich}#anfrage`;

  return (
    <>
      <PageHero image={page.image} alt={service.alt} label={`Leistungen · ${service.title}`} title={page.heroTitle} text={page.heroText} breadcrumb={<PageBreadcrumb items={crumbs} />}>
        <Link to={anfrage} className="btn-primary">Projekt anfragen</Link>
        <Link to="/ausstellung" className="btn-ghost-light">Ausstellung entdecken</Link>
      </PageHero>

      <section className="section">
        <div className="container-x grid gap-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-4"><SectionHeader label="Einleitung" title={service.title} /></Reveal>
          <Reveal className="lg:col-span-8 space-y-5 text-lg text-stone" delay={0.1}>{page.intro.map((p) => <p key={p}>{p}</p>)}</Reveal>
        </div>
      </section>

      <Reveal className="container-x">
        <div className="aspect-[16/9] md:aspect-[21/9] overflow-hidden rounded-[4px] bg-sand">
          <Image src={page.featureImage} alt={page.featureAlt} loading="lazy" className="h-full w-full object-cover" />
        </div>
      </Reveal>

      <section className="section">
        <div className="container-x">
          <Reveal><SectionHeader label="Leistungsbereiche" title={`Was wir im Bereich ${service.title} umsetzen.`} className="mb-12" /></Reveal>
          <FeatureList items={page.topics} />
        </div>
      </section>

      <section className="bg-sand section">
        <div className="container-x">
          <Reveal><SectionHeader label="Planung & Ablauf" title="So läuft Ihr Projekt ab." className="mb-12" /></Reveal>
          <FeatureList items={page.process} numbered />
        </div>
      </section>

      <SplitSection image={page.gallery[0].src} alt={page.gallery[0].alt} reverse>
        <SectionHeader label="Materialien & Möglichkeiten" title="Materialien, die zu Raum und Nutzung passen." />
        <dl className="mt-8 divide-y divide-anthracite/10 border-y border-anthracite/10">
          {page.materials.map((m) => (
            <div key={m.title} className="py-4">
              <dt className="font-semibold">{m.title}</dt>
              <dd className="mt-1 text-[15px] text-stone">{m.text}</dd>
            </div>
          ))}
        </dl>
        <Link to="/ausstellung" className="btn-outline mt-8">Materialien in der Ausstellung ansehen</Link>
      </SplitSection>

      <section className="section pt-0">
        <div className="container-x">
          <Reveal><SectionHeader label="Galerie" title="Ausgeführte Arbeiten." className="mb-10" /></Reveal>
          <ImageGrid items={page.gallery} />
        </div>
      </section>

      <BeforeAfterSection bereich={slug} className="bg-sand" label="Vorher & Nachher" title={`${service.title}: der Unterschied.`} />

      <ServiceFaq items={page.faq} />
      <ServiceNav current={slug} />
      <CtaBand title={`Sie planen ein Projekt im Bereich ${service.title}?`} primary={{ label: "Projekt anfragen", to: anfrage }} />
    </>
  );
}