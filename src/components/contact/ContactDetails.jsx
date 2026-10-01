import React from "react";
import { Instagram, Facebook } from "lucide-react";
import { useSiteSettings } from "@/hooks/useSiteSettings";
import { telHref } from "@/lib/siteData";

export default function ContactDetails({ className = "", showSocial = false }) {
  const s = useSiteSettings();
  const rows = [
    ["Telefon", <a key="t" href={telHref(s.phone)} className="hover:text-bordeaux">{s.phone}</a>],
    ["E-Mail", <a key="m" href={`mailto:${s.email}`} className="hover:text-bordeaux break-all">{s.email}</a>],
    ["Adresse", <span key="a">{s.street}<br />{s.zip} {s.city}</span>],
    ["Öffnungszeiten", <span key="o" className="whitespace-pre-line text-base font-normal">{s.opening_hours}</span>],
  ];
  const hasSocial = showSocial && (s.instagram_url || s.facebook_url);
  return (
    <dl className={`divide-y divide-anthracite/10 border-y border-anthracite/10 ${className}`}>
      {rows.map(([k, v]) => (
        <div key={k} className="grid sm:grid-cols-3 gap-1 sm:gap-4 py-4 min-w-0">
          <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-stone pt-1">{k}</dt>
          <dd className="sm:col-span-2 text-base md:text-lg font-medium leading-snug min-w-0 break-words">{v}</dd>
        </div>
      ))}
      {hasSocial && (
        <div className="grid sm:grid-cols-3 gap-1 sm:gap-4 py-4">
          <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-stone pt-1">Social Media</dt>
          <dd className="sm:col-span-2 flex items-center gap-4 text-[15px]">
            {s.instagram_url && <a href={s.instagram_url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-bordeaux"><Instagram className="h-4 w-4" />Instagram</a>}
            {s.facebook_url && <a href={s.facebook_url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-bordeaux"><Facebook className="h-4 w-4" />Facebook</a>}
          </dd>
        </div>
      )}
    </dl>
  );
}