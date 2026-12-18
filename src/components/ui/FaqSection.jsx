import React from "react";
import SectionHeader from "@/components/ui/SectionHeader";

// Häufige Fragen als aufklappbare Liste, wie auf der Live-Website.
export default function FaqSection({ label = "Häufige Fragen", title, items, className = "" }) {
  return (
    <section className={`section ${className}`}>
      <div className="container-x grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <SectionHeader label={label} title={title} />
        </div>
        <div className="divide-anthracite/10 border-anthracite/10 divide-y border-y lg:col-span-8">
          {items.map((f) => (
            <details key={f.q} className="group py-5">
              <summary className="flex cursor-pointer items-start justify-between gap-6 marker:content-none [&::-webkit-details-marker]:hidden">
                <h3 className="text-lg md:text-xl">{f.q}</h3>
                <span aria-hidden="true" className="text-bordeaux mt-0.5 text-2xl leading-none transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="text-stone mt-4 max-w-3xl text-[17px]">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}