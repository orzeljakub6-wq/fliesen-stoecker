import React from "react";
import { Link } from "react-router-dom";
import { useSiteSettings } from "@/hooks/useSiteSettings";
import { LOGO_FALLBACK } from "@/lib/siteData";

export default function Logo({ light = false, onClick }) {
  const s = useSiteSettings();
  return (
    <Link to="/" onClick={onClick} className="flex items-center shrink-0" aria-label="Fliesen Stöcker – Startseite">
      <img src={s.logo_url || LOGO_FALLBACK} alt="Fliesen Stöcker" className={`h-10 md:h-12 w-auto ${light ? "brightness-0 invert" : ""}`} />
    </Link>
  );
}