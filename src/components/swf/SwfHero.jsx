import React from "react";
import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { Image } from "@/components/ui/image";
import PageBreadcrumb from "@/components/ui/PageBreadcrumb";
import { SWF_HERO, SWF_CRUMBS } from "@/lib/swfContent";

export default function SwfHero() {
  return (
    <section className="bg-bone">
      <div className="container-x pt-6 md:pt-8">
        <PageBreadcrumb onLight items={SWF_CRUMBS} />
      </div>
      <div className="container-x pb-12 pt-4 md:pb-16 md:pt-6 lg:pb-20 lg:pt-8 grid gap-10 lg:gap-14 lg:grid-cols-12 lg:items-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }} className="lg:col-span-5">
          <span className="label-caps">SCHÖNER WOHNEN-Fliesen</span>
          <h1 className="mt-5 text-4xl md:text-5xl lg:text-[3.25rem] text-anthracite">Fliesen, die nach Zuhause aussehen</h1>
          <p className="mt-6 max-w-md text-lg text-stone">
            Kommen Sie vorbei und spüren Sie den Unterschied. Bei uns sehen Sie SCHÖNER WOHNEN-Fliesen in echtem Licht und nehmen sie selbst in die Hand.
          </p>
          <a href="#kollektionen" className="btn-primary mt-9">
            Kollektionen entdecken <ArrowDown className="h-4 w-4" aria-hidden="true" />
          </a>
        </motion.div>
        <div className="lg:col-span-7">
          <Image
            src={SWF_HERO.src}
            originWidth={SWF_HERO.width}
            originHeight={SWF_HERO.height}
            alt="Wohnraum mit der Fliese Dune Amber von SCHÖNER WOHNEN-Fliesen"
            loading="eager"
            fetchpriority="high"
            className="block w-full"
          />
        </div>
      </div>
    </section>
  );
}