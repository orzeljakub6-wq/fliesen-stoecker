import React from "react";
import { Link, NavLink } from "react-router-dom";
import { SERVICES } from "@/lib/siteData";

// Wie auf der Live-Website: „Leistungen“ ist ein Link, das Menü öffnet bei Hover oder Tastaturfokus.
export default function ServicesDropdown() {
  return (
    <div className="group relative">
      <NavLink to="/leistungen" className={({ isActive }) => `nav-link inline-flex items-center gap-1 py-2 ${isActive ? "active" : ""}`}>
        Leistungen <span aria-hidden="true" className="text-xs">▾</span>
      </NavLink>
      <div className="invisible absolute top-full left-1/2 -translate-x-1/2 pt-3 opacity-0 transition-opacity group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
        <div className="bg-bone border-anthracite/10 w-[600px] rounded-[4px] border p-6 shadow-[0_16px_40px_-16px_rgba(45,45,42,0.3)]">
          <ul className="grid grid-cols-2 gap-x-8">
            {SERVICES.map((s) => (
              <li key={s.slug} className="border-anthracite/10 border-b">
                <Link to={s.href} className="group/item block py-3">
                  <span className="text-anthracite group-hover/item:text-bordeaux block font-medium transition-colors">{s.title}</span>
                  <span className="text-stone mt-0.5 block text-[13px] leading-snug">{s.teaser}</span>
                </Link>
              </li>
            ))}
          </ul>
          <Link to="/leistungen" className="text-link mt-5">Alle Leistungen im Überblick <span aria-hidden="true">→</span></Link>
        </div>
      </div>
    </div>
  );
}