import React, { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

// items: [{src, alt, title?, category?}], index: number | null
export default function Lightbox({ items, index, onChange, onClose }) {
  const open = index !== null && index !== undefined;
  const closeRef = useRef(null);
  const touchX = useRef(null);
  const prev = () => onChange((index - 1 + items.length) % items.length);
  const next = () => onChange((index + 1) % items.length);

  const handlers = useRef({});
  handlers.current = { prev, next, onClose };

  useEffect(() => {
    if (!open) return;
    const returnFocus = document.activeElement;
    closeRef.current?.focus();
    const onKey = (e) => {
      if (e.key === "Escape") handlers.current.onClose();
      if (e.key === "ArrowLeft") handlers.current.prev();
      if (e.key === "ArrowRight") handlers.current.next();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = ""; returnFocus?.focus?.(); };
  }, [open]);

  const item = open ? items[index] : null;
  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[60] bg-anthracite/95 flex flex-col" role="dialog" aria-modal="true" aria-label="Bildansicht"
          onTouchStart={(e) => { touchX.current = e.touches[0].clientX; }}
          onTouchEnd={(e) => { const d = e.changedTouches[0].clientX - (touchX.current ?? 0); if (Math.abs(d) > 50) (d > 0 ? prev() : next()); }}>
          <div className="flex items-center justify-between p-4 text-bone/80 text-sm">
            <span>{index + 1} / {items.length}</span>
            <button ref={closeRef} type="button" onClick={onClose} className="p-2 text-bone" aria-label="Schließen"><X className="h-6 w-6" /></button>
          </div>
          <div className="relative flex-1 flex items-center justify-center px-4 md:px-20 pb-4 min-h-0" onClick={(e) => e.target === e.currentTarget && onClose()}>
            <img src={item.src} alt={item.alt} className="max-h-full max-w-full object-contain rounded-[4px]" />
            {items.length > 1 && (<>
              <button type="button" onClick={prev} className="absolute left-2 md:left-6 p-3 rounded-full bg-bone/10 text-bone hover:bg-bone/20" aria-label="Vorheriges Bild"><ChevronLeft className="h-6 w-6" /></button>
              <button type="button" onClick={next} className="absolute right-2 md:right-6 p-3 rounded-full bg-bone/10 text-bone hover:bg-bone/20" aria-label="Nächstes Bild"><ChevronRight className="h-6 w-6" /></button>
            </>)}
          </div>
          {(item.title || item.alt) && <p className="px-4 pb-6 text-center text-sm text-bone/80">{item.title || item.alt}{item.category ? ` · ${item.category}` : ""}</p>}
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}