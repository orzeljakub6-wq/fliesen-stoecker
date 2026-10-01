import React from "react";
import { Link } from "react-router-dom";
import { Image } from "@/components/ui/image";
import Reveal from "@/components/ui/Reveal";
import SectionHeader from "@/components/ui/SectionHeader";
import { IMG } from "@/lib/siteData";

const THEMES = ["Wandfliesen", "Bodenfliesen", "Großformate", "Naturstein", "Cotto", "Außenplatten"];

export default function ShowroomSection() {
  return (
    <section id="ausstellung" className="bg-sand section">
      <div className="container-x">
        <div className="grid gap-4 md:gap-6 md:grid-cols-12">
          <Reveal className="md:col-span-8">
            <div className="aspect-[16/9] md:aspect-[16/8] overflow-hidden rounded-[4px] bg-bone">
              <Image src={IMG.echt_showroom} alt="Fliesenausstellung von Fliesen Stöcker mit Musterständern, Musterdusche und Treppe" loading="lazy" className="h-full w-full object-cover" />
            </div>
          </Reveal>
          <Reveal className="md:col-span-4" delay={0.08}>
            <div className="aspect-[16/9] md:aspect-auto md:h-full overflow-hidden rounded-[4px] bg-bone">
              <Image src={IMG.material} alt="Fliesenmuster in verschiedenen Oberflächen und Fugenfarben" loading="lazy" className="h-full w-full object-cover" />
            </div>
          </Reveal>
        </div>
        <div className="mt-10 md:mt-14 grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-6"><SectionHeader label="Ausstellung im Meisterhaus" title="Eine große, gut sortierte Fliesenausstellung." /></Reveal>
          <Reveal className="lg:col-span-6" delay={0.1}>
            <p className="text-lg text-stone">Auf mehreren hundert Quadratmetern zeigen wir Fliesen und Platten in vielen Formaten und Oberflächen – für innen und außen, klassisch oder modern. Fast alle Materialien beziehen wir direkt ab Werk; als Groß- und Einzelhandel beliefern wir auch andere Verlegebetriebe.</p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {THEMES.map((t) => <li key={t} className="rounded-[4px] border border-anthracite/15 bg-bone px-3 py-1.5 text-sm">{t}</li>)}
            </ul>
            <p className="mt-6 text-[15px] text-stone">Vorab umsehen? Unser virtueller Rundgang führt direkt durch die Ausstellung.</p>
            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <Link to="/ausstellung" className="btn-primary">Ausstellung entdecken</Link>
              <Link to="/ausstellung#rundgang" className="btn-outline">Virtueller Rundgang</Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}