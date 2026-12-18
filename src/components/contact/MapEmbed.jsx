import React from "react";
import { useSiteSettings } from "@/hooks/useSiteSettings";
import { MAPS_ROUTE_URL } from "@/lib/siteData";
import ConsentGate from "./ConsentGate";

export default function MapEmbed() {
  const s = useSiteSettings();
  return (
    <div className="flex h-full flex-col">
      <div className="flex min-h-[340px] flex-1 overflow-hidden rounded-[4px] bg-sand">
        <ConsentGate buttonLabel="Karte laden" text="Mit Klick auf „Karte laden“ wird eine Verbindung zu Google Maps hergestellt. Dabei werden Daten (u. a. Ihre IP-Adresse) an Google übertragen.">
          <iframe src={s.maps_embed_url} title={`Standort ${s.company_name}, ${s.street}, ${s.zip} ${s.city}`} className="min-h-[340px] w-full border-0" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
        </ConsentGate>
      </div>
      <a href={MAPS_ROUTE_URL} target="_blank" rel="noopener noreferrer" className="text-link mt-3 self-start">Route in Google Maps öffnen <span aria-hidden="true">↗</span></a>
    </div>
  );
}