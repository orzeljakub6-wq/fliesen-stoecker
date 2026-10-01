import React from "react";
import { Link } from "react-router-dom";
import { Instagram, Facebook, ArrowUpRight } from "lucide-react";
import { useSiteSettings } from "@/hooks/useSiteSettings";
import { SERVICES, telHref } from "@/lib/siteData";
import { setConsent } from "@/lib/consent";
import { toast } from "@/components/ui/use-toast";
import Logo from "./Logo";

const COMPANY = [["Ausstellung", "/ausstellung"], ["Über uns", "/ueber-uns"], ["Kontakt", "/kontakt"], ["Downloads", "/downloads"]];
const LOCAL = [["Fliesenleger Recklinghausen", "/fliesenleger-recklinghausen"], ["Fliesenleger Herne", "/fliesenleger-herne"], ["Fliesenleger Gelsenkirchen", "/fliesenleger-gelsenkirchen"]];
const col = "text-xs font-semibold uppercase tracking-[0.14em] text-bone/60";
const link = "hover:text-bone transition-colors";

export default function Footer() {
  const s = useSiteSettings();
  const resetConsent = () => {
    setConsent(false);
    toast({ title: "Cookie-Einstellungen zurückgesetzt", description: "Karte und Rundgang werden erst nach erneuter Zustimmung geladen." });
  };
  return (
    <footer className="bg-anthracite text-bone/80">
      <div className="container-x pt-16 md:pt-20 pb-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo light />
            <p className="mt-5 text-[15px] text-bone/70 max-w-sm">Fliesenleger-Meisterbetrieb in Recklinghausen, Familienbetrieb in dritter Generation. Fliesen, Naturstein, Badsanierung und eigene Ausstellung.</p>
            {(s.instagram_url || s.facebook_url) && (
              <div className="mt-6 flex items-center gap-4">
                {s.instagram_url && <a href={s.instagram_url} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className={link}><Instagram className="h-5 w-5" strokeWidth={1.5} /></a>}
                {s.facebook_url && <a href={s.facebook_url} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className={link}><Facebook className="h-5 w-5" strokeWidth={1.5} /></a>}
              </div>
            )}
          </div>
          <div className="lg:col-span-2">
            <h3 className={col}>Leistungen</h3>
            <ul className="mt-5 space-y-2.5 text-[15px]">{SERVICES.map((sv) => <li key={sv.slug}><Link to={sv.href} className={link}>{sv.title}</Link></li>)}<li><Link to="/leistungen" className={`${link} text-bone/60`}>Alle Leistungen</Link></li></ul>
          </div>
          <div className="lg:col-span-2">
            <h3 className={col}>Unternehmen</h3>
            <ul className="mt-5 space-y-2.5 text-[15px]">{COMPANY.map(([l, to]) => <li key={to}><Link to={to} className={link}>{l}</Link></li>)}</ul>
            <h3 className={`${col} mt-8`}>Region</h3>
            <ul className="mt-4 space-y-2.5 text-[15px]">{LOCAL.map(([l, to]) => <li key={to}><Link to={to} className={link}>{l}</Link></li>)}</ul>
          </div>
          <div className="lg:col-span-4">
            <h3 className={col}>Kontakt</h3>
            <address className="mt-5 not-italic text-[15px] space-y-3">
              <p>{s.street}<br />{s.zip} {s.city}</p>
              <p><a href={telHref(s.phone)} className={link}>{s.phone}</a><br /><a href={`mailto:${s.email}`} className={link}>{s.email}</a></p>
              <p className="whitespace-pre-line text-bone/65">{s.opening_hours}</p>
            </address>
            <Link to="/kontakt#anfrage" className="btn-light mt-6 !py-3">Projekt anfragen</Link>
          </div>
        </div>
        <div className="mt-14 pt-6 border-t border-bone/15 flex flex-col md:flex-row md:items-center justify-between gap-4 text-sm text-bone/60">
          <span>© {new Date().getFullYear()} Fliesen Stöcker · Meisterbetrieb seit 1974</span>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            <Link to="/impressum" className={link}>Impressum</Link>
            <Link to="/datenschutz" className={link}>Datenschutz</Link>
            <button type="button" onClick={resetConsent} className={link}>Cookie-Einstellungen</button>
            <a href={s.die_meister_url} target="_blank" rel="noopener noreferrer" className={`${link} inline-flex items-center gap-1`}>Netzwerk „Die Meister“ <ArrowUpRight className="h-3.5 w-3.5" /></a>
          </div>
        </div>
      </div>
    </footer>
  );
}