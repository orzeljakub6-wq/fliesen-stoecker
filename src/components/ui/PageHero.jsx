import React from "react";
import { motion } from "framer-motion";
import { Image } from "@/components/ui/image";

export default function PageHero({ image, alt, label, title, text, children, compact = false, breadcrumb }) {
  return (
    <section className="relative bg-anthracite text-bone overflow-hidden">
      {image && (
        <div className="absolute inset-0">
          <Image src={image} alt={alt || ""} fetchpriority="high" loading="eager" className="h-full w-full object-cover opacity-60" />
          <div className="absolute inset-0 bg-gradient-to-r from-anthracite/80 via-anthracite/50 to-anthracite/10" />
        </div>
      )}
      <div className={`relative container-x ${compact ? "py-16 md:py-20" : "py-20 md:py-28 lg:py-36"}`}>
        {breadcrumb}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }} className="max-w-3xl">
          {label && <span className="label-caps !text-bone/85 before:!bg-bone/85">{label}</span>}
          <h1 className="mt-4 text-4xl md:text-5xl lg:text-[3.5rem]">{title}</h1>
          {text && <p className="mt-6 max-w-2xl text-lg md:text-xl text-bone/85">{text}</p>}
          {children && <div className="mt-8 flex flex-col sm:flex-row gap-3">{children}</div>}
        </motion.div>
      </div>
    </section>
  );
}