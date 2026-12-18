import React from "react";

// Merkmalsliste mit Bordeaux-Linie oben, wie auf der Live-Website (ohne Einblend-Animation).
export default function FeatureList({ items, cols = "sm:grid-cols-2 lg:grid-cols-4", numbered = false }) {
  return (
    <ul className={`grid gap-x-8 gap-y-8 ${cols}`}>
      {items.map((item, i) => (
        <li key={item.title} className="border-bordeaux/60 border-t-2 pt-5">
          {numbered && <span className="text-bordeaux text-xs font-semibold tracking-[0.14em]">{String(i + 1).padStart(2, "0")}</span>}
          <h3 className={`text-lg md:text-xl ${numbered ? "mt-2" : ""}`}>{item.title}</h3>
          <p className="text-stone mt-2 text-[15px]">{item.text}</p>
        </li>
      ))}
    </ul>
  );
}