import React from "react";
import { Star } from "lucide-react";
import { useSiteSettings } from "@/hooks/useSiteSettings";

// Schmaler Vertrauensstreifen direkt unter dem Hero; springt zum Bewertungsbereich weiter unten.
export default function ReviewsStrip() {
  const s = useSiteSettings();
  if (!s.google_rating) return null;
  return (
    <a href="#bewertungen" className="block bg-sand border-t border-anthracite/10 py-4 hover:bg-sand/70 transition-colors">
      <span className="container-x flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-sm">
        <span className="flex gap-0.5" aria-hidden="true">{[0, 1, 2, 3, 4].map((i) => <Star key={i} className="h-4 w-4 fill-bordeaux text-bordeaux" />)}</span>
        <span className="font-semibold">{Number(s.google_rating).toFixed(1).replace(".", ",")} von 5</span>
        {s.google_review_count ? <span className="text-stone">· {s.google_review_count} Google-Bewertungen</span> : null}
        <span className="text-bordeaux">Stimmen lesen ↓</span>
      </span>
    </a>
  );
}
