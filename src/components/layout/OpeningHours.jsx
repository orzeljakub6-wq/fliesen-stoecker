import React from "react";
import { OPENING_HOURS } from "@/lib/siteData";

// Öffnungszeiten wie auf der Live-Website: Tage links, Zeiten rechts, Schautag-Hinweis darunter.
export default function OpeningHours({ className = "" }) {
  return (
    <div className={className}>
      <dl className="space-y-1">
        {OPENING_HOURS.rows.map(([day, time]) => (
          <div key={day} className="flex flex-wrap gap-x-3">
            <dt className="min-w-36 font-medium">{day}</dt>
            <dd>{time}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-2">{OPENING_HOURS.note}</p>
    </div>
  );
}