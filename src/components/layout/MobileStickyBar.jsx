import React from "react";
import { Link, useLocation } from "react-router-dom";
import { useSiteSettings } from "@/hooks/useSiteSettings";
import { telHref } from "@/lib/siteData";

// Mobile Aktionsleiste wie auf der Live-Website: dauerhaft sichtbar, nicht auf der Kontaktseite.
export default function MobileStickyBar() {
  const { pathname } = useLocation();
  const s = useSiteSettings();
  if (/^\/kontakt\/?$/.test(pathname)) return null;
  return (
    <div className="border-anthracite/10 bg-bone/95 fixed inset-x-0 bottom-0 z-30 grid grid-cols-2 gap-2 border-t p-2.5 backdrop-blur-sm md:hidden">
      <a href={telHref(s.phone)} className="btn-outline !px-3 !py-3 text-center">Anrufen</a>
      <Link to="/kontakt#anfrage" className="btn-primary !px-3 !py-3 text-center">Projekt anfragen</Link>
    </div>
  );
}