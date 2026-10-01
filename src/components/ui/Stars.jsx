import React from "react";
import { Star } from "lucide-react";

export default function Stars({ rating = 5, className = "h-4 w-4", light = false }) {
  return (
    <div className="flex gap-0.5" role="img" aria-label={`${String(rating).replace(".", ",")} von 5 Sternen`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <Star key={n} aria-hidden="true" className={`${className} ${n <= Math.round(rating) ? (light ? "fill-bone text-bone" : "fill-bordeaux text-bordeaux") : "text-anthracite/20"}`} strokeWidth={1.5} />
      ))}
    </div>
  );
}