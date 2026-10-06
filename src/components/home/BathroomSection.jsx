import React from "react";
import { Link } from "react-router-dom";
import { Check } from "lucide-react";
import SplitSection from "@/components/ui/SplitSection";
import SectionHeader from "@/components/ui/SectionHeader";
import { IMG } from "@/lib/siteData";

const TOPICS = ["Badsanierung", "Badgestaltung", "3D-Planung", "Großformatfliesen", "Barrierefreie Umbauten", "Teil- und Komplettsanierungen", "Verbindliche Terminplanung", "Gewerke übergreifende Koordination"];

export default function BathroomSection() {
  return (
    <SplitSection image={IMG.badsanierung} alt="Saniertes Bad mit bodengleicher Dusche und Fliesen in Marmoroptik" reverse className="bg-sand">
      <SectionHeader label="Bad & Sanierung" title="Ein Bad, das geplant ist – nicht nur gefliest." />
      <p className="mt-5 text-stone text-lg">Aufteilung, Materialien und Ablauf klären wir, bevor gearbeitet wird. So läuft die Umsetzung entspannt, termingerecht und das Ergebnis trägt über Jahre.</p>
      <ul className="mt-7 grid sm:grid-cols-2 gap-x-6 gap-y-3">
        {TOPICS.map((t) => <li key={t} className="flex items-center gap-3 text-[15px]"><Check className="h-4 w-4 text-bordeaux shrink-0" strokeWidth={2.25} />{t}</li>)}
      </ul>
      <Link to="/leistungen/baeder" className="btn-primary mt-9">Bäder entdecken</Link>
    </SplitSection>
  );
}