import React from "react";
import ImageGrid from "@/components/ui/ImageGrid";
import { IMG } from "@/lib/siteData";

const ITEMS = [
  { src: IMG.ausstellung_musterbad, alt: "Musterbad in der Ausstellung mit Waschtisch und Wandfliesen", title: "Musterbad" },
  { src: IMG.ausstellung_marmor, alt: "Badausstellung mit dunklen Marmorfliesen", title: "Marmor & Naturstein" },
  { src: IMG.ausstellung_naturstein, alt: "Musterständer mit Natursteinplatten", title: "Naturstein" },
  { src: IMG.ausstellung_schiefer, alt: "Großformatige Schieferplatten in der Ausstellung", title: "Schiefer" },
  { src: IMG.ausstellung_feinsteinzeug, alt: "Musterständer mit Feinsteinzeug", title: "Feinsteinzeug" },
  { src: IMG.ausstellung_drehstaender, alt: "Drehständer mit Fliesenmustern", title: "Fliesenmuster" },
  { src: IMG.ausstellung_regale, alt: "Musterwand mit Regalen voller Fliesenmuster", title: "Musterwand" },
  { src: IMG.ausstellung_xlight, alt: "Großformate der Serie XLight in der Ausstellung", title: "Großformate" },
  { src: IMG.meisterhaus_fassade, alt: "Fassade des Meisterhauses mit Fliesen-Stöcker-Schriftzug", title: "Das Meisterhaus" },
  { src: IMG.meisterhaus_die_meister, alt: "Meisterhaus mit Logo der Handwerkerkooperation Die Meister", title: "Meisterhaus mit „Die Meister“" },
  { src: IMG.meisterhaus_musterwand, alt: "Außenmusterwand am Parkplatz des Meisterhauses", title: "Außenmusterwand" },
  { src: IMG.meisterhaus_luftbild, alt: "Luftbild des Meisterhauses von Fliesen Stöcker", title: "Das Meisterhaus" },
];

// Zusätzliche Ausstellungsbilder, fest im Projekt hinterlegt.
export default function ShowroomGallery() {
  return (
    <div className="mt-4 md:mt-6">
      <ImageGrid items={ITEMS} />
    </div>
  );
}
