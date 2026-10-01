import React from "react";
import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";

export default function PageBreadcrumb({ items }) {
  return (
    <nav aria-label="Brotkrumen" className="mb-6 text-sm text-bone/70">
      <ol className="flex flex-wrap items-center gap-1.5">
        {items.map((it, i) => (
          <li key={it.to} className="inline-flex items-center gap-1.5">
            {i > 0 && <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />}
            {i < items.length - 1 ? <Link to={it.to} className="hover:text-bone">{it.label}</Link> : <span aria-current="page" className="text-bone">{it.label}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}