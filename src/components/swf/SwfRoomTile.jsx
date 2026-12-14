import React from "react";
import { Link } from "react-router-dom";
import { Image } from "@/components/ui/image";

// Einheitliche Kachel im Format 3:4, Beschriftung als kleine weiße Fläche unten links.
export default function SwfRoomTile({ room }) {
  return (
    <Link to={room.to} className="group relative block overflow-hidden" aria-label={`${room.name}: Galerie ${room.gallery} ansehen`}>
      <Image
        src={room.src}
        alt={`${room.name} mit Fliesen von SCHÖNER WOHNEN-Fliesen`}
        loading="lazy"
        focalPointX={room.focusX ?? 0.5}
        focalPointY={0.5}
        className="block w-full aspect-[3/4] transition-transform duration-700 ease-out group-hover:scale-[1.03]"
      />
      <span className="absolute bottom-0 left-0 bg-white px-3 py-1.5 text-[13px] md:text-sm text-anthracite group-hover:text-bordeaux transition-colors">
        {room.name}
      </span>
    </Link>
  );
}