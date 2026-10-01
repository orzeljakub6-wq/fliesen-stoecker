import React from "react";

export default function SectionHeader({ label, title, text, className = "", as: Tag = "h2", light = false }) {
  return (
    <div className={className}>
      {label && <span className={`label-caps ${light ? "!text-bone/80 before:!bg-bone/80" : ""}`}>{label}</span>}
      <Tag className={`mt-4 text-3xl md:text-4xl lg:text-[2.75rem] max-w-2xl ${light ? "text-bone" : ""}`}>{title}</Tag>
      {text && <p className={`mt-5 max-w-xl text-lg ${light ? "text-bone/80" : "text-stone"}`}>{text}</p>}
    </div>
  );
}