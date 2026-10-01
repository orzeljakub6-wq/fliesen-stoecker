import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { SERVICES } from "@/lib/siteData";

export default function ServiceNav({ current }) {
  return (
    <section className="border-t border-anthracite/10">
      <div className="container-x py-10 md:py-12">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-stone">Weitere Leistungen</p>
        <ul className="mt-4 flex flex-wrap gap-2">
          {SERVICES.filter((s) => s.slug !== current).map((s) => (
            <li key={s.slug}>
              <Link to={s.href} className="inline-flex items-center gap-1.5 rounded-[4px] border border-anthracite/15 px-4 py-2 text-[15px] font-medium hover:border-bordeaux hover:text-bordeaux transition-colors">
                {s.title} <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}