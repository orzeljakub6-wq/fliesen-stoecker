import React from "react";
import { Link } from "react-router-dom";
import { Image } from "@/components/ui/image";
import GoogleLogo from "@/components/GoogleLogo";
import { GoogleStars } from "@/components/GoogleReviewCard";
import { IMG } from "@/lib/siteData";
import { useSiteSettings } from "@/hooks/useSiteSettings";

const TRUST = ["Fliesenleger-Meisterbetrieb seit 1974", "Eigene Ausstellung & Fliesenhandel", "Verlegung durch die Meister selbst"];

export default function Hero() {
  const s = useSiteSettings();
  return (
    <header className="bg-anthracite text-bone relative overflow-hidden">
      <div className="absolute inset-0">
        <Image src={IMG.echt_exterior} alt="Meisterhaus von Fliesen Stöcker mit Fliesenausstellung in Recklinghausen" fetchpriority="high" loading="eager" className="absolute inset-0 h-full w-full object-cover opacity-60" />
        <div className="from-anthracite/90 via-anthracite/60 to-anthracite/10 absolute inset-0 bg-gradient-to-r" />
      </div>
      <div className="container-x relative py-20 md:py-32 lg:py-40">
        <div className="max-w-3xl">
          <span className="label-caps text-bone/85">Fliesen Stöcker · Recklinghausen</span>
          <h1 className="mt-5 text-4xl sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">Fliesenausstellung, Fliesenhandel und Verlegung in Recklinghausen</h1>
          <p className="text-bone/85 mt-6 max-w-2xl text-lg md:text-xl">Bodenfliesen, Wandfliesen, Cotto und Naturstein – ausgesucht in unserer Ausstellung im Meisterhaus, verlegt von unserem eigenen Meisterbetrieb. Seit 1974 in Recklinghausen.</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link to="/kontakt#anfrage" className="btn-light">Projekt anfragen</Link>
            <Link to="/ausstellung" className="btn-ghost-light">Ausstellung entdecken</Link>
          </div>
          <ul className="text-bone/85 mt-10 grid gap-2 text-[15px] sm:grid-cols-3 sm:gap-6">
            {TRUST.map((t) => <li key={t} className="border-bone/30 border-l-2 pl-3">{t}</li>)}
          </ul>
          <a href="#bewertungen" className="mt-8 inline-flex items-center gap-3 text-sm">
            <GoogleLogo className="h-5 w-auto" />
            <GoogleStars rating={s.google_rating} className="h-4 w-4" />
            <span className="text-bone/85">{Number(s.google_rating).toFixed(1).replace(".", ",")} · {s.google_review_count} Bewertungen</span>
          </a>
        </div>
      </div>
    </header>
  );
}