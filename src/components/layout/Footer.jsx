import React from "react";
import { Link } from "react-router-dom";
import { useSiteSettings } from "@/hooks/useSiteSettings";
import { SERVICES, GOOGLE_PROFILE_URL, telHref } from "@/lib/siteData";
import { setConsent } from "@/lib/consent";
import { toast } from "@/components/ui/use-toast";
import Logo from "./Logo";
import OpeningHours from "./OpeningHours";

const COMPANY = [["Ausstellung", "/ausstellung"], ["Über uns", "/ueber-uns"], ["Kontakt", "/kontakt"]];
const LOCAL = [["Fliesenleger Recklinghausen", "/fliesenleger-recklinghausen"], ["Fliesenleger Herne", "/fliesenleger-herne"], ["Fliesenleger Gelsenkirchen", "/fliesenleger-gelsenkirchen"]];
const col = "text-bone/60 text-xs font-semibold tracking-[0.14em] uppercase";
const link = "hover:text-bone transition-colors";

export default function Footer() {
  const s = useSiteSettings();
  const resetConsent = () => {
    setConsent(false);
    toast({ title: "Cookie-Einstellungen zurückgesetzt", description: "Karte und Rundgang werden erst nach erneuter Zustimmung geladen." });
  };
  return (
    <footer className="bg-anthracite text-bone/80">
      <div className="container-x pt-16 pb-24 md:pt-20 md:pb-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12">
          <section aria-labelledby="footer-kontakt" className="lg:col-span-4">
            <Logo light />
            <h2 id="footer-kontakt" className="sr-only">Kontakt</h2>
            <p className="text-bone/70 mt-5 max-w-sm text-[15px]">Fliesenleger-Meisterbetrieb in Recklinghausen, Familienbetrieb in dritter Generation. Fliesen, Naturstein, Badsanierung und eigene Ausstellung.</p>
            <address className="mt-6 space-y-3 text-[15px] not-italic">
              <p>Fliesen Stöcker<br />{s.street}<br />{s.zip} {s.city}</p>
              <p>Telefon: <a href={telHref(s.phone)} className={link}>{s.phone}</a><br />E-Mail: <a href={`mailto:${s.email}`} className={link}>{s.email}</a></p>
            </address>
          </section>
          <section aria-labelledby="footer-leistungen" className="lg:col-span-2">
            <h2 id="footer-leistungen" className={col}>Leistungen</h2>
            <ul className="mt-5 space-y-2.5 text-[15px]">{SERVICES.map((sv) => <li key={sv.slug}><Link to={sv.href} className={link}>{sv.title}</Link></li>)}</ul>
          </section>
          <section aria-labelledby="footer-unternehmen" className="lg:col-span-3">
            <h2 id="footer-unternehmen" className={col}>Unternehmen</h2>
            <ul className="mt-5 space-y-2.5 text-[15px]">{COMPANY.map(([l, to]) => <li key={to}><Link to={to} className={link}>{l}</Link></li>)}</ul>
            <h2 className={`${col} mt-8`}>Region</h2>
            <ul className="mt-4 space-y-2.5 text-[15px]">{LOCAL.map(([l, to]) => <li key={to}><Link to={to} className={link}>{l}</Link></li>)}</ul>
          </section>
          <section aria-labelledby="footer-oeffnungszeiten" className="lg:col-span-3">
            <h2 id="footer-oeffnungszeiten" className={col}>Öffnungszeiten</h2>
            <OpeningHours className="text-bone/80 mt-5 text-[15px]" />
            <Link to="/kontakt#anfrage" className="btn-light mt-6 !py-3">Projekt anfragen</Link>
          </section>
        </div>
        <div className="border-bone/15 text-bone/60 mt-14 flex flex-col justify-between gap-4 border-t pt-6 text-sm md:flex-row md:items-center">
          <p>© {new Date().getFullYear()} Fliesen-Stöcker Fliesenhandels- u. Verlegungsgesellschaft mbH</p>
          <nav aria-label="Rechtliches">
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              <li><Link to="/impressum" className={link}>Impressum</Link></li>
              <li><Link to="/datenschutz" className={link}>Datenschutz</Link></li>
              <li className={link}><button type="button" onClick={resetConsent}>Cookie-Einstellungen</button></li>
              <li><a href={GOOGLE_PROFILE_URL} rel="noopener noreferrer" target="_blank" className={link}>Google-Unternehmensprofil</a></li>
            </ul>
          </nav>
        </div>
        <p className="text-bone/40 mt-6 text-xs md:text-right">made by <a href="https://www.brandtiger.de" target="_blank" rel="noopener noreferrer" className="hover:text-bone/70 transition-colors">Brandtiger</a></p>
      </div>
    </footer>
  );
}