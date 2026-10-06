import React, { useRef, useState } from "react";
import { ChevronsLeftRight } from "lucide-react";

// Vorher-/Nachher-Regler: Nachher-Bild liegt unten, Vorher-Bild wird per Regler freigelegt.
// Bedienbar per Maus, Touch und Tastatur (Pfeiltasten).
export default function BeforeAfter({ before, after, beforeAlt, afterAlt, ratio = "4/3" }) {
  const [pos, setPos] = useState(50);
  const box = useRef(null);

  const move = (clientX) => {
    const r = box.current.getBoundingClientRect();
    setPos(Math.min(100, Math.max(0, ((clientX - r.left) / r.width) * 100)));
  };
  const onDown = (e) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    move(e.clientX);
  };
  const onMove = (e) => {
    if (e.currentTarget.hasPointerCapture(e.pointerId)) move(e.clientX);
  };
  const onKey = (e) => {
    if (e.key === "ArrowLeft") setPos((p) => Math.max(0, p - 5));
    if (e.key === "ArrowRight") setPos((p) => Math.min(100, p + 5));
  };

  return (
    <div
      ref={box}
      onPointerDown={onDown}
      onPointerMove={onMove}
      className="relative w-full overflow-hidden rounded-[4px] bg-sand select-none touch-pan-y cursor-ew-resize"
      style={{ aspectRatio: ratio }}
    >
      <img src={after} alt={afterAlt} loading="lazy" draggable={false} className="absolute inset-0 h-full w-full object-cover" />
      <img
        src={before}
        alt={beforeAlt}
        loading="lazy"
        draggable={false}
        className="absolute inset-0 h-full w-full object-cover"
        style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
      />
      <span className="absolute left-3 top-3 rounded-[2px] bg-anthracite/80 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-bone">Vorher</span>
      <span className="absolute right-3 top-3 rounded-[2px] bg-bordeaux px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-bone">Nachher</span>
      <div className="absolute inset-y-0 w-0.5 bg-bone shadow-[0_0_0_1px_rgba(0,0,0,0.15)]" style={{ left: `${pos}%` }}>
        <button
          type="button"
          role="slider"
          aria-label="Vorher-Nachher-Regler"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(pos)}
          onKeyDown={onKey}
          className="absolute top-1/2 left-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-bone text-bordeaux shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-bordeaux"
        >
          <ChevronsLeftRight className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}
