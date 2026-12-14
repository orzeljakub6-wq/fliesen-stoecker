import React from "react";
import { Image } from "@/components/ui/image";
import { SWF_LOGO } from "@/lib/swfContent";

// Laut Logo-Richtlinie: unverändert, eckige weiße Fläche ohne Schatten,
// Schutzraum rundherum mindestens in Höhe des Buchstabens H (ca. 11 % der Logobreite).
export default function SwfLogo() {
  return (
    <div className="inline-block bg-white p-8 md:p-10">
      <Image
        src={SWF_LOGO.src}
        originWidth={SWF_LOGO.width}
        originHeight={SWF_LOGO.height}
        fittingType="fit"
        alt="Logo SCHÖNER WOHNEN-Fliesen"
        className="block w-[220px] sm:w-[260px] md:w-[300px]"
      />
    </div>
  );
}