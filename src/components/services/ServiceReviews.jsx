import React from "react";
import { ArrowUpRight, Star } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import SectionHeader from "@/components/ui/SectionHeader";
import GoogleLogo from "@/components/GoogleLogo";
import { useSiteSettings } from "@/hooks/useSiteSettings";
import { REVIEWS } from "@/lib/siteData";

const GOOGLE_YELLOW = "#FBBC04";

// Google-Bewertungen als statisches Raster für Leistungsseiten (Startseite nutzt das Laufband).
export default function ServiceReviews({ className = "" }) {
  const settings = useSiteSettings();
  if (!REVIEWS.length) return null;
  const ratingLabel = settings.google_rating ? Number(settings.google_rating).toFixed(1).replace(".", ",") : null;

  return (
    <section id="bewertungen" className={`section ${className}`} aria-label="Kundenbewertungen">
      <div className="container-x">
        <Reveal className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeader label="Google-Bewertungen" title="Was Kunden über uns sagen." />
          <div className="flex items-center gap-4">
            <GoogleLogo className="h-7 w-auto" />
            {ratingLabel && <span className="font-heading text-2xl font-bold leading-none">{ratingLabel}</span>}
            {settings.google_review_count ? <span className="text-sm text-stone">{settings.google_review_count} Bewertungen</span> : null}
          </div>
        </Reveal>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {REVIEWS.map((review, index) => (
            <Reveal key={`${review.author_name}-${index}`} delay={(index % 3) * 0.05}>
              <article className="flex h-full flex-col rounded-[4px] border border-anthracite/10 bg-white p-6">
                <div className="flex gap-0.5" role="img" aria-label={`${review.rating} von 5 Sternen`}>
                  {[1, 2, 3, 4, 5].map((n) => (
                    <Star key={n} aria-hidden="true" className="h-4 w-4" style={{ fill: GOOGLE_YELLOW, color: GOOGLE_YELLOW }} strokeWidth={1.5} />
                  ))}
                </div>
                <p className="mt-4 flex-1 text-[15px] leading-relaxed">„{review.text}“</p>
                <footer className="mt-5 text-sm font-medium">{review.author_name}</footer>
              </article>
            </Reveal>
          ))}
        </div>
        <a href={settings.google_reviews_url} target="_blank" rel="noopener noreferrer" className="text-link mt-8">
          Alle Bewertungen bei Google ansehen <ArrowUpRight className="h-4 w-4" />
        </a>
      </div>
    </section>
  );
}
