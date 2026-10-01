import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Image } from "@/components/ui/image";
import Reveal from "@/components/ui/Reveal";

export default function ServiceTile({ service, index, aspect = "aspect-[4/3]" }) {
  return (
    <Reveal delay={(index % 4) * 0.06}>
      <Link to={service.href} className="group block h-full">
        <div className={`${aspect} overflow-hidden rounded-[4px] bg-sand`}>
          <Image src={service.image} alt={service.alt} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]" />
        </div>
        <div className="pt-4">
          <h3 className="text-xl md:text-[1.35rem] group-hover:text-bordeaux transition-colors">{service.title}</h3>
          <p className="mt-1.5 text-[15px] text-stone leading-relaxed">{service.teaser}</p>
          <span className="text-link mt-3">Mehr erfahren <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" /></span>
        </div>
      </Link>
    </Reveal>
  );
}