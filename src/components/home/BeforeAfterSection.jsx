import React from "react";
import Reveal from "@/components/ui/Reveal";
import SectionHeader from "@/components/ui/SectionHeader";
import BeforeAfter from "@/components/ui/BeforeAfter";
import { BEFORE_AFTER } from "@/lib/siteData";

// Vorher-/Nachher-Vergleiche. `bereich` filtert nach Leistungs-Slug (z. B. "baeder"); ohne Filter werden alle gezeigt.
export default function BeforeAfterSection({ bereich, limit, className = "", label = "Vorher & Nachher", title = "Was sich nach der Verlegung ändert." }) {
  let items = bereich ? BEFORE_AFTER.filter((b) => b.bereiche.includes(bereich)) : BEFORE_AFTER;
  if (limit) items = items.slice(0, limit);
  if (!items.length) return null;
  return (
    <section id="vorher-nachher" className={`section ${className}`}>
      <div className="container-x">
        <Reveal><SectionHeader label={label} title={title} text="Ziehen Sie den Regler und sehen Sie den Unterschied bei echten Projekten." className="mb-12" /></Reveal>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {items.map((b, i) => (
            <Reveal key={b.id} delay={(i % 3) * 0.06}>
              <BeforeAfter {...b} />
              <h3 className="mt-4 text-lg">{b.title}</h3>
              <p className="mt-1 text-[15px] text-stone">{b.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
