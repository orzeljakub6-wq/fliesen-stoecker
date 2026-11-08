import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { usePageMeta } from "@/hooks/usePageMeta";
import { useJsonLd, breadcrumbLd } from "@/hooks/useJsonLd";
import PageHero from "@/components/ui/PageHero";
import PageBreadcrumb from "@/components/ui/PageBreadcrumb";
import Reveal from "@/components/ui/Reveal";
import CtaBand from "@/components/ui/CtaBand";
import ServiceReviews from "@/components/services/ServiceReviews";
import { Image } from "@/components/ui/image";
import { SERVICES, IMG } from "@/lib/siteData";
import { SERVICE_PAGES } from "@/lib/servicesContent";

const CRUMBS = [{ label: "Home", to: "/" }, { label: "Leistungen", to: "/leistungen" }];

export default function Leistungen() {
  usePageMeta("Leistungen – Fliesen, Naturstein & Sanierung | Fliesen Stöcker", "Alle Leistungen von Fliesen Stöcker im Überblick: Bäder, Wohnraum, Treppen, Bodenaufbereitung, Balkone, Terrassen und Eingangsbereiche.");
  useJsonLd("breadcrumb", breadcrumbLd(CRUMBS));
  return (
    <>
      <PageHero image={IMG.wohnraum} alt="Wohnraum mit großformatigen Fliesen" label="Leistungen" title="Leistungen für Räume, die dauerhaft funktionieren." text="Viele Leistungsbereiche, ein Anspruch: Materialien, die zum Haus passen – sorgfältig geplant und handwerklich präzise verlegt." breadcrumb={<PageBreadcrumb items={CRUMBS} />} />
      <section className="section">
        <div className="container-x space-y-12 md:space-y-16">
          {SERVICES.map((s, i) => (
            <Reveal key={s.slug}>
              <article className={`grid gap-6 lg:gap-12 lg:grid-cols-12 lg:items-center ${i ? "border-t border-anthracite/10 pt-12 md:pt-16" : ""}`}>
                <Link to={s.href} className={`group block lg:col-span-6 ${i % 2 ? "lg:order-2" : ""}`} tabIndex={-1} aria-hidden="true">
                  <div className="aspect-[16/10] overflow-hidden rounded-[4px] bg-sand">
                    <Image src={s.image} alt={s.alt} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
                  </div>
                </Link>
                <div className={`lg:col-span-6 ${i % 2 ? "lg:order-1 lg:pr-8" : "lg:pl-8"}`}>
                  <span className="text-xs font-semibold tracking-[0.14em] text-bordeaux">{String(i + 1).padStart(2, "0")}</span>
                  <h2 className="mt-2 text-2xl md:text-3xl">{s.title}</h2>
                  <p className="mt-4 text-stone text-lg">{SERVICE_PAGES[s.slug].intro[0]}</p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {SERVICE_PAGES[s.slug].topics.slice(0, 5).map((t) => <li key={t.title} className="rounded-[4px] bg-sand px-3 py-1 text-sm">{t.title}</li>)}
                  </ul>
                  <Link to={s.href} className="btn-outline mt-7">Mehr zu {s.title} <ArrowRight className="h-4 w-4" /></Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
      <ServiceReviews className="bg-sand" />
      <CtaBand />
    </>
  );
}