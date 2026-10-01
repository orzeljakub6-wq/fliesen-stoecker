import React from "react";
import { MapPin, ArrowUpRight } from "lucide-react";
import { useSiteSettings } from "@/hooks/useSiteSettings";
import { MAPS_ROUTE_URL } from "@/lib/siteData";
import ConsentGate from "./ConsentGate";

export default function MapEmbed({ className = "aspect-[4/3]" }) {
  const s = useSiteSettings();
  return (
    <div className="flex flex-col h-full">
      <div className={`overflow-hidden rounded-[4px] bg-sand flex ${className}`}>
        <ConsentGate icon={MapPin} className="w-full h-full" buttonLabel="Karte laden" text="Mit Klick auf ‚Karte laden‘ wird eine Verbindung zu Google hergestellt.">
          <iframe src={s.maps_embed_url} title={`Standort ${s.company_name}, ${s.street}, ${s.zip} ${s.city}`} className="h-full w-full border-0" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
        </ConsentGate>
      </div>
      <a href={MAPS_ROUTE_URL} target="_blank" rel="noopener noreferrer" className="text-link mt-3">Route in Google Maps öffnen <ArrowUpRight className="h-4 w-4" /></a>
    </div>
  );
}