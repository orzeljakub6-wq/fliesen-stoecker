import React from "react";
import { useSiteSettings } from "@/hooks/useSiteSettings";
import { telHref } from "@/lib/siteData";
import OpeningHours from "@/components/layout/OpeningHours";

const dd = "min-w-0 text-base leading-snug font-medium break-words sm:col-span-2 md:text-lg";

// Kontaktdaten als Liste, wie auf der Live-Website.
export default function ContactDetails({ className = "" }) {
  const s = useSiteSettings();
  const rows = [
    ["Telefon", dd, <><a href={telHref(s.phone)} className="hover:text-bordeaux">{s.phone}</a><span className="text-stone mt-1 block text-[15px] font-normal">Telefax: {s.fax}</span></>],
    ["E-Mail", dd, <a href={`mailto:${s.email}`} className="hover:text-bordeaux break-all">{s.email}</a>],
    ["Adresse", dd, <address className="not-italic">Fliesen Stöcker<br />{s.street}<br />{s.zip} {s.city}</address>],
    ["Öffnungszeiten", "min-w-0 text-base sm:col-span-2", <OpeningHours />],
  ];
  return (
    <dl className={`divide-anthracite/10 border-anthracite/10 divide-y border-y ${className}`}>
      {rows.map(([k, cls, v]) => (
        <div key={k} className="grid min-w-0 gap-1 py-4 sm:grid-cols-3 sm:gap-4">
          <dt className="text-stone pt-1 text-xs font-semibold tracking-[0.12em] uppercase">{k}</dt>
          <dd className={cls}>{v}</dd>
        </div>
      ))}
    </dl>
  );
}