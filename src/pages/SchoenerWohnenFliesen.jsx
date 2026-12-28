import React from "react";
import { usePageMeta } from "@/hooks/usePageMeta";
import { PAGE_META } from "@/lib/pageMeta";
import { useJsonLd, breadcrumbLd } from "@/hooks/useJsonLd";
import { SWF_CRUMBS } from "@/lib/swfContent";
import SwfHero from "@/components/swf/SwfHero";
import SwfIntro from "@/components/swf/SwfIntro";
import SwfBrand from "@/components/swf/SwfBrand";
import SwfCollections from "@/components/swf/SwfCollections";
import SwfRooms from "@/components/swf/SwfRooms";
import SwfLicense from "@/components/swf/SwfLicense";

// Aufbau laut Umsetzungspaket: Hero, Intro mit Logo, Marke, Kollektionen, Räume, Lizenzhinweis, danach der Footer.
export default function SchoenerWohnenFliesen() {
  usePageMeta(PAGE_META["/schoener-wohnen-fliesen"].title, PAGE_META["/schoener-wohnen-fliesen"].description);
  useJsonLd("breadcrumb", breadcrumbLd(SWF_CRUMBS));
  return (
    <>
      <SwfHero />
      <SwfIntro />
      <SwfBrand />
      <SwfCollections />
      <SwfRooms />
      <SwfLicense />
    </>
  );
}