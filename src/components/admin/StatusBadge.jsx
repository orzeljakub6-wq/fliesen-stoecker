import React from "react";

export const STATUS = {
  neu: { label: "Neu", cls: "bg-bordeaux text-bone" },
  in_bearbeitung: { label: "In Bearbeitung", cls: "bg-[#F3E3BF] text-[#6B4A0B]" },
  abgeschlossen: { label: "Abgeschlossen", cls: "bg-[#DCEBDD] text-[#24502A]" },
};

export default function StatusBadge({ status }) {
  const s = STATUS[status] || STATUS.neu;
  return <span className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium whitespace-nowrap ${s.cls}`}>{s.label}</span>;
}