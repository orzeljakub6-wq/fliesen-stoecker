import React from "react";
import { useQuery } from "@tanstack/react-query";
import { base44 } from "@/api/base44Client";
import Reveal from "@/components/ui/Reveal";
import { TIMELINE } from "@/lib/siteData";

export default function Timeline() {
  const { data } = useQuery({
    queryKey: ["timeline"],
    queryFn: () => base44.entities.TimelineEntry.list("sort_order", 50),
  });
  const items = data?.length ? data : TIMELINE;
  return (
    <ol className="ml-2 md:ml-0 border-l md:border-l-0 border-anthracite/15 grid gap-10 md:grid-cols-3 md:gap-x-8 md:gap-y-12">
      {items.map((it, i) => (
        <li key={`${it.year}-${i}`} className="relative pl-7 md:pl-0 md:border-t md:border-anthracite/15 md:pt-6">
          <span className="absolute -left-[8px] top-1 md:left-0 md:-top-[8px] h-[15px] w-[15px] rounded-full bg-bordeaux ring-4 ring-sand" />
          <Reveal delay={(i % 3) * 0.08}>
            <p className="font-heading font-extrabold text-2xl text-bordeaux">{it.year}</p>
            <h3 className="mt-2 text-lg">{it.title}</h3>
            {it.text && <p className="mt-2 text-[15px] text-stone">{it.text}</p>}
          </Reveal>
        </li>
      ))}
    </ol>
  );
}