import React from "react";
import { ArrowUpRight } from "lucide-react";
import GoogleLogo from "@/components/GoogleLogo";
import GoogleReviewCard, { GoogleStars } from "@/components/GoogleReviewCard";
import { useSiteSettings } from "@/hooks/useSiteSettings";
import { REVIEWS } from "@/lib/siteData";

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
            <GoogleReviewCard
              key={`${review.author_name}-${index}`}
              review={review}
              index={index % REVIEWS.length}
              compact
              aria-hidden={index >= REVIEWS.length ? "true" : undefined}
              className="w-[300px] shrink-0"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
