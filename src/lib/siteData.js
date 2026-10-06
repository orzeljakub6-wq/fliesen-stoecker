import { IMPRESSUM_DEFAULT, DATENSCHUTZ_DEFAULT } from "./legalDefaults";

// Zentrale Bildquellen. "echt_" = echte Fotos des Betriebs, alle anderen sind Beispielbilder.
export const IMG = {
  echt_exterior: "https://base44.app/api/apps/6aaa9e87cce8cda8cb4bea3a/files/mp/public/6aaa9e87cce8cda8cb4bea3a/79fe10c08_fliesen_stoecker.jpg",
  echt_showroom: "https://base44.app/api/apps/6aaa9e87cce8cda8cb4bea3a/files/mp/public/6aaa9e87cce8cda8cb4bea3a/fe66a2221_s7.jpg",
  echt_owners: "https://base44.app/api/apps/6aaa9e87cce8cda8cb4bea3a/files/mp/public/6aaa9e87cce8cda8cb4bea3a/efeb062a8_markus_patrick.png",
  echt_verlegung: "https://base44.app/api/apps/6aaa9e87cce8cda8cb4bea3a/files/mp/public/6aaa9e87cce8cda8cb4bea3a/63c6b528b_verlegung.jpg",
  baeder: "https://media.base44.com/images/public/6aaa9e87cce8cda8cb4bea3a/adf8772bc_generated_image.png",
  wohnraum: "https://media.base44.com/images/public/6aaa9e87cce8cda8cb4bea3a/2111c60f0_generated_image.png",
  treppen: "https://media.base44.com/images/public/6aaa9e87cce8cda8cb4bea3a/a56231db2_generated_image.png",
  boden: "https://media.base44.com/images/public/6aaa9e87cce8cda8cb4bea3a/a950e4114_generated_image.png",
  balkone: "https://media.base44.com/images/public/6aaa9e87cce8cda8cb4bea3a/4638422c3_generated_image.png",
  terrassen: "https://media.base44.com/images/public/6aaa9e87cce8cda8cb4bea3a/d21e7186d_generated_image.png",
  eingang: "https://media.base44.com/images/public/6aaa9e87cce8cda8cb4bea3a/cf69f1488_generated_image.png",
  badsanierung: "https://media.base44.com/images/public/6aaa9e87cce8cda8cb4bea3a/e9b55b8f3_generated_image.png",
  projektBad: "https://media.base44.com/images/public/6aaa9e87cce8cda8cb4bea3a/59343c7af_generated_image.png",
  projektWohnraum: "https://media.base44.com/images/public/6aaa9e87cce8cda8cb4bea3a/a9174b272_generated_image.png",
  projektTerrasse: "https://media.base44.com/images/public/6aaa9e87cce8cda8cb4bea3a/663459936_generated_image.png",
  projektTreppe: "https://media.base44.com/images/public/6aaa9e87cce8cda8cb4bea3a/e02428c5d_generated_image.png",
  holzoptik: "https://media.base44.com/images/public/6aaa9e87cce8cda8cb4bea3a/2ad5f95e3_generated_image.png",
  naturstein: "https://media.base44.com/images/public/6aaa9e87cce8cda8cb4bea3a/4a32feaf2_generated_image.png",
  material: "https://media.base44.com/images/public/6aaa9e87cce8cda8cb4bea3a/a8c65320f_generated_image.png",
  handwerk: "https://media.base44.com/images/public/6aaa9e87cce8cda8cb4bea3a/893de998b_generated_image.png",
};

export const LOGO_FALLBACK = "https://www.fliesen-stoecker.de/images/logo.png";
export const SITE_URL = "https://www.fliesen-stoecker.de";

export const NAV = [
  { label: "Home", to: "/" },
  { label: "Leistungen", to: "/leistungen", dropdown: true },
  { label: "Ausstellung", to: "/ausstellung" },
  { label: "Über uns", to: "/ueber-uns" },
  { label: "Kontakt", to: "/kontakt" },
];

export const SERVICES = [
  { slug: "baeder", bereich: "bad", title: "Bäder", teaser: "Badgestaltung, 3D-Planung, Sanierung und barrierefreie Umbauten", image: IMG.baeder, alt: "Bodengleiche Dusche mit großformatigen Fliesen in warmem Steingrau" },
  { slug: "wohnraum", bereich: "wohnraum", title: "Wohnraum", teaser: "Böden für Wohnen, Küche und Flur – inklusive Estrich und Fußbodenheizung", image: IMG.wohnraum, alt: "Wohnraum mit großformatigen Fliesen in heller Betonoptik" },
  { slug: "treppen", bereich: "treppen", title: "Treppen", teaser: "Klassische Fliesen, Großformate und Naturstein in Blockstufenoptik", image: IMG.treppen, alt: "Treppe mit Natursteinfliesen in Blockstufenoptik" },
  { slug: "bodenaufbereitung", bereich: "bodenaufbereitung", title: "Bodenaufbereitung", teaser: "Reinigung, Versiegelung und Auffrischung bestehender Beläge", image: IMG.boden, alt: "Frisch versiegelter Natursteinboden im Detail" },
  { slug: "balkone", bereich: "balkon", title: "Balkone", teaser: "Frostsichere Beläge, Sanierung und saubere Anschlüsse", image: IMG.balkone, alt: "Sanierter Balkon mit großformatigen Feinsteinzeugfliesen" },
  { slug: "terrassen", bereich: "terrasse", title: "Terrassen", teaser: "Naturstein und Großformat für dauerhafte Außenflächen", image: IMG.terrassen, alt: "Gartenterrasse mit großformatigen Natursteinplatten" },
  { slug: "eingangsbereiche", bereich: "eingangsbereich", title: "Eingangsbereiche", teaser: "Robuste Oberflächen mit repräsentativer Wirkung", image: IMG.eingang, alt: "Eingangsbereich mit anthrazitfarbenen Großformatfliesen" },
].map((s) => ({ ...s, href: `/leistungen/${s.slug}` }));

export const PROJECTS = [
  { title: "Bad mit Marmoroptik", category: "Bad", src: IMG.projektBad, alt: "Bad mit weißen Wandfliesen in Marmoroptik und gefliester Wannenverkleidung" },
  { title: "Küche in Holzoptik", category: "Wohnraum", src: IMG.projektWohnraum, alt: "Küchenboden mit Fliesen in Holzoptik" },
  { title: "Treppe in Anthrazit", category: "Treppen", src: IMG.projektTreppe, alt: "Treppe mit anthrazitfarbenen Großformatfliesen in Blockstufenoptik" },
  { title: "Flur in Holzoptik", category: "Wohnraum", src: IMG.holzoptik, alt: "Flur mit Fliesen in heller Holzoptik" },
  { title: "Barrierefreies Bad", category: "Bad", src: IMG.badsanierung, alt: "Barrierefreies Bad mit bodengleicher Dusche, Haltegriff und Klappsitz" },
  { title: "Terrasse aus Naturstein", category: "Außen", src: IMG.projektTerrasse, alt: "Gartenterrasse mit hellen Natursteinplatten und Stufen zum Rasen" },
];

export const TIMELINE = [
  { year: "1974", title: "Gründung", text: "Fliesenlegermeister Bernhard Stöcker macht sich mit einem Fliesenverlegebetrieb selbstständig." },
  { year: "1987", title: "Erste Ausstellung", text: "Die Nachfrage nach Terra-Cotta wächst – gleichzeitig eröffnet die erste eigene Fliesenausstellung." },
  { year: "2002", title: "Zweite Generation", text: "Markus und Patrick Stöcker, seit 2001 Fliesenlegermeister, übernehmen den Betrieb vom Vater." },
  { year: "2007", title: "Meisterhaus", text: "Die neue Ausstellung eröffnet als Teil des Informationszentrums der Handwerkerkooperation „Die Meister“." },
  { year: "2015 / 2017", title: "Erweiterung & Gutachter", text: "Die Ausstellung wächst um ein Gebäude mit 300 m². Markus Stöcker wird öffentlich bestellter und vereidigter Sachverständiger." },
  { year: "2021 / 2023", title: "Dritte Generation", text: "Philip, Noah und Robin Stöcker, die Söhne von Markus und Patrick, steigen in den Betrieb ein." },
];

export const DEFAULT_SETTINGS = {
  company_name: "Fliesen Stöcker",
  phone: "02361 16636",
  email: "info@fliesen-stoecker.de",
  street: "Friedrich-Ebert-Str. 100",
  zip: "45659",
  city: "Recklinghausen",
  opening_hours: "Mo–Fr: 10:00–12:00 und 13:00–17:00 Uhr\nSa: 10:00–13:00 Uhr\nJeden 1. Sonntag im Monat 14:00–17:00 Uhr – Schautag (keine Beratung, kein Verkauf)",
  instagram_url: "",
  facebook_url: "",
  maps_embed_url: "https://www.google.com/maps?q=Friedrich-Ebert-Str.+100,+45659+Recklinghausen&output=embed",
  tour_3d_url: "https://www.fliesen-stoecker.de/vtour/vtour/tour.html",
  die_meister_url: "http://www.diemeister.net/",
  logo_die_meister: "",
  google_rating: 4.8,
  google_review_count: 22,
  google_reviews_url: "https://www.google.com/maps/search/?api=1&query=Fliesen+St%C3%B6cker+Friedrich-Ebert-Str.+100+Recklinghausen",
  banner_active: false,
  banner_headline: "",
  banner_text: "",
  banner_link: "",
  banner_link_text: "",
  impressum_markdown: IMPRESSUM_DEFAULT,
  datenschutz_markdown: DATENSCHUTZ_DEFAULT,
  logo_url: "",
  notification_email: "info@fliesen-stoecker.de",
};

export const telHref = (phone) => `tel:+49${phone.replace(/[^\d]/g, "").replace(/^0/, "")}`;
export const MAPS_ROUTE_URL = "https://www.google.com/maps/dir/?api=1&destination=Friedrich-Ebert-Str.+100,+45659+Recklinghausen";