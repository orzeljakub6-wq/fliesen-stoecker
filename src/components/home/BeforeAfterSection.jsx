import React from "react";
import Reveal from "@/components/ui/Reveal";
import SectionHeader from "@/components/ui/SectionHeader";
import { BEFORE_AFTER } from "@/lib/siteData";

function LabeledPhoto({ src, alt, ratio, label, accent = false }) {
  return (
    <figure className="relative overflow-hidden rounded-[4px] bg-sand" style={{ aspectRatio: ratio }}>
      <img src={src} alt={alt} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
      <figcaption className={`absolute left-3 top-3 rounded-[2px] px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-bone ${accent ? "bg-bordeaux" : "bg-anthracite/80"}`}>{label}</figcaption>
    </figure>
  );
}

// Vorher-/Nachher-Vergleiche als zwei Einzelbilder nebeneinander. `bereich` filtert nach Leistungs-Slug (z. B. "baeder"); ohne Filter werden alle gezeigt.
export default function BeforeAfterSection({ bereich, limit, className = "", label = "Vorher & Nachher", title = "Was sich nach der Verlegung ändert." }) {
  let items = bereich ? BEFORE_AFTER.filter((b) => b.bereiche.includes(bereich)) : BEFORE_AFTER;
  if (limit) items = items.slice(0, limit);
  if (!items.length) return null;
  return (
    <section id="vorher-nachher" className={`section ${className}`}>
      <div className="container-x">
        <Reveal><SectionHeader label={label} title={title} text="Links der Zustand vor dem Umbau, rechts das Ergebnis bei echten Projekten." className="mb-12" /></Reveal>
        <div className="mx-auto grid max-w-4xl gap-14">
          {items.map((b) => (
            <Reveal key={b.id}>
              <div className="grid grid-cols-2 gap-3">
                <LabeledPhoto src={b.before} alt={b.beforeAlt} ratio={b.ratio} label="Vorher" />
                <LabeledPhoto src={b.after} alt={b.afterAlt} ratio={b.ratio} label="Nachher" accent />
              </div>
              <h3 className="mt-4 text-lg">{b.title}</h3>
              <p className="mt-1 text-[15px] text-stone">{b.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
