import React from "react";
import { useQuery } from "@tanstack/react-query";
import { ArrowUpRight } from "lucide-react";
import { base44 } from "@/api/base44Client";
import Reveal from "@/components/ui/Reveal";
import SectionHeader from "@/components/ui/SectionHeader";
import Stars from "@/components/ui/Stars";
import ReviewCard from "./ReviewCard";
import { useSiteSettings } from "@/hooks/useSiteSettings";

export default function ReviewsSection({ limit = 6, className = "bg-sand" }) {
  const s = useSiteSettings();
  const { data: reviews = [] } = useQuery({
    queryKey: ["reviews", limit],
    queryFn: () => base44.entities.Review.filter({ visible: true }, "-review_date", limit),
  });

  return (
    <section id="bewertungen" className={`section ${className}`}>
      <div className="container-x">
        <Reveal className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-12">
          <SectionHeader label="Google-Bewertungen" title="Was Kunden über uns sagen." />
          <div className="md:text-right">
            {s.google_rating ? (
              <>
                <p className="font-heading font-bold text-5xl leading-none">{Number(s.google_rating).toFixed(1).replace(".", ",")}</p>
                <div className="mt-2 flex md:justify-end"><Stars rating={s.google_rating} className="h-5 w-5" /></div>
                {s.google_review_count ? <p className="mt-2 text-sm text-stone">{s.google_review_count} Bewertungen bei Google</p> : null}
              </>
            ) : null}
            <a href={s.google_reviews_url} target="_blank" rel="noopener noreferrer" className="text-link mt-3">Alle Bewertungen bei Google <ArrowUpRight className="h-4 w-4" /></a>
          </div>
        </Reveal>
        {reviews.length > 0 && (
          <div className="-mx-5 px-5 sm:mx-0 sm:px-0 flex md:grid md:grid-cols-3 gap-4 md:gap-6 overflow-x-auto md:overflow-visible snap-x snap-mandatory no-scrollbar pb-2">
            {reviews.map((r, i) => (
              <Reveal key={r.id} delay={(i % 3) * 0.06} className="snap-start shrink-0 w-[85%] sm:w-[60%] md:w-auto">
                <ReviewCard review={r} />
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}