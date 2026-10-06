import React from "react";
import { useReducedMotion } from "framer-motion";
import { Star } from "lucide-react";
import Stars from "@/components/ui/Stars";
import { REVIEWS } from "@/lib/siteData";
import { useSiteSettings } from "@/hooks/useSiteSettings";

function ReviewChip({ review }) {
  return (
    <article className="w-[290px] sm:w-[360px] shrink-0 rounded-[4px] border border-anthracite/10 bg-bone p-5">
      <Stars rating={review.rating} />
      {review.text && <p className="mt-3 text-[15px] leading-relaxed text-stone">„{review.text}“</p>}
      <footer className="mt-4 text-sm">
        <span className="font-medium">{review.author_name}</span>
        {review.source ? <span className="text-stone"> · {review.source}</span> : null}
      </footer>
    </article>
  );
}

// Bewertungsläufer direkt unter dem Hero. Die Texte stehen fest in REVIEWS (src/lib/siteData.js).
// Solange dort keine Bewertungen eingetragen sind, zeigt der Streifen nur die Google-Gesamtnote.
export default function ReviewsMarquee() {
  const reduce = useReducedMotion();
  const s = useSiteSettings();

  if (!REVIEWS.length) {
    if (!s.google_rating) return null;
    return (
      <section id="bewertungen" className="bg-sand border-t border-anthracite/10 py-5">
        <a href={s.google_reviews_url} target="_blank" rel="noopener noreferrer" className="container-x flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-sm">
          <Star className="h-4 w-4 fill-bordeaux text-bordeaux" aria-hidden="true" />
          <span className="font-semibold">{Number(s.google_rating).toFixed(1).replace(".", ",")} von 5</span>
          {s.google_review_count ? <span className="text-stone">· {s.google_review_count} Google-Bewertungen</span> : null}
        </a>
      </section>
    );
  }

  const items = reduce ? REVIEWS : [...REVIEWS, ...REVIEWS];
  return (
    <section id="bewertungen" className="bg-sand border-t border-anthracite/10 py-6 overflow-hidden">
      <div className={reduce ? "container-x overflow-x-auto no-scrollbar" : "group"}>
        <div className={`flex w-max gap-4 ${reduce ? "" : "animate-marquee group-hover:[animation-play-state:paused]"}`}>
          {items.map((r, i) => <ReviewChip key={`${r.author_name}-${i}`} review={r} />)}
        </div>
      </div>
    </section>
  );
}
