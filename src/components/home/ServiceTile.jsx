import React from "react";
import { Link } from "react-router-dom";
import { Image } from "@/components/ui/image";

export default function ServiceTile({ service, aspect = "aspect-[4/3]", as: Heading = "h3" }) {
  return (
    <Link to={service.href} className="group block h-full">
      <div className={`bg-sand relative overflow-hidden rounded-[4px] ${aspect}`}>
        <Image src={service.image} alt={service.alt} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]" />
      </div>
      <div className="pt-4">
        <Heading className="group-hover:text-bordeaux text-xl transition-colors md:text-[1.35rem]">{service.title}</Heading>
        <p className="text-stone mt-1.5 text-[15px] leading-relaxed">{service.teaser}</p>
        <span className="text-link mt-3">Mehr erfahren <span aria-hidden="true">→</span></span>
      </div>
    </Link>
  );
}