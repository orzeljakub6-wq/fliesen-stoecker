import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Inbox, Settings, Megaphone, Star, Images, FileDown, Users, History, Scale, ExternalLink, Loader2, LogOut } from "lucide-react";
import { base44 } from "@/api/base44Client";
import { DEFAULT_SETTINGS } from "@/lib/siteData";
import AdminRequests from "@/components/admin/AdminRequests";
import AdminSettings from "@/components/admin/AdminSettings";
import AdminBanner from "@/components/admin/AdminBanner";
import AdminLegal from "@/components/admin/AdminLegal";
import AdminCrud from "@/components/admin/AdminCrud";

const SECTIONS = [
  { key: "requests", label: "Anfragen", icon: Inbox, el: <AdminRequests /> },
  { key: "settings", label: "Einstellungen", icon: Settings, el: <AdminSettings /> },
  { key: "banner", label: "Newsbanner", icon: Megaphone, el: <AdminBanner /> },
  { key: "reviews", label: "Bewertungen", icon: Star, el: <AdminCrud kind="reviews" /> },
  { key: "gallery", label: "Projektgalerie", icon: Images, el: <AdminCrud kind="gallery" /> },
  { key: "downloads", label: "Downloads", icon: FileDown, el: <AdminCrud kind="downloads" /> },
  { key: "team", label: "Team", icon: Users, el: <AdminCrud kind="team" /> },
  { key: "timeline", label: "Chronik", icon: History, el: <AdminCrud kind="timeline" /> },
  { key: "legal", label: "Rechtliches", icon: Scale, el: <AdminLegal /> },
];

function Center({ children }) {
  return <div className="min-h-screen bg-sand flex items-center justify-center p-6"><div className="max-w-md text-center">{children}</div></div>;
}

function AdminShell({ user }) {
  const [active, setActive] = useState("requests");
  const qc = useQueryClient();
  const { data: settings } = useQuery({ queryKey: ["site-settings"], queryFn: () => base44.entities.SiteSettings.list("-updated_date", 1) });
  const { data: newOnes = [] } = useQuery({ queryKey: ["admin-new-count"], queryFn: () => base44.entities.ProjectRequest.filter({ status: "neu" }, "-created_date", 200) });

  // Beim ersten Aufruf Standard-Einstellungen anlegen
  useEffect(() => {
    if (settings && settings.length === 0) {
      base44.entities.SiteSettings.create(DEFAULT_SETTINGS).then(() => qc.invalidateQueries({ queryKey: ["site-settings"] }));
    }
  }, [settings, qc]);

  const current = SECTIONS.find((s) => s.key === active);
  return (
    <div className="min-h-screen bg-sand text-anthracite lg:flex">
      <aside className="lg:w-64 lg:shrink-0 lg:min-h-screen bg-anthracite text-bone/85 lg:sticky lg:top-0 lg:h-screen flex flex-col">
        <div className="px-5 py-5 flex items-center justify-between lg:block">
          <p className="font-heading font-bold text-bone">Fliesen Stöcker <span className="font-normal text-bone/60">· Admin</span></p>
          <Link to="/" className="lg:mt-2 inline-flex items-center gap-1.5 text-sm text-bone/70 hover:text-bone">Zur Website <ExternalLink className="h-3.5 w-3.5" /></Link>
        </div>
        <nav aria-label="Adminbereich" className="flex lg:flex-col gap-1 overflow-x-auto no-scrollbar px-3 pb-3 lg:pb-0 lg:flex-1">
          {SECTIONS.map(({ key, label, icon: Icon }) => (
            <button key={key} type="button" onClick={() => setActive(key)} aria-current={active === key ? "page" : undefined}
              className={`shrink-0 flex items-center gap-3 rounded-[4px] px-3 py-2 text-sm text-left whitespace-nowrap transition-colors ${active === key ? "bg-bone text-anthracite" : "hover:bg-bone/10"}`}>
              <Icon className="h-4 w-4" />{label}
              {key === "requests" && newOnes.length > 0 && <span className="ml-auto rounded-full bg-bordeaux text-bone text-[11px] px-2 py-0.5">{newOnes.length}</span>}
            </button>
          ))}
        </nav>
        <div className="hidden lg:block px-5 py-4 border-t border-bone/10 text-xs text-bone/60">
          <p className="truncate">{user.email}</p>
          <button type="button" onClick={() => base44.auth.logout("/")} className="mt-2 inline-flex items-center gap-1.5 hover:text-bone"><LogOut className="h-3.5 w-3.5" />Abmelden</button>
        </div>
      </aside>
      <main className="flex-1 min-w-0 p-5 md:p-8 lg:p-10 max-w-6xl">{settings?.length ? current.el : <Loader2 className="h-5 w-5 animate-spin text-stone" />}</main>
    </div>
  );
}

export default function Admin() {
  const { data: user, isLoading } = useQuery({
    queryKey: ["admin-me"],
    queryFn: async () => ((await base44.auth.isAuthenticated()) ? base44.auth.me() : null),
    retry: false,
  });
  useEffect(() => { document.title = "Admin | Fliesen Stöcker"; }, []);

  if (isLoading) return <Center><Loader2 className="h-6 w-6 animate-spin mx-auto text-stone" /></Center>;
  if (!user) return (
    <Center>
      <h1 className="text-2xl">Adminbereich</h1>
      <p className="mt-3 text-stone">Bitte melden Sie sich an, um fortzufahren.</p>
      <button type="button" onClick={() => base44.auth.redirectToLogin(window.location.href)} className="btn-primary mt-6">Anmelden</button>
    </Center>
  );
  if (user.role !== "admin") return (
    <Center>
      <h1 className="text-2xl">Kein Zugriff</h1>
      <p className="mt-3 text-stone">Ihr Konto hat keine Berechtigung für den Adminbereich.</p>
      <Link to="/" className="btn-outline mt-6">Zur Website</Link>
    </Center>
  );
  return <AdminShell user={user} />;
}