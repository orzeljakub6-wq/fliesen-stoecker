import React from "react";
import ImageGrid from "@/components/ui/ImageGrid";
import { IMG } from "@/lib/siteData";

const ITEMS = [
  { src: IMG.ausstellung_musterbad, alt: "Anwendungsbeispiel in der Ausstellung: Bad mit Waschtisch und Wandfliesen", title: "Anwendungsbeispiel" },
  { src: IMG.ausstellung_marmor, alt: "Badausstellung mit dunklen Marmorfliesen", title: "Anwendungsbeispiel" },
  { src: IMG.ausstellung_schiefer, alt: "Großformatige Schieferplatten in der Ausstellung" },
  { src: IMG.ausstellung_feinsteinzeug, alt: "Musterständer mit Feinsteinzeug" },
  { src: IMG.ausstellung_drehstaender, alt: "Drehständer mit Fliesenmustern" },
  { src: IMG.ausstellung_regale, alt: "Musterwand mit Regalen voller Fliesenmuster", title: "Großformate" },
  { src: IMG.ausstellung_xlight, alt: "Megaformate der Serie XLight in der Ausstellung", title: "Megaformate" },
  { src: IMG.meisterhaus_fassade, alt: "Fassade der Fliesenausstellung mit Fliesen-Stöcker-Schriftzug", title: "Fliesenausstellung" },
  { src: IMG.meisterhaus_die_meister, alt: "Meisterhaus mit Logo der Handwerkerkooperation Die Meister", title: "Meisterhaus der Handwerkerkooperation „Die Meister“" },
  { src: IMG.meisterhaus_musterwand, alt: "Außenmusterwand am Parkplatz des Meisterhauses", title: "Außenmusterwand" },
  { src: IMG.meisterhaus_luftbild, alt: "Luftbild der Gesamtausstellung von Fliesen Stöcker", title: "Die Gesamtausstellung" },
  ...[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => ({ src: `/images/ausstellung-neu-${n}.jpg`, alt: "Blick in die Fliesenausstellung von Fliesen Stöcker" })),
];

// Zusätzliche Ausstellungsbilder, fest im Projekt hinterlegt.
export default function ShowroomGallery() {
  return (
    <div className="mt-4 md:mt-6">
      <ImageGrid items={ITEMS} />
    </div>
  );
}
