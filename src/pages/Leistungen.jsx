import React from "react";
import { usePageMeta } from "@/hooks/usePageMeta";
import { useJsonLd, breadcrumbLd } from "@/hooks/useJsonLd";
import PageHero from "@/components/ui/PageHero";
import CtaBand from "@/components/ui/CtaBand";
import ServiceTile from "@/components/home/ServiceTile";
import ServiceReviews from "@/components/services/ServiceReviews";
import { SERVICES, IMG } from "@/lib/siteData";

const CRUMBS = [{ label: "Startseite", to: "/" }, { label: "Leistungen", to: "/leistungen" }];

export default function Leistungen() {
  usePageMeta("Leistungen – Fliesen, Naturstein & Sanierung | Fliesen Stöcker", "Bäder, Wohnraum, Treppen, Bodenaufbereitung, Balkone, Terrassen und Eingangsbereiche: alle Leistungen von Fliesen Stöcker in Recklinghausen im Überblick.");
  useJsonLd("breadcrumb", breadcrumbLd(CRUMBS));
  return (
    <>
      <PageHero image={IMG.bad_hauptbild} alt="Bad mit Großformatfliesen und Walk-in-Dusche" label="Leistungen" title="Fliesenleger-Leistungen in Recklinghausen für Räume, die dauerhaft funktionieren" text="Viele Leistungsbereiche, ein Anspruch: Materialien, die zum Haus passen – sorgfältig geplant und handwerklich präzise verlegt." crumbs={CRUMBS} />
      <section id="leistungen" className="section" aria-label="Leistungen">
        <div className="container-x">
          <ul className="grid gap-8 sm:grid-cols-2 md:gap-6 lg:grid-cols-4">
            {SERVICES.map((s, i) => (
              <li key={s.slug} className={i === 0 ? "sm:col-span-2" : ""}>
                <ServiceTile service={s} as="h2" aspect={i === 0 ? "aspect-[4/3] lg:aspect-[16/9.4]" : "aspect-[4/3]"} />
              </li>
            ))}
          </ul>
        </div>
      </section>
      <ServiceReviews />
      <CtaBand />
    </>
  );
}