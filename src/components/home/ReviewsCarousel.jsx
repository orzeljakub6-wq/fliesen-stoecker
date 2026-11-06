import React from "react";
import { ArrowUpRight, Star } from "lucide-react";
import GoogleLogo from "@/components/GoogleLogo";
import { useSiteSettings } from "@/hooks/useSiteSettings";
import { REVIEWS } from "@/lib/siteData";

const GOOGLE_YELLOW = "#FBBC04";

function GoogleStars({ rating = 5, className = "h-3.5 w-3.5" }) {
  return (
    <div className="flex gap-0.5" role="img" aria-label={`${String(rating).replace(".", ",")} von 5 Sternen`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <Star key={n} aria-hidden="true" className={className} style={{ fill: GOOGLE_YELLOW, color: GOOGLE_YELLOW }} strokeWidth={1.5} />
      ))}
    </div>
  );
}

// Kompaktes Testimonial-Band mit Endlos-Lauf. Bewertungen stehen in REVIEWS (src/lib/siteData.js).
// Die Liste wird doppelt gerendert, die Animation läuft um genau 50 % – dadurch nahtlose Schleife.
export default function ReviewsCarousel({ className = "bg-sand" }) {
  const settings = useSiteSettings();
  if (!REVIEWS.length) return null;
  const ratingLabel = settings.google_rating ? Number(settings.google_rating).toFixed(1).replace(".", ",") : null;
  const loopDurationSeconds = REVIEWS.length * 7;

  return (
    <section id="bewertungen" className={`border-y border-anthracite/10 py-6 md:py-7 ${className}`} aria-label="Kundenbewertungen">
      <div className="container-x mb-4 flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
          <GoogleLogo className="h-6 w-auto" />
          {ratingLabel && (
            <div className="flex items-center gap-2">
              <span className="font-heading text-xl font-bold leading-none">{ratingLabel}</span>
              <GoogleStars rating={settings.google_rating} className="h-4 w-4" />
              {settings.google_review_count ? <span className="text-sm text-stone">{settings.google_review_count} Bewertungen</span> : null}
            </div>
          )}
        </div>
        <a href={settings.google_reviews_url} target="_blank" rel="noopener noreferrer" className="text-link text-sm">
          Alle Bewertungen bei Google ansehen <ArrowUpRight className="h-4 w-4" />
        </a>
      </div>
      <div className="group relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
        <div
          className="flex w-max gap-4 animate-marquee group-hover:[animation-play-state:paused] motion-reduce:animate-none"
          style={{ animationDuration: `${loopDurationSeconds}s` }}
        >
          {[...REVIEWS, ...REVIEWS].map((review, index) => (
            <article
              key={`${review.author_name}-${index}`}
              aria-hidden={index >= REVIEWS.length ? "true" : undefined}
              className="flex w-[300px] shrink-0 flex-col gap-2 rounded-[4px] border border-anthracite/10 bg-white px-4 py-3"
            >
              <div className="flex items-center justify-between gap-3">
                <GoogleStars rating={review.rating} />
                <span className="truncate text-xs font-medium text-anthracite">{review.author_name}</span>
              </div>
              <p className="line-clamp-3 text-[13px] leading-snug text-stone">„{review.text}“</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
