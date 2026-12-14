import React from "react";
import { usePageMeta } from "@/hooks/usePageMeta";
import SwfHero from "@/components/swf/SwfHero";
import SwfIntro from "@/components/swf/SwfIntro";
import SwfBrand from "@/components/swf/SwfBrand";
import SwfCollections from "@/components/swf/SwfCollections";
import SwfRooms from "@/components/swf/SwfRooms";
import SwfLicense from "@/components/swf/SwfLicense";
import ContactSection from "@/components/home/ContactSection";

export default function SchoenerWohnenFliesen() {
  usePageMeta(
    "SCHÖNER WOHNEN-Fliesen | Fliesen Stöcker Recklinghausen",
    "SCHÖNER WOHNEN-Fliesen bei Fliesen Stöcker: Naturstein- und Holzoptiken und Betonlooks für Bad, Wohnraum, Küche und Terrasse. In unserer Ausstellung anfassen, vergleichen und die passende Fliese wählen."
  );
  return (
    <>
      <SwfHero />
      <SwfIntro />
      <SwfBrand />
      <SwfCollections />
      <SwfRooms />
      <ContactSection className="bg-bone" />
      <SwfLicense />
    </>
  );
}