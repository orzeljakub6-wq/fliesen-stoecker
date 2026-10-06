export const CRUD_CONFIG = {
  reviews: {
    entity: "Review", title: "Bewertungen", sort: "-review_date",
    defaults: { rating: 5, source: "Google", visible: true },
    required: ["author_name", "rating"],
    fields: [
      { key: "author_name", label: "Name *" },
      { key: "rating", label: "Sterne (1–5) *", type: "select", options: ["1", "2", "3", "4", "5"] },
      { key: "text", label: "Text", type: "textarea" },
      { key: "review_date", label: "Datum", type: "date" },
      { key: "source", label: "Quelle" },
      { key: "visible", label: "Sichtbar", type: "boolean" },
    ],
    summary: (r) => [`${"★".repeat(r.rating || 0)} ${r.author_name}`, r.text],
  },
  gallery: {
    entity: "ProjectImage", title: "Projektgalerie", sort: "sort_order",
    defaults: { visible: true, show_on_home: false, sort_order: 0 },
    required: ["image_url"],
    fields: [
      { key: "image_url", label: "Bild *", type: "file", accept: "image/*" },
      { key: "title", label: "Titel" },
      { key: "category", label: "Kategorie", type: "select", options: ["Bad", "Wohnraum", "Treppen", "Außen", "Bodenaufbereitung", "Ausstellung"], hint: "„Ausstellung“ erscheint auf der Ausstellungsseite." },
      { key: "alt", label: "Alt-Text (Bildbeschreibung)" },
      { key: "show_on_home", label: "Auf Startseite zeigen", type: "boolean" },
      { key: "sort_order", label: "Reihenfolge", type: "number" },
      { key: "visible", label: "Sichtbar", type: "boolean" },
    ],
    image: "image_url",
    summary: (r) => [r.title || "Ohne Titel", [r.category, r.show_on_home ? "Startseite" : null].filter(Boolean).join(" · ")],
  },
  downloads: {
    entity: "Download", title: "Downloads", sort: "sort_order",
    defaults: { visible: true, sort_order: 0 },
    required: ["title", "file_url"],
    fields: [
      { key: "title", label: "Titel *" },
      { key: "description", label: "Beschreibung", type: "textarea", rows: 3 },
      { key: "category", label: "Kategorie", hint: "z. B. Broschüre, Pflegehinweise, Formular" },
      { key: "file_url", label: "PDF-Datei *", type: "file", accept: "application/pdf,.pdf" },
      { key: "sort_order", label: "Reihenfolge", type: "number" },
      { key: "visible", label: "Sichtbar", type: "boolean" },
    ],
    summary: (r) => [r.title, r.category],
  },
  team: {
    entity: "TeamMember", title: "Team", sort: "sort_order",
    defaults: { visible: true, sort_order: 0 },
    required: ["name"],
    fields: [
      { key: "photo_url", label: "Foto", type: "file", accept: "image/*" },
      { key: "name", label: "Name *" },
      { key: "role", label: "Funktion" },
      { key: "sort_order", label: "Reihenfolge", type: "number" },
      { key: "visible", label: "Sichtbar", type: "boolean" },
    ],
    image: "photo_url",
    summary: (r) => [r.name, r.role],
  },
  timeline: {
    entity: "TimelineEntry", title: "Chronik", sort: "sort_order",
    defaults: { sort_order: 0 },
    required: ["year", "title"],
    fields: [
      { key: "year", label: "Jahr *" },
      { key: "title", label: "Titel *" },
      { key: "text", label: "Text", type: "textarea", rows: 3 },
      { key: "sort_order", label: "Reihenfolge", type: "number" },
    ],
    summary: (r) => [`${r.year} – ${r.title}`, r.text],
    emptyHint: "Solange keine Einträge existieren, zeigt die Website die Standard-Chronik.",
  },
};

export const SETTINGS_GROUPS = [
  { title: "Kontaktdaten & Öffnungszeiten", fields: [
    { key: "company_name", label: "Firmenname" }, { key: "phone", label: "Telefon" }, { key: "email", label: "E-Mail" },
    { key: "street", label: "Straße" }, { key: "zip", label: "PLZ" }, { key: "city", label: "Ort" },
    { key: "opening_hours", label: "Öffnungszeiten (mehrzeilig)", type: "textarea" },
  ] },
  { title: "Social Media", fields: [{ key: "instagram_url", label: "Instagram-URL" }, { key: "facebook_url", label: "Facebook-URL" }] },
  { title: "Google-Bewertung", fields: [
    { key: "google_rating", label: "Note (z. B. 4.8)", type: "number" }, { key: "google_review_count", label: "Anzahl Bewertungen", type: "number" },
    { key: "google_reviews_url", label: "Link zu den Bewertungen" },
  ] },
  { title: "Karte & 3D-Rundgang", fields: [{ key: "maps_embed_url", label: "Google-Maps-Embed-URL" }, { key: "tour_3d_url", label: "3D-Rundgang-URL" }] },
  { title: "Netzwerk „Die Meister“", fields: [
    { key: "die_meister_url", label: "Link" },
    { key: "logo_die_meister", label: "Logo „Die Meister“", type: "file", accept: "image/*", hint: "Wird im Abschnitt „Die Meister“ neben dem Link angezeigt, sobald hinterlegt." },
  ] },
  { title: "Logo", fields: [{ key: "logo_url", label: "Logo-Datei", type: "file", accept: "image/*", hint: "Wird im Footer automatisch weiß dargestellt." }] },
  { title: "Benachrichtigungs-E-Mail", fields: [{ key: "notification_email", label: "Empfänger für neue Anfragen" }] },
];