import React from "react";
import { Star } from "lucide-react";
import GoogleIcon from "@/components/GoogleIcon";

const GOOGLE_YELLOW = "#FBBC04";
// Avatar-Farben wie bei Google-Rezensionen (Initialen auf farbigem Kreis)
const AVATAR_COLORS = ["#1A73E8", "#188038", "#D93025", "#E37400", "#9334E6", "#007B83", "#C5221F", "#B80672"];

export function GoogleStars({ rating = 5, className = "h-4 w-4" }) {
  return (
    <div className="flex gap-0.5" role="img" aria-label={`${String(rating).replace(".", ",")} von 5 Sternen`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <Star key={n} aria-hidden="true" className={className} style={{ fill: GOOGLE_YELLOW, color: GOOGLE_YELLOW }} strokeWidth={1.5} />
      ))}
    </div>
  );
}

function initialOf(name = "") {
  const letters = name.replace(/[^A-Za-zÄÖÜäöüß ]/g, "").trim();
  return (letters[0] || "G").toUpperCase();
}

// Bewertungskarte im Google-Look: Avatar mit Initial, Name, Google-Symbol, gelbe Sterne, Text.
export default function GoogleReviewCard({ review, index = 0, compact = false, className = "", ...rest }) {
  const color = AVATAR_COLORS[index % AVATAR_COLORS.length];
  return (
    <article {...rest} className={`flex flex-col rounded-[8px] border border-anthracite/10 bg-white shadow-[0_1px_2px_rgba(60,64,67,0.15)] ${compact ? "gap-2 p-4" : "h-full gap-3 p-6"} ${className}`}>
      <header className="flex items-center gap-3">
        <span aria-hidden="true" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-base font-medium text-white" style={{ backgroundColor: color }}>
          {initialOf(review.author_name)}
        </span>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold text-anthracite">{review.author_name}</p>
          <p className="text-xs text-stone">Google-Rezension</p>
        </div>
        <GoogleIcon className="h-5 w-5 shrink-0" />
      </header>
      <GoogleStars rating={review.rating} className={compact ? "h-3.5 w-3.5" : "h-4 w-4"} />
      <p className={`${compact ? "line-clamp-3 text-[13px] leading-snug" : "flex-1 text-[15px] leading-relaxed"} text-anthracite/80`}>{review.text}</p>
    </article>
  );
}
