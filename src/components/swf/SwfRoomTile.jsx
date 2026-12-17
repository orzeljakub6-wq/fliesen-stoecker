import React from "react";
import { Link } from "react-router-dom";
import { Image } from "@/components/ui/image";

// Vollständiges Originalbild im eigenen Seitenverhältnis (kein Zuschnitt, keine Überlagerung),
// Beschriftung unterhalb des Fotos.
export default function SwfRoomTile({ room }) {
  return (
    <Link to={room.to} className="group block" aria-label={`${room.name}: Galerie ${room.gallery} ansehen`}>
      <Image
        src={room.src}
        originWidth={room.width}
        originHeight={room.height}
        fittingType="fit"
        alt={`${room.name} mit Fliesen von SCHÖNER WOHNEN-Fliesen`}
        loading="lazy"
        className="block w-full transition-opacity duration-300 group-hover:opacity-90"
      />
      <span className="mt-3 block text-sm md:text-[15px] font-semibold text-bone group-hover:text-brass transition-colors">
        {room.name}
      </span>
    </Link>
  );
}