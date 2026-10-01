import React, { useEffect, useRef, useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { Phone, Menu } from "lucide-react";
import { useSiteSettings } from "@/hooks/useSiteSettings";
import { NAV, telHref } from "@/lib/siteData";
import Logo from "./Logo";
import ServicesDropdown from "./ServicesDropdown";
import MobileMenu from "./MobileMenu";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const burgerRef = useRef(null);
  const s = useSiteSettings();
  const tel = telHref(s.phone);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const close = () => { setOpen(false); burgerRef.current?.focus(); };

  return (
    <>
      <header className={`sticky top-0 z-40 bg-bone/95 backdrop-blur-sm border-b transition-all duration-300 ${scrolled ? "border-anthracite/10" : "border-transparent"}`}>
        <div className={`container-x flex items-center justify-between gap-6 transition-all duration-300 ${scrolled ? "h-16" : "h-20 md:h-[5.5rem]"}`}>
          <Logo />
          <nav className="hidden lg:flex items-center gap-8" aria-label="Hauptnavigation">
            {NAV.map((n) => n.dropdown ? <ServicesDropdown key={n.to} /> : (
              <NavLink key={n.to} to={n.to} end={n.to === "/"} className={({ isActive }) => `nav-link py-2 ${isActive ? "active" : ""}`}>{n.label}</NavLink>
            ))}
          </nav>
          <div className="flex items-center gap-1 md:gap-5">
            <a href={tel} className="hidden md:inline-flex items-center gap-2 text-[15px] font-medium text-anthracite hover:text-bordeaux transition-colors">
              <Phone className="h-4 w-4" strokeWidth={1.75} />{s.phone}
            </a>
            <a href={tel} className="md:hidden p-2.5 text-anthracite" aria-label={`Anrufen: ${s.phone}`}><Phone className="h-5 w-5" strokeWidth={1.75} /></a>
            <Link to="/kontakt#anfrage" className="hidden sm:inline-flex btn-primary !py-2.5 !px-5">Projekt anfragen</Link>
            <button ref={burgerRef} type="button" className="lg:hidden p-2.5 text-anthracite" onClick={() => setOpen(true)} aria-label="Menü öffnen" aria-expanded={open}>
              <Menu className="h-6 w-6" strokeWidth={1.75} />
            </button>
          </div>
        </div>
      </header>
      <MobileMenu open={open} onClose={close} phone={s.phone} tel={tel} />
    </>
  );
}