import React from "react";
import Stars from "@/components/ui/Stars";

export default function ReviewCard({ review }) {
  return (
    <article className="bg-bone rounded-[4px] border border-anthracite/10 p-6 md:p-8 flex flex-col h-full">
      <Stars rating={review.rating} />
      {review.text && <p className="mt-4 text-[15px] leading-relaxed flex-1">„{review.text}“</p>}
      <footer className="mt-6 flex items-center justify-between text-sm">
        <span className="font-medium">{review.author_name}</span>
        <span className="text-stone">{review.source || "Google"}</span>
      </footer>
    </article>
  );
}