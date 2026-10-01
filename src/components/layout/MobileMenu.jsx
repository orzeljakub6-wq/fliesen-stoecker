import React, { useEffect, useRef, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { X, Phone, ChevronDown } from "lucide-react";
import { NAV, SERVICES } from "@/lib/siteData";
import Logo from "./Logo";

export default function MobileMenu({ open, onClose, phone, tel }) {
  const [servicesOpen, setServicesOpen] = useState(true);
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

  const linkCls = ({ isActive }) => `block py-3.5 text-xl font-semibold border-b border-anthracite/10 ${isActive ? "text-bordeaux" : "text-anthracite"}`;
  return (
    <AnimatePresence>
      {open && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }} className="fixed inset-0 z-50 bg-bone text-anthracite flex flex-col overflow-y-auto" role="dialog" aria-modal="true" aria-label="Navigation">
          <div className="container-x flex items-center justify-between h-20 shrink-0">
            <Logo onClick={onClose} />
            <button ref={closeRef} type="button" onClick={onClose} className="p-2.5" aria-label="Menü schließen"><X className="h-6 w-6" strokeWidth={1.75} /></button>
          </div>
          <nav className="container-x flex-1 pt-4" aria-label="Mobile Navigation">
            {NAV.map((n) => n.dropdown ? (
              <div key={n.to} className="border-b border-anthracite/10">
                <div className="flex items-center justify-between">
                  <NavLink to={n.to} end onClick={onClose} className={({ isActive }) => `py-3.5 text-xl font-semibold ${isActive ? "text-bordeaux" : ""}`}>{n.label}</NavLink>
                  <button type="button" onClick={() => setServicesOpen((o) => !o)} aria-expanded={servicesOpen} aria-label="Leistungen ein- oder ausklappen" className="p-3">
                    <ChevronDown className={`h-5 w-5 transition-transform ${servicesOpen ? "rotate-180" : ""}`} />
                  </button>
                </div>
                {servicesOpen && (
                  <ul className="pb-3 pl-4 border-l-2 border-bordeaux/40 ml-1 mb-3">
                    {SERVICES.map((s) => (
                      <li key={s.slug}><NavLink to={s.href} onClick={onClose} className={({ isActive }) => `block py-2 text-base ${isActive ? "text-bordeaux font-medium" : "text-anthracite/80"}`}>{s.title}</NavLink></li>
                    ))}
                  </ul>
                )}
              </div>
            ) : (
              <NavLink key={n.to} to={n.to} end={n.to === "/"} onClick={onClose} className={linkCls}>{n.label}</NavLink>
            ))}
            <div className="flex flex-wrap gap-x-6 gap-y-2 pt-5 text-sm text-stone">
              <Link to="/downloads" onClick={onClose}>Downloads</Link>
              <Link to="/impressum" onClick={onClose}>Impressum</Link>
              <Link to="/datenschutz" onClick={onClose}>Datenschutz</Link>
            </div>
          </nav>
          <div className="container-x py-8 flex flex-col gap-3 shrink-0">
            <a href={tel} className="btn-outline w-full"><Phone className="h-4 w-4" />{phone}</a>
            <Link to="/kontakt#anfrage" onClick={onClose} className="btn-primary w-full">Projekt anfragen</Link>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}