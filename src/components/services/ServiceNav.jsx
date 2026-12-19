import React from "react";
import { Link } from "react-router-dom";
import SectionHeader from "@/components/ui/SectionHeader";
import { SERVICES } from "@/lib/siteData";

// „Weitere Leistungen“ als Linkliste wie auf der Live-Website.
export default function ServiceNav({ current }) {
  return (
    <section className="section">
      <div className="container-x">
        <SectionHeader className="mb-8" label="Weitere Leistungen" title="Das könnte Sie auch interessieren." />
        <ul className="border-anthracite/10 divide-anthracite/10 divide-y border-y">
          {SERVICES.filter((s) => s.slug !== current).map((s) => (
            <li key={s.slug}>
              <Link to={s.href} className="group flex items-center justify-between gap-4 py-4">
                <span className="group-hover:text-bordeaux font-medium transition-colors">{s.title}</span>
                <span aria-hidden="true" className="text-bordeaux">→</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}