import React from "react";

export default function SelectionTiles({ options, value, onSelect, labelledBy }) {
  return (
    <div role="radiogroup" aria-labelledby={labelledBy} className="grid grid-cols-2 md:grid-cols-4 gap-3">
      {options.map((opt, i) => {
        const active = value === opt;
        return (
          <button key={opt} type="button" role="radio" aria-checked={active} onClick={() => onSelect(opt)}
            className={`text-left min-h-[88px] md:min-h-[110px] p-4 rounded-[4px] border transition-colors duration-200 flex flex-col justify-between ${active ? "border-bordeaux bg-bordeaux text-bone" : "border-anthracite/15 bg-bone hover:border-bordeaux"}`}>
            <span className={`text-[11px] font-semibold tracking-[0.14em] ${active ? "text-bone/75" : "text-stone"}`}>{String(i + 1).padStart(2, "0")}</span>
            <span className="font-semibold text-[15px] md:text-base leading-snug">{opt}</span>
          </button>
        );
      })}
    </div>
  );
}