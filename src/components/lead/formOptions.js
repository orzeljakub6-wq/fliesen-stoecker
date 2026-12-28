export const STEPS = [
  { key: "category", title: "Worum geht es bei Ihrem Projekt?", options: ["Bad", "Wohnraum", "Treppen", "Balkon", "Terrasse", "Eingangsbereich", "Bodenaufbereitung", "Sonstiges"] },
  { key: "project_type", title: "Was möchten Sie machen lassen?", options: ["Renovierung", "Sanierung", "Teilsanierung", "Neugestaltung", "Barrierefreier Umbau", "Noch nicht sicher"] },
  { key: "stage", title: "Wie ist der Stand Ihres Projekts?", options: ["Erste Idee", "Planung läuft", "Materialauswahl läuft", "Umsetzung steht bevor"] },
  { key: "timeframe", title: "Wann soll das Projekt umgesetzt werden?", options: ["So bald wie möglich", "1–3 Monate", "3–6 Monate", "Später", "Noch offen"] },
  { key: "details", title: "Beschreiben Sie Ihr Projekt." },
  { key: "contact", title: "Ihre Kontaktdaten" },
];

// ?bereich=... → Kategorie im Formular
export const BEREICH_MAP = {
  bad: "Bad", wohnraum: "Wohnraum", treppen: "Treppen", balkon: "Balkon", terrasse: "Terrasse",
  eingangsbereich: "Eingangsbereich", bodenaufbereitung: "Bodenaufbereitung", sonstiges: "Sonstiges",
};

export const EMPTY_FORM = {
  category: "", project_type: "", stage: "", timeframe: "",
  message: "",
  first_name: "", last_name: "", email: "", phone: "", zip: "", city: "",
  privacy_accepted: false,
};

export const ERROR_TEXT = "Leider ist etwas schiefgelaufen. Bitte rufen Sie uns an: 02361 16636";

export function validateContact(f) {
  const e = {};
  if (!f.first_name.trim()) e.first_name = "Bitte geben Sie Ihren Vornamen an.";
  if (!f.last_name.trim()) e.last_name = "Bitte geben Sie Ihren Nachnamen an.";
  if (!f.email.trim()) e.email = "Bitte geben Sie Ihre E-Mail-Adresse an.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.trim())) e.email = "Bitte prüfen Sie die E-Mail-Adresse (z. B. name@beispiel.de).";
  const digits = f.phone.replace(/\D/g, "");
  if (!f.phone.trim()) e.phone = "Bitte geben Sie eine Telefonnummer an, damit wir Sie zurückrufen können.";
  else if (!/^[\d\s+()\/-]+$/.test(f.phone) || digits.length < 6) e.phone = "Bitte prüfen Sie die Telefonnummer (nur Ziffern, mindestens 6).";
  if (f.zip && !/^\d{5}$/.test(f.zip.trim())) e.zip = "Bitte geben Sie eine fünfstellige PLZ an.";
  if (!f.privacy_accepted) e.privacy_accepted = "Bitte stimmen Sie der Verarbeitung Ihrer Angaben zu.";
  return e;
}

// Macht aus den Formularschritten eine lesbare E-Mail für /mail/send.php.
export function buildMail(f) {
  const rows = [
    ["Kategorie", f.category], ["Vorhaben", f.project_type], ["Projektstand", f.stage], ["Zeitraum", f.timeframe],
    ["PLZ / Ort", `${f.zip.trim()} ${f.city.trim()}`.trim()],
  ].map(([k, v]) => `${k}: ${v || "–"}`);
  return {
    name: `${f.first_name.trim()} ${f.last_name.trim()}`.slice(0, 120),
    email: f.email.trim(),
    phone: f.phone.trim().slice(0, 50),
    message: ["Projektanfrage über die Startseite", "", ...rows, "", "Beschreibung:", f.message.trim() || "–"].join("\n"),
  };
}
