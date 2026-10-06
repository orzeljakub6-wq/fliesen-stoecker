import React, { useCallback, useEffect, useRef, useState } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import SectionHeader from "@/components/ui/SectionHeader";
import Stars from "@/components/ui/Stars";
import { useSiteSettings } from "@/hooks/useSiteSettings";
import { REVIEWS } from "@/lib/siteData";

// Testimonial-Bereich mit Pfeilen (kein Autoplay). Bewertungen stehen fest in REVIEWS (src/lib/siteData.js).
export default function ReviewsCarousel({ className = "bg-sand" }) {
  const s = useSiteSettings();
  const track = useRef(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  const update = useCallback(() => {
    const el = track.current;
    if (!el) return;
    setEdge({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 8 });
  }, []);

  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [update]);

  const go = (dir) => {
    const el = track.current;
    const card = el.querySelector("article");
    const step = (card ? card.getBoundingClientRect().width : 320) + 24;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  const rating = s.google_rating ? Number(s.google_rating).toFixed(1).replace(".", ",") : null;
  const btn = "inline-flex h-11 w-11 items-center justify-center rounded-full border border-anthracite/25 text-anthracite transition-colors hover:border-bordeaux hover:text-bordeaux disabled:opacity-30 disabled:hover:border-anthracite/25 disabled:hover:text-anthracite";

  return (
    <section id="bewertungen" className={`section ${className}`} aria-label="Kundenbewertungen">
      <div className="container-x">
        <Reveal className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10">
          <SectionHeader label="Google-Bewertungen" title="Was Kunden über uns sagen." />
          <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
            {rating && (
              <div className="flex items-center gap-3">
                <p className="font-heading font-bold text-4xl leading-none">{rating}</p>
                <div>
                  <Stars rating={s.google_rating} className="h-4 w-4" />
                  {s.google_review_count ? <p className="mt-1 text-sm text-stone">{s.google_review_count} Bewertungen bei Google</p> : null}
                </div>
              </div>
            )}
            {REVIEWS.length > 1 && (
              <div className="flex gap-2">
                <button type="button" onClick={() => go(-1)} disabled={edge.start} className={btn} aria-label="Vorherige Bewertung"><ChevronLeft className="h-5 w-5" /></button>
                <button type="button" onClick={() => go(1)} disabled={edge.end} className={btn} aria-label="Nächste Bewertung"><ChevronRight className="h-5 w-5" /></button>
              </div>
            )}
          </div>
        </Reveal>
      </div>
      {REVIEWS.length > 0 && (
        <div ref={track} onScroll={update} className="flex gap-6 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-2 px-5 sm:px-8 lg:pl-[max(3rem,calc((100vw-1320px)/2+3rem))] lg:pr-12 scroll-px-5 sm:scroll-px-8 lg:scroll-pl-[max(3rem,calc((100vw-1320px)/2+3rem))]">
          {REVIEWS.map((r, i) => (
            <article key={`${r.author_name}-${i}`} className="snap-start shrink-0 w-[85%] sm:w-[420px] flex flex-col rounded-[4px] border border-anthracite/10 bg-white p-6 md:p-8">
              <Stars rating={r.rating} />
              <p className="mt-4 flex-1 text-[15px] leading-relaxed">„{r.text}“</p>
              <footer className="mt-6 flex items-center justify-between gap-4 text-sm">
                <span className="font-medium">{r.author_name}</span>
                <span className="text-stone">{r.source || "Google"}</span>
              </footer>
            </article>
          ))}
        </div>
      )}
      <div className="container-x mt-8">
        <a href={s.google_reviews_url} target="_blank" rel="noopener noreferrer" className="text-link">Alle Bewertungen bei Google <ArrowUpRight className="h-4 w-4" /></a>
      </div>
    </section>
  );
}
