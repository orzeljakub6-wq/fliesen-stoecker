import React, { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ChevronDown, ArrowRight } from "lucide-react";
import { SERVICES } from "@/lib/siteData";

export default function ServicesDropdown() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const btnRef = useRef(null);
  const active = pathname.startsWith("/leistungen");

  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => { if (e.key === "Escape") { setOpen(false); btnRef.current?.focus(); } };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className="relative" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}
      onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false); }}>
      <button ref={btnRef} type="button" aria-expanded={open} aria-controls="services-menu" onClick={() => setOpen((o) => !o)}
        className={`nav-link inline-flex items-center gap-1 py-2 ${active ? "active" : ""}`}>
        Leistungen <ChevronDown className={`h-4 w-4 transition-transform duration-200 ${open ? "rotate-180" : ""}`} strokeWidth={1.75} />
      </button>
      {open && (
        <div id="services-menu" className="absolute left-1/2 -translate-x-1/2 top-full pt-3">
          <div className="w-[600px] bg-bone border border-anthracite/10 rounded-[4px] shadow-[0_16px_40px_-16px_rgba(45,45,42,0.3)] p-6">
            <div className="grid grid-cols-2 gap-x-8">
              {SERVICES.map((s) => (
                <Link key={s.slug} to={s.href} className="group py-3 border-b border-anthracite/10">
                  <span className="block font-medium text-anthracite group-hover:text-bordeaux transition-colors">{s.title}</span>
                  <span className="block text-[13px] text-stone leading-snug mt-0.5">{s.teaser}</span>
                </Link>
              ))}
            </div>
            <Link to="/leistungen" className="text-link mt-5">Alle Leistungen im Überblick <ArrowRight className="h-4 w-4" /></Link>
          </div>
        </div>
      )}
    </div>
  );
}