import React from "react";
import { SWF_LICENSE } from "@/lib/swfContent";

export default function SwfLicense() {
  return (
    <div className="bg-bone border-t border-border">
      <p className="container-x py-6 text-center text-[13px] leading-relaxed text-stone">{SWF_LICENSE}</p>
    </div>
  );
}