import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { Image } from "@/components/ui/image";

export default function SwfRoomTile({ room }) {
  const content = (
    <>
      <div className="overflow-hidden">
        <Image
          src={room.src}
          originWidth={room.width}
          originHeight={room.height}
          alt={`${room.name} mit Fliesen von SCHÖNER WOHNEN-Fliesen`}
          loading="lazy"
          className="block w-full transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
      </div>
      <div className="mt-4 flex flex-col items-start gap-1 border-b border-anthracite/20 pb-3">
        <h3 className="text-lg md:text-xl font-semibold text-anthracite">{room.name}</h3>
        {room.to && (
          <span className="inline-flex items-center gap-1.5 whitespace-nowrap text-sm font-medium text-bordeaux group-hover:text-bordeaux-hover">
            Galerie ansehen <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
          </span>
        )}
      </div>
    </>
  );

  if (!room.to) return <div>{content}</div>;
  return (
    <Link to={room.to} className="group block" aria-label={`${room.name}: Galerie ${room.gallery} ansehen`}>
      {content}
    </Link>
  );
}