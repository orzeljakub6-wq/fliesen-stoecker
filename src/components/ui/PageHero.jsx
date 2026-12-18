import React from "react";
import { Link } from "react-router-dom";
import { Image } from "@/components/ui/image";

// Kopfbereich der Unterseiten wie auf der Live-Website.
// crumbs: [{ label, to }] – der letzte Eintrag ist die aktuelle Seite.
export default function PageHero({ image, alt, label, title, text, children, crumbs, compact = false }) {
  return (
    <header className="bg-anthracite text-bone relative overflow-hidden">
      {image && (
        <div className="absolute inset-0">
          <Image src={image} alt={alt || ""} fetchpriority="high" loading="eager" className="absolute inset-0 h-full w-full object-cover opacity-60" />
          <div className="from-anthracite/85 via-anthracite/55 to-anthracite/10 absolute inset-0 bg-gradient-to-r" />
        </div>
      )}
      <div className={`container-x relative ${compact ? "py-14 md:py-20" : "py-16 md:py-28 lg:py-32"}`}>
        {crumbs && (
          <nav className="text-bone/75 mb-6 text-sm" aria-label="Brotkrumen">
            <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
              {crumbs.map((c, i) => (
                <li key={c.to} className="flex items-center gap-2">
                  {i < crumbs.length - 1 ? (
                    <><Link to={c.to} className="underline-offset-2 hover:underline">{c.label}</Link><span aria-hidden="true">/</span></>
                  ) : <span aria-current="page" className="font-medium">{c.label}</span>}
                </li>
              ))}
            </ol>
          </nav>
        )}
        <div className="max-w-3xl">
          {label && <span className="label-caps text-bone/85">{label}</span>}
          <h1 className="mt-4 text-3xl sm:text-4xl md:text-5xl lg:text-[3.25rem]">{title}</h1>
          {text && <p className="text-bone/85 mt-6 max-w-2xl text-lg md:text-xl">{text}</p>}
          {children && <div className="mt-8 flex flex-col gap-3 sm:flex-row">{children}</div>}
        </div>
      </div>
    </header>
  );
}