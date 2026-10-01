import React from "react";
import { Image } from "@/components/ui/image";
import { IMG } from "@/lib/siteData";

// Originalfoto von Markus und Patrick Stöcker (Namen stehen im Bild) – nicht beschneiden
export default function OwnersPhoto({ className = "" }) {
  return (
    <figure className={`rounded-[4px] bg-white border border-anthracite/10 overflow-hidden ${className}`}>
      <Image src={IMG.echt_owners} alt="Markus Stöcker und Patrick Stöcker, Geschäftsführer und Fliesenlegermeister" fittingType="fit" loading="lazy" className="w-full h-auto object-contain" />
    </figure>
  );
}