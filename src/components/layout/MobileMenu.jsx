import React, { useEffect, useRef } from "react";
import { Link, NavLink } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { NAV, SERVICES } from "@/lib/siteData";

export default function MobileMenu({ open, onClose, phone, tel }) {
  const closeRef = useRef(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e) => e.key === "Escape" && onCloseRef.current();
    document.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = ""; document.removeEventListener("keydown", onKey); };
  }, [open]);

  const main = ({ isActive }) => `block py-3.5 text-xl font-semibold ${isActive ? "text-bordeaux" : ""}`;
  const sub = ({ isActive }) => `block py-2 text-base ${isActive ? "text-bordeaux" : "text-anthracite/80"}`;
  return (
    <AnimatePresence>
      {open && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }} className="bg-bone text-anthracite fixed inset-0 z-50 flex flex-col overflow-y-auto" role="dialog" aria-modal="true" aria-label="Navigation">
          <div className="container-x flex h-20 shrink-0 items-center justify-between">
            <span className="font-heading text-lg font-bold">Menü</span>
            <button ref={closeRef} type="button" onClick={onClose} className="p-2.5" aria-label="Menü schließen"><X className="h-6 w-6" strokeWidth={1.75} /></button>
          </div>
          <nav className="container-x flex-1 pt-2" aria-label="Mobile Navigation">
            <ul>
              {NAV.map((n) => (
                <li key={n.to} className="border-anthracite/10 border-b">
                  <NavLink to={n.to} end onClick={onClose} className={main}>{n.label}</NavLink>
                  {n.dropdown && (
                    <ul className="border-bordeaux/40 mb-3 ml-1 border-l-2 pb-1 pl-4">
                      {SERVICES.map((s) => <li key={s.slug}><NavLink to={s.href} onClick={onClose} className={sub}>{s.title}</NavLink></li>)}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
            <div className="text-stone flex flex-wrap gap-x-6 gap-y-2 pt-5 text-sm">
              <Link to="/impressum" onClick={onClose}>Impressum</Link>
              <Link to="/datenschutz" onClick={onClose}>Datenschutz</Link>
            </div>
          </nav>
          <div className="container-x flex shrink-0 flex-col gap-3 py-8">
            <a href={tel} className="btn-outline w-full">{phone}</a>
            <Link to="/kontakt#anfrage" onClick={onClose} className="btn-primary w-full">Projekt anfragen</Link>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}