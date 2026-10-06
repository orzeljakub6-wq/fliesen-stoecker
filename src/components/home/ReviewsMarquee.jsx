import React from "react";
import { useQuery } from "@tanstack/react-query";
import { useReducedMotion } from "framer-motion";
import { base44 } from "@/api/base44Client";
import Stars from "@/components/ui/Stars";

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

// Automatisch durchlaufender Bewertungsläufer direkt unter dem Hero.
// Pausiert bei Hover und bewegt sich nicht, wenn Bewegungsreduktion aktiv ist.
export default function ReviewsMarquee() {
  const reduce = useReducedMotion();
  const { data: reviews = [] } = useQuery({
    queryKey: ["reviews-marquee"],
    queryFn: () => base44.entities.Review.filter({ visible: true }, "-review_date", 12),
  });

  if (!reviews.length) return null;
  const items = reduce ? reviews : [...reviews, ...reviews];

  return (
    <section id="bewertungen" className="bg-sand border-t border-anthracite/10 py-6 overflow-hidden">
      <div className={reduce ? "container-x overflow-x-auto no-scrollbar" : "group"}>
        <div className={`flex w-max gap-4 ${reduce ? "" : "animate-marquee group-hover:[animation-play-state:paused]"}`}>
          {items.map((r, i) => <ReviewChip key={`${r.id}-${i}`} review={r} />)}
        </div>
      </div>
    </section>
  );
}