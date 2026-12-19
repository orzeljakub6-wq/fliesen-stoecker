import React, { useState } from "react";
import { ChevronDown } from "lucide-react";

// Aufklappbarer Kategorie-Block mit Schalter, wie im Einstellungsfenster der Live-Website.
export default function CategoryBlock({ section, checked, onChange }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="rounded-[8px] border border-[#e3dfd5] bg-sand transition-colors hover:border-[#d9d4c9] hover:bg-[#ece8df]">
      <div className="flex items-center gap-3 px-4 py-3.5">
        <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} className="flex flex-1 items-center gap-2 text-left text-[15px] font-semibold">
          <ChevronDown className={`h-4 w-4 shrink-0 transition-transform ${open ? "rotate-180" : ""}`} />
          {section.title}
        </button>
        <button
          type="button"
          role="switch"
          aria-checked={checked}
          aria-label={section.title}
          disabled={section.readOnly}
          onClick={() => onChange(!checked)}
          className={`relative h-6 w-11 shrink-0 rounded-full transition-colors disabled:opacity-60 ${checked ? "bg-bordeaux" : "bg-[#8a8a82]"}`}
        >
          <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-bone transition-all ${checked ? "left-[22px]" : "left-0.5"}`} />
        </button>
      </div>
      {open && <p className="border-t border-[#e3dfd5] px-4 py-3.5 text-sm text-[#5d5d57]">{section.text}</p>}
    </div>
  );
}