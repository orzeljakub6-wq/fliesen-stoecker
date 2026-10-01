import React from "react";
import Reveal from "@/components/ui/Reveal";

export default function FeatureList({ items, cols = "sm:grid-cols-2 lg:grid-cols-4", numbered = false }) {
  return (
    <div className={`grid gap-x-8 gap-y-8 ${cols}`}>
      {items.map((item, i) => (
        <Reveal key={item.title} delay={(i % 4) * 0.06} className="border-t-2 border-bordeaux/60 pt-5">
          {numbered && <span className="text-xs font-semibold tracking-[0.14em] text-bordeaux">{String(i + 1).padStart(2, "0")}</span>}
          <h3 className={`text-lg md:text-xl ${numbered ? "mt-2" : ""}`}>{item.title}</h3>
          <p className="mt-2 text-[15px] text-stone">{item.text}</p>
        </Reveal>
      ))}
    </div>
  );
}