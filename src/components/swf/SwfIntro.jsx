import React from "react";
import Reveal from "@/components/ui/Reveal";
import SwfLogo from "./SwfLogo";

export default function SwfIntro() {
  return (
    <section className="section bg-sand">
      <div className="container-x grid gap-10 lg:gap-16 lg:grid-cols-12 lg:items-center">
        <Reveal className="lg:col-span-5 flex lg:justify-center">
          <SwfLogo />
        </Reveal>
        <Reveal className="lg:col-span-7" delay={0.1}>
          <span className="label-caps">Über SCHÖNER WOHNEN-Fliesen</span>
          <h2 className="mt-4 text-3xl md:text-4xl lg:text-[2.75rem] max-w-2xl">Fliesen mit dem Gefühl von Zuhause</h2>
          <p className="mt-6 max-w-2xl text-lg text-stone">
            SCHÖNER WOHNEN-Fliesen bringt die Gestaltungswelt von SCHÖNER WOHNEN in Ihr Zuhause. Hergestellt wird die Kollektion von Porcelaingres, einer Marke der Iris Ceramica Group. Sie finden Naturstein- und Holzoptiken und Betonlooks, für Bad, Wohnraum, Küche und Terrasse. Bei uns können Sie die Fliesen anfassen, vergleichen und direkt die passende wählen.
          </p>
        </Reveal>
      </div>
    </section>
  );
}