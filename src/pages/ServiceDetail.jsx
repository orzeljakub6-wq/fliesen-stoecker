import React from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { usePageMeta } from "@/hooks/usePageMeta";
import { useJsonLd, breadcrumbLd, AREA_SERVED } from "@/hooks/useJsonLd";
import PageHero from "@/components/ui/PageHero";
import FeatureList from "@/components/ui/FeatureList";
import ImageGrid from "@/components/ui/ImageGrid";
import SectionHeader from "@/components/ui/SectionHeader";
import FaqSection from "@/components/ui/FaqSection";
import CtaBand from "@/components/ui/CtaBand";
import { Image } from "@/components/ui/image";
import ReviewsCarousel from "@/components/home/ReviewsCarousel";
import BeforeAfterSection from "@/components/home/BeforeAfterSection";
import ServiceNav from "@/components/services/ServiceNav";
import { SERVICES, SITE_URL } from "@/lib/siteData";
import { SERVICE_PAGES } from "@/lib/servicesContent";

export default function ServiceDetail() {
  const { slug } = useParams();
  const service = SERVICES.find((s) => s.slug === slug);
  const page = SERVICE_PAGES[slug];
  const crumbs = service ? [{ label: "Startseite", to: "/" }, { label: "Leistungen", to: "/leistungen" }, { label: service.title, to: service.href }] : [];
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
  const topicsTitle = slug === "eingangsbereiche" ? "Was wir in Eingangsbereichen für Sie tun." : `Was wir bei ${service.title.toLowerCase()} für Sie tun.`;

  return (
    <>
      <PageHero image={page.image} alt={service.alt} label={service.title} title={page.heroTitle} text={page.heroText} crumbs={crumbs}>
        <Link to="/kontakt#anfrage" className="btn-light">Projekt anfragen</Link>
        <Link to="/ausstellung" className="btn-ghost-light">Ausstellung besuchen</Link>
      </PageHero>

      <section className="section">
        <div className="container-x grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="text-stone space-y-5 text-lg lg:col-span-6">{page.intro.map((p) => <p key={p}>{p}</p>)}</div>
          {page.featureImage && (
            <div className="lg:col-span-6">
              <div className="bg-sand relative aspect-[4/3] overflow-hidden rounded-[4px]">
                <Image src={page.featureImage} alt={page.featureAlt} loading="lazy" className="h-full w-full object-cover" />
              </div>
            </div>
          )}
        </div>
      </section>

      <section className="section bg-sand">
        <div className="container-x">
          <SectionHeader className="mb-12" label="Das gehört dazu" title={topicsTitle} />
          <FeatureList items={page.topics} cols="sm:grid-cols-2 lg:grid-cols-3" />
        </div>
      </section>

      <section className="section">
        <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4"><SectionHeader label="Ablauf" title="So läuft Ihr Projekt ab." /></div>
          <div className="lg:col-span-8"><FeatureList items={page.process} cols="sm:grid-cols-2" numbered /></div>
        </div>
      </section>

      <section className="section bg-sand">
        <div className="container-x">
          <SectionHeader className="mb-12" label="Materialien" title="Welche Materialien in Frage kommen." />
          <FeatureList items={page.materials} cols="sm:grid-cols-2 lg:grid-cols-3" />
        </div>
      </section>

      {page.gallery?.length > 0 && (
        <section className="section">
          <div className="container-x">
            <SectionHeader className="mb-12" label="Beispiele" title="Aus unseren Projekten." />
            <ImageGrid items={page.gallery} />
          </div>
        </section>
      )}

      <BeforeAfterSection bereich={slug} className="bg-sand" />
      <ReviewsCarousel />
      <FaqSection className="bg-sand" title={`Häufige Fragen: ${service.title}`} items={page.faq} />
      <ServiceNav current={slug} />
      <CtaBand />
    </>
  );
}