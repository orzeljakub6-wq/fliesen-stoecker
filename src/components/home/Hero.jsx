import React from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { Image } from "@/components/ui/image";
import Stars from "@/components/ui/Stars";
import { IMG } from "@/lib/siteData";
import { useSiteSettings } from "@/hooks/useSiteSettings";

const TRUST = ["Fliesenleger-Meisterbetrieb seit 1974", "Eigene Ausstellung & Fliesenhandel", "Verlegung durch die Meister selbst"];

export default function Hero() {
  const s = useSiteSettings();
  const reduce = useReducedMotion();
  const fade = (delay) => reduce ? {} : ({ initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] } });
  return (
    <section className="bg-anthracite text-bone">
      <div className="container-x grid gap-10 lg:grid-cols-12 lg:items-center py-14 md:py-20 lg:py-24">
        <div className="lg:col-span-5">
          <motion.p {...fade(0)} className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.14em] text-bone/80">
            <span className="h-0.5 w-5 bg-bordeaux" />Fliesen Stöcker · Recklinghausen
          </motion.p>
          <motion.h1 {...fade(0.1)} className="mt-5 text-4xl sm:text-5xl lg:text-[3.4rem] text-bone">Ausstellung, Fliesenhandel und Verlegung.</motion.h1>
          <motion.p {...fade(0.25)} className="mt-6 max-w-xl text-lg text-bone/80">
            Bodenfliesen, Wandfliesen, Cotto und Naturstein – ausgesucht in unserer Ausstellung im Meisterhaus, verlegt von unserem eigenen Meisterbetrieb. Seit 1974 in Recklinghausen.
          </motion.p>
          <motion.div {...fade(0.4)} className="mt-8 flex flex-col sm:flex-row gap-3">
            <Link to="/kontakt#anfrage" className="btn-primary">Projekt anfragen</Link>
            <Link to="/ausstellung" className="btn-ghost-light">Ausstellung entdecken</Link>
          </motion.div>
          {s.google_rating ? (
            <motion.a {...fade(0.5)} href="#bewertungen" className="mt-8 inline-flex items-center gap-3 text-sm text-bone/80 hover:text-bone">
              <Stars rating={s.google_rating} light />
              <span>{Number(s.google_rating).toFixed(1).replace(".", ",")} · {s.google_review_count} Google-Bewertungen</span>
            </motion.a>
          ) : null}
        </div>
        <motion.div {...fade(0.2)} className="lg:col-span-7 relative pb-16 sm:pb-20">
          <div className="aspect-[4/3] sm:aspect-[16/10] overflow-hidden rounded-[4px] bg-bone/5">
            <Image src={IMG.echt_showroom} alt="Blick in die Fliesenausstellung von Fliesen Stöcker mit Musterständern und Musterduschen" fetchpriority="high" loading="eager" className="h-full w-full object-cover" />
          </div>
          <figure className="absolute left-4 sm:left-8 bottom-0 w-[46%] sm:w-[38%] rounded-[4px] bg-anthracite p-1.5 shadow-xl">
            <div className="aspect-[4/3] overflow-hidden rounded-[2px]">
              <Image src={IMG.echt_exterior} alt="Außenansicht des Meisterhauses von Fliesen Stöcker an der Friedrich-Ebert-Straße" className="h-full w-full object-cover" />
            </div>
            <figcaption className="px-1.5 pt-2 pb-1 text-xs text-bone/75">Unser Meisterhaus, Friedrich-Ebert-Str. 100</figcaption>
          </figure>
        </motion.div>
      </div>
      <div className="border-t border-bone/10">
        <ul className="container-x grid sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-bone/10">
          {TRUST.map((t) => (
            <li key={t} className="py-4 sm:py-5 sm:px-6 first:pl-0 text-sm font-medium text-bone/80 flex items-center gap-3">
              <span className="h-2 w-2 rounded-full bg-bordeaux shrink-0" />{t}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}