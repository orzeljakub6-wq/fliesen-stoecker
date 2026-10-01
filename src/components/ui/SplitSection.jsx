import React from "react";
import { Image } from "@/components/ui/image";
import Reveal from "@/components/ui/Reveal";

export default function SplitSection({ image, alt, reverse = false, className = "", aspect = "aspect-[4/3]", children, id }) {
  return (
    <section id={id} className={`section ${className}`}>
      <div className="container-x grid gap-10 lg:gap-16 lg:grid-cols-12 lg:items-center">
        <Reveal className={`lg:col-span-6 ${reverse ? "lg:order-2" : ""}`}>
          <div className={`${aspect} overflow-hidden rounded-[4px] bg-sand`}>
            <Image src={image} alt={alt} loading="lazy" className="h-full w-full object-cover" />
          </div>
        </Reveal>
        <Reveal className={`lg:col-span-6 ${reverse ? "lg:order-1 lg:pr-8" : "lg:pl-8"}`} delay={0.1}>
          {children}
        </Reveal>
      </div>
    </section>
  );
}