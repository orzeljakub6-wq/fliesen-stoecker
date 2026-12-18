import React from "react";
import { Link } from "react-router-dom";
import { Image } from "@/components/ui/image";
import SectionHeader from "@/components/ui/SectionHeader";
import { IMG } from "@/lib/siteData";

const box = "bg-sand relative overflow-hidden rounded-[4px]";

export default function ShowroomSection() {
  return (
    <section className="section bg-sand">
      <div className="container-x grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="order-2 lg:order-1 lg:col-span-7">
          <div className="grid grid-cols-2 gap-3">
            <div className={`${box} col-span-2 aspect-[16/9]`}><Image src={IMG.echt_showroom} alt="Überblick über die Fliesenausstellung" loading="lazy" className="h-full w-full object-cover" /></div>
            <div className={`${box} aspect-[4/3]`}><Image src={IMG.ausstellung_naturstein} alt="Natursteinmuster in der Ausstellung" loading="lazy" className="h-full w-full object-cover" /></div>
            <div className={`${box} aspect-[4/3]`}><Image src={IMG.ausstellung_xlight} alt="Großformate in der Ausstellung" loading="lazy" className="h-full w-full object-cover" /></div>
          </div>
        </div>
        <div className="order-1 lg:order-2 lg:col-span-5">
          <SectionHeader label="Unsere Fliesenausstellung" title="Eine große, gut sortierte Fliesenausstellung." text="Auf mehreren hundert Quadratmetern zeigen wir Fliesen und Platten in vielen Formaten und Oberflächen – für innen und außen, klassisch oder modern. Als Groß- und Einzelhandel verkaufen und beliefern wir Privat- wie auch Geschäftskunden." />
          <p className="text-stone mt-4 max-w-xl text-[15px]">Vorab umsehen? Unser virtueller Rundgang führt direkt durch die Ausstellung.</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link to="/ausstellung" className="btn-primary">Zur Ausstellung</Link>
            <Link to="/ausstellung#rundgang" className="btn-outline">Virtueller Rundgang</Link>
          </div>
        </div>
      </div>
    </section>
  );
}