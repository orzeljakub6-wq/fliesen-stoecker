import { CATEGORIES } from "@/lib/consent";

export const BANNER_TEXT = "Mit Ihrer Einwilligung laden wir externe Inhalte wie die Karte von Google Maps und messen über Google Ads, ob eine Anfrage über unsere Anzeigen zustande kam. Dabei können die Anbieter Cookies setzen. Ohne Einwilligung bleibt beides aus. Ihre Auswahl können Sie jederzeit über „Cookie-Einstellungen“ im Fußbereich ändern.";

export const PREF_INTRO = "Hier legen Sie fest, welche Dienste von Drittanbietern auf dieser Website geladen werden dürfen.";

export const PREF_SECTIONS = [
  { id: CATEGORIES.necessary, title: "Notwendig", readOnly: true, text: "Speichert Ihre Auswahl in diesem Banner (Cookie „cc_cookie“, Speicherdauer 6 Monate). Ohne diese Angabe kann die Website Ihre Entscheidung nicht berücksichtigen." },
  { id: CATEGORIES.externalMedia, title: "Externe Medien", text: "Lädt die Karte von Google Maps auf der Start-, Ausstellungs- und Kontaktseite. Dabei werden u. a. Ihre IP-Adresse an Google übertragen, auch in die USA, und Google kann Cookies setzen." },
  { id: CATEGORIES.advertising, title: "Werbung (Google Ads)", text: "Misst, ob Besucher über unsere Anzeigen bei Google zu uns finden und eine Anfrage senden (Conversion-Tracking). Dazu lädt der Google-Tag, Google erhält u. a. Ihre IP-Adresse und Angaben zum Anzeigenklick, auch in die USA, und setzt Cookies (z. B. „_gcl_au“, bis zu 90 Tage)." },
];

export const ALL = Object.values(CATEGORIES);

export const btnPrimary = "min-h-[42px] rounded-[6px] border border-bordeaux bg-bordeaux px-4 py-2.5 text-sm font-semibold text-bone transition-colors hover:border-bordeaux-hover hover:bg-bordeaux-hover";
export const btnSecondary = "min-h-[42px] rounded-[6px] border border-[#d9d4c9] bg-sand px-4 py-2.5 text-sm font-semibold text-anthracite transition-colors hover:border-anthracite hover:bg-anthracite hover:text-bone";