import React, { useRef, useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { Phone, Menu } from "lucide-react";
import { useSiteSettings } from "@/hooks/useSiteSettings";
import { NAV, telHref } from "@/lib/siteData";
import Logo from "./Logo";
import ServicesDropdown from "./ServicesDropdown";
import MobileMenu from "./MobileMenu";

export default function Header() {
  const [open, setOpen] = useState(false);
  const burgerRef = useRef(null);
  const s = useSiteSettings();
  const tel = telHref(s.phone);
  const close = () => { setOpen(false); burgerRef.current?.focus(); };

  return (
    <>
      <header className="bg-bone/95 border-anthracite/10 sticky top-0 z-40 border-b backdrop-blur-sm">
        <div className="container-x flex h-20 items-center justify-between gap-6 md:h-[5.5rem]">
          <Logo />
          <nav className="hidden items-center gap-8 lg:flex" aria-label="Hauptnavigation">
            {NAV.map((n) => n.dropdown ? <ServicesDropdown key={n.to} /> : (
              <NavLink key={n.to} to={n.to} end={n.to === "/"} className={({ isActive }) => `nav-link py-2 ${isActive ? "active" : ""}`}>{n.label}</NavLink>
            ))}
          </nav>
          <div className="flex items-center gap-1 md:gap-5">
            <a href={tel} className="text-anthracite hover:text-bordeaux hidden text-[15px] font-medium transition-colors md:inline-flex">{s.phone}</a>
            <a href={tel} className="text-anthracite p-2.5 md:hidden" aria-label={`Anrufen: ${s.phone}`}><Phone className="h-5 w-5" strokeWidth={1.75} /></a>
            <Link to="/kontakt#anfrage" className="btn-primary hidden !px-5 !py-2.5 sm:inline-flex">Projekt anfragen</Link>
            <button ref={burgerRef} type="button" className="text-anthracite p-2.5 lg:hidden" onClick={() => setOpen(true)} aria-label="Menü öffnen" aria-expanded={open}>
              <Menu className="h-6 w-6" strokeWidth={1.75} />
            </button>
          </div>
        </div>
      </header>
      <MobileMenu open={open} onClose={close} phone={s.phone} tel={tel} />
    </>
  );
}