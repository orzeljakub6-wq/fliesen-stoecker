import React from "react";
import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";

// onLight: Darstellung auf hellem Hintergrund (Standard: auf dunklem Bild-Hero).
export default function PageBreadcrumb({ items, onLight = false }) {
  const tone = onLight
    ? { nav: "text-stone", link: "hover:text-bordeaux", current: "text-anthracite" }
    : { nav: "text-bone/70", link: "hover:text-bone", current: "text-bone" };
  return (
    <nav aria-label="Brotkrumen" className={`mb-6 text-sm ${tone.nav}`}>
      <ol className="flex flex-wrap items-center gap-1.5">
        {items.map((it, i) => (
          <li key={it.to} className="inline-flex items-center gap-1.5">
            {i > 0 && <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />}
            {i < items.length - 1 ? <Link to={it.to} className={tone.link}>{it.label}</Link> : <span aria-current="page" className={tone.current}>{it.label}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}