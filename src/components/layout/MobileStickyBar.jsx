import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Phone, Send } from "lucide-react";
import { useSiteSettings } from "@/hooks/useSiteSettings";
import { telHref } from "@/lib/siteData";

export default function MobileStickyBar() {
  const { pathname } = useLocation();
  const s = useSiteSettings();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (pathname === "/kontakt") return null;
  return (
    <div className={`md:hidden fixed inset-x-0 bottom-0 z-30 bg-bone/95 backdrop-blur-sm border-t border-anthracite/10 px-4 py-2.5 grid grid-cols-2 gap-2 transition-transform duration-300 ${visible ? "translate-y-0" : "translate-y-full"}`} aria-hidden={!visible}>
      <a href={telHref(s.phone)} tabIndex={visible ? 0 : -1} className="btn-outline !py-2.5"><Phone className="h-4 w-4" />Anrufen</a>
      <Link to="/kontakt#anfrage" tabIndex={visible ? 0 : -1} className="btn-primary !py-2.5"><Send className="h-4 w-4" />Anfrage</Link>
    </div>
  );
}