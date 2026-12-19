import { IMPRESSUM_DEFAULT, DATENSCHUTZ_DEFAULT } from "./legalDefaults";

// Alle Bilder liegen als feste Dateien im Projekt (public/images) – keine externen Quellen, keine Datenbank.
const p = (file) => `/images/${file}`;

export const IMG = {
  // Meisterhaus (Außen)
  echt_exterior: p("meisterhaus-ansicht-ecke.jpg"),
  meisterhaus_fassade: p("meisterhaus-fassade-fliesen-stoecker.jpg"),
  meisterhaus_die_meister: p("meisterhaus-die-meister-fassade.jpg"),
  meisterhaus_hecke: p("meisterhaus-ansicht-hecke.jpg"),
  meisterhaus_musterwand: p("meisterhaus-aussenmusterwand-parkplatz.jpg"),
  meisterhaus_luftbild: p("meisterhaus-luftbild.jpg"),
  // Ausstellung
  ausstellung_aussen: p("ausstellung-fliesenausstellung-aussen.jpg"),
  echt_showroom: p("ausstellung-ueberblick-halle.jpg"),
  ausstellung_musterbad: p("ausstellung-musterbad-waschtisch.jpg"),
  ausstellung_naturstein: p("ausstellung-musterstaender-natursteinplatten.jpg"),
  ausstellung_marmor: p("ausstellung-badausstellung-dunkler-marmor.jpg"),
  ausstellung_drehstaender: p("ausstellung-drehstaender-fliesenmuster.jpg"),
  ausstellung_schiefer: p("ausstellung-grossformat-schiefer.jpg"),
  ausstellung_feinsteinzeug: p("ausstellung-musterstaender-feinsteinzeug.jpg"),
  ausstellung_regale: p("ausstellung-musterwand-regale.jpg"),
  ausstellung_xlight: p("ausstellung-xlight-grossformate.jpg"),
  // Team
  echt_owners: p("markus-und-patrick-stoecker-namen.jpg"),
  team_familie: p("team-mitarbeiter-familie-stoecker.jpg"),
  // Verlegung
  echt_verlegung: p("verlegung-grossformat-terrasse.jpg"),
  handwerk: p("verlegung-wandfliesen-bad.jpg"),
  verlegung_drainage: p("verlegung-drainagemoertel-terrasse.jpg"),
  verlegung_hof: p("verlegung-terrassenplatten-hof.jpg"),
  // Leistungen / Projekte
  baeder: p("bad-walk-in-dusche-minimalistisch.jpg"),
  wohnraum: p("wohnraum-holzoptik.jpg"),
  treppen: p("vn-treppe-innen-nachher.jpg"),
  boden: p("vn-bodenreinigung-nachher.jpg"),
  balkone: p("balkon-duennbett-fertig.jpg"),
  terrassen: p("terrasse-glasdach-fertig.jpg"),
  eingang: p("vn-eingangstreppe-nachher.jpg"),
  badsanierung: p("vn-bad-marmor-nachher.jpg"),
  bad_hauptbild: p("bad-hauptbild.jpg"),
  projektBad: p("bad-walk-in-dusche-ornamentboden.jpg"),
  projektWohnraum: p("vn-wohnraum-nachher.jpg"),
  projektTerrasse: p("terrasse-grossformat-backsteinhaus.jpg"),
  projektTreppe: p("vn-eingangstreppe-nachher.jpg"),
  holzoptik: p("wohnraum-sofa-grossformat.jpg"),
  naturstein: p("ausstellung-musterstaender-natursteinplatten.jpg"),
  material: p("ausstellung-xlight-grossformate.jpg"),
  bad_wanne: p("bad-badewanne-holzwaschtisch.jpg"),
  bad_skandinavisch: p("bad-skandinavisch-rundspiegel.jpg"),
  bad_gruen: p("bad-dusche-gruene-ornamentfliesen.jpg"),
  bad_doppel: p("bad-doppelwaschtisch-ornamentboden.jpg"),
  wc_nachher: p("gaeste-wc-grossformat-nachher.jpg"),
  wc_nischen: p("gaeste-wc-nischen-waschtisch.jpg"),
  terrasse_verlegung: p("terrasse-holzoptik-verlegung.jpg"),
  terrassenbau_handwerker: p("terrassenbau-handwerker-garten.jpg"),
  terrassenbau_pflaster: p("terrassenbau-pflasterarbeiten.jpg"),
  terrassenbau_drainage: p("terrassenbau-drainagemoertel.jpg"),
};

// Logo des Netzwerks „Die Meister“ (fest im Projekt)
export const DIE_MEISTER_LOGO = p("die-meister-logo.png");
export const LOGO_FALLBACK = p("logo.png");
export const SITE_URL = "https://www.fliesen-stoecker.de";

export const NAV = [
  { label: "Startseite", to: "/" },
  { label: "Leistungen", to: "/leistungen", dropdown: true },
  { label: "Ausstellung", to: "/ausstellung" },
  { label: "Über uns", to: "/ueber-uns" },
  { label: "Kontakt", to: "/kontakt" },
];

export const SERVICES = [
  { slug: "baeder", bereich: "bad", title: "Bäder", teaser: "Badgestaltung, 3D-Planung, Sanierung und barrierefreie Umbauten", image: IMG.baeder, alt: "Modernes Bad mit bodengleicher Walk-in-Dusche und großformatigen Fliesen" },
  { slug: "wohnraum", bereich: "wohnraum", title: "Wohnraum", teaser: "Böden für Wohnen, Küche und Flur – inklusive Estrich und Fußbodenheizung", image: IMG.wohnraum, alt: "Heller Wohnraum mit Bodenfliesen in Holzoptik" },
  { slug: "treppen", bereich: "treppen", title: "Treppen", teaser: "Klassische Fliesen, Großformate und Naturstein in Blockstufenoptik", image: IMG.treppen, alt: "Innentreppe mit grau gefliesten Stufen und Holzhandlauf" },
  { slug: "bodenaufbereitung", bereich: "bodenaufbereitung", title: "Bodenaufbereitung", teaser: "Reinigung, Versiegelung und Auffrischung bestehender Beläge", image: IMG.boden, alt: "Gereinigter Plattenbelag mit sichtbarem Unterschied zum verschmutzten Bereich" },
  { slug: "balkone", bereich: "balkon", title: "Balkone", teaser: "Frostsichere Beläge, Sanierung und saubere Anschlüsse", image: IMG.balkone, alt: "Neu belegte Fläche in Holzoptik mit Edelstahlgeländer" },
  { slug: "terrassen", bereich: "terrasse", title: "Terrassen", teaser: "Naturstein und Großformat für dauerhafte Außenflächen", image: IMG.terrassen, alt: "Fertige Terrasse mit Glasdach und Belag in Holzoptik" },
  { slug: "eingangsbereiche", bereich: "eingangsbereich", title: "Eingangsbereiche", teaser: "Robuste Oberflächen mit repräsentativer Wirkung", image: IMG.eingang, alt: "Neu gefliester Hauseingang mit dunklen Stufen" },
].map((s) => ({ ...s, href: `/leistungen/${s.slug}` }));

export const PROJECTS = [
  { title: "Bad mit Walk-in-Dusche", category: "Bad", src: IMG.baeder, alt: "Modernes Bad mit Walk-in-Dusche, Glaswand und schwarzem Handtuchheizkörper" },
  { title: "Wohnraum in Holzoptik", category: "Wohnraum", src: IMG.wohnraum, alt: "Heller Wohnraum mit durchgehendem Fliesenboden in Holzoptik" },
  { title: "Innentreppe", category: "Treppen", src: IMG.treppen, alt: "Innentreppe mit grau gefliesten Stufen und Holzhandlauf" },
  { title: "Bad mit Ornamentboden", category: "Bad", src: IMG.projektBad, alt: "Bad mit Walk-in-Dusche und Zementfliesen-Optik im Boden" },
  { title: "Wohnraum mit Großformat", category: "Wohnraum", src: IMG.holzoptik, alt: "Wohnraum mit großformatigen Bodenfliesen und Terrassenzugang" },
  { title: "Terrasse mit Großformatplatten", category: "Außen", src: IMG.projektTerrasse, alt: "Terrasse mit großformatigen hellen Platten und Treppe am Backsteinhaus" },
  { title: "Terrasse mit Glasdach", category: "Außen", src: IMG.terrassen, alt: "Fertige Terrasse mit Glasdach und Belag in Holzoptik" },
  { title: "Hauseingang", category: "Treppen", src: IMG.eingang, alt: "Neu gefliester Hauseingang mit dunklen Stufen" },
];

// Vorher-/Nachher-Vergleiche (feste Bilder, kein Backend). `bereiche` verweist auf die Leistungs-Slugs.
export const BEFORE_AFTER = [
  { id: "wohnraum", title: "Wohnraum: neuer Boden", text: "Vom Rohbau-Untergrund zum durchgehenden Fliesenboden.", ratio: "4/3", bereiche: ["wohnraum"], before: p("vn-wohnraum-vorher.jpg"), after: p("vn-wohnraum-nachher.jpg"), beforeAlt: "Wohnraum vor der Sanierung mit freiliegendem Untergrund", afterAlt: "Derselbe Wohnraum mit neuem grauen Fliesenboden" },
  { id: "treppe", title: "Innentreppe", text: "Aus der Baustelle wird eine saubere, trittsichere Fliesentreppe.", ratio: "3/4", bereiche: ["treppen"], before: p("vn-treppe-innen-vorher.jpg"), after: p("vn-treppe-innen-nachher.jpg"), beforeAlt: "Treppe vor der Sanierung mit Abbruch und Verlegevorbereitung", afterAlt: "Fertig gefliesten Innentreppe mit Holzhandlauf" },
  { id: "eingang", title: "Hauseingang", text: "Verwitterte Stufen werden zu einem hochwertigen Eingang.", ratio: "3/4", bereiche: ["eingangsbereiche", "treppen"], before: p("vn-eingangstreppe-vorher.jpg"), after: p("vn-eingangstreppe-nachher.jpg"), beforeAlt: "Alte, bemooste Eingangsstufen vor der Sanierung", afterAlt: "Neu gefliester Hauseingang mit dunklen Stufen" },
  { id: "bad-marmor", title: "Bad mit Marmoroptik", text: "Aus dem Bad mit Duschvorhang wird eine Walk-in-Dusche.", ratio: "4/3", bereiche: ["baeder"], before: p("vn-bad-marmor-vorher.jpg"), after: p("vn-bad-marmor-nachher.jpg"), beforeAlt: "Altes Bad vor der Sanierung", afterAlt: "Saniertes Bad mit bodengleicher Dusche und Fliesen in Marmoroptik" },
  { id: "bad-dach", title: "Bad unter der Dachschräge", text: "Mehr Platz und eine bodengleiche Dusche statt Badewannenkombination.", ratio: "3/4", bereiche: ["baeder"], before: p("vn-bad-dachschraege-vorher.jpg"), after: p("vn-bad-dachschraege-nachher.jpg"), beforeAlt: "Altes Bad mit Duschkabine unter der Dachschräge", afterAlt: "Neues Bad mit dunklen Fliesen und bodengleicher Dusche" },
  { id: "bad-fenster", title: "Bad mit Fenster", text: "Komplette Erneuerung von Wand- und Bodenflächen.", ratio: "4/3", bereiche: ["baeder"], before: p("vn-bad-fenster-vorher.jpg"), after: p("vn-bad-fenster-nachher.jpg"), beforeAlt: "Altes Bad mit weißen Wandfliesen", afterAlt: "Neues Bad mit dunklen Wandfliesen und beleuchtetem Spiegel" },
  { id: "gaeste-wc", title: "Gäste-WC", text: "Neue Oberflächen für ein stark genutztes Gäste-WC.", ratio: "3/4", bereiche: ["baeder"], before: p("vn-gaeste-wc-vorher.jpg"), after: p("vn-gaeste-wc-nachher.jpg"), beforeAlt: "Gäste-WC mit rotem Boden vor der Sanierung", afterAlt: "Gäste-WC mit dunklen Großformatfliesen nach der Sanierung" },
  { id: "bodenreinigung", title: "Bodenaufbereitung", text: "Gründliche Reinigung bringt den Belag zurück.", ratio: "4/3", bereiche: ["bodenaufbereitung", "terrassen"], before: p("vn-bodenreinigung-vorher.jpg"), after: p("vn-bodenreinigung-nachher.jpg"), beforeAlt: "Verschmutzter Plattenbelag vor der Reinigung", afterAlt: "Gereinigter Plattenbelag" },
  { id: "terrasse", title: "Terrasse", text: "Neuer Belag für den Sitzplatz am Haus.", ratio: "4/3", bereiche: ["terrassen"], before: p("vn-terrasse-vorher.jpg"), after: p("terrasse-glasdach-fertig.jpg"), beforeAlt: "Terrasse vor der Neugestaltung", afterAlt: "Fertige Terrasse mit Glasdach und Belag in Holzoptik" },
  { id: "balkon", title: "Balkon im Dünnbett", text: "Alter Belag raus, neuer Fliesenbelag drauf – mit sauberer Abdichtung darunter.", ratio: "4/3", bereiche: ["balkone"], before: p("vn-balkon-vorher.jpg"), after: p("vn-balkon-nachher.jpg"), beforeAlt: "Balkon mit abgetragenem Altbelag vor der Sanierung", afterAlt: "Sanierter Balkon mit neuen hellen Fliesen" },
  { id: "oberflaeche", title: "Oberflächenreparatur an Marmorstufen", text: "Beschädigte Stellen werden ausgebessert, die Oberfläche wieder gleichmäßig.", ratio: "3/4", bereiche: ["bodenaufbereitung", "treppen"], before: p("vn-oberflaeche-vorher.jpg"), after: p("vn-oberflaeche-nachher.jpg"), beforeAlt: "Marmortreppe mit markierten Schadstellen vor der Reparatur", afterAlt: "Reparierte Marmorstufen mit gleichmäßiger Oberfläche" },
  { id: "eingang-1", title: "Eingangstreppe mit Granit", text: "Verwitterte Natursteinstufen werden zu einem gepflegten Eingang.", ratio: "3/4", bereiche: ["eingangsbereiche"], before: p("vn-eingang-treppe1-vorher.jpg"), after: p("vn-eingang-treppe1-nachher.jpg"), beforeAlt: "Alte Eingangsstufen vor der Sanierung", afterAlt: "Neu belegte Eingangstreppe mit Granit" },
  { id: "eingang-2", title: "Hauseingang mit Granitstufen", text: "Aus groben Stufen wird ein repräsentativer Aufgang.", ratio: "3/4", bereiche: ["eingangsbereiche"], before: p("vn-eingang-treppe2-vorher.jpg"), after: p("vn-eingang-treppe2-nachher.jpg"), beforeAlt: "Rohe Natursteinstufen vor dem Hauseingang", afterAlt: "Neu belegte Treppe mit Granitstufen" },
  { id: "eingang-3", title: "Außentreppe mit Sauberlaufzone", text: "Bemooste Stufen werden durch einen sauberen Belag mit eingefasstem Rost ersetzt.", ratio: "3/4", bereiche: ["eingangsbereiche"], before: p("vn-eingang-treppe3-vorher.jpg"), after: p("vn-eingang-treppe3-nachher.jpg"), beforeAlt: "Bemooste Außentreppe vor der Sanierung", afterAlt: "Neu belegte Außentreppe mit eingefasstem Rost" },
];

// Google-Bewertungen: fest im Code (kein Datenbankzugriff). Gekürzte Texte enden mit „…“ wie bei Google.
export const REVIEWS = [
  { author_name: "Barbara Just", rating: 5, text: "Herausragende Handwerksarbeit und absolute Empfehlung! Vom ersten Beratungsgespräch bis zur Fertigstellung zeigte sich höchste …", source: "Google" },
  { author_name: "Ronczka & Pfanty GmbH", rating: 5, text: "Wir arbeiten seit vielen Jahren mit Fliesen Stöcker aus Recklinghausen zusammen und sind durchweg begeistert. Die Zusammenarbeit ist zuverlässig, unkompliziert …", source: "Google" },
  { author_name: "Daniel Kahlig", rating: 5, text: "Wir haben im Sommer 2023 bis Januar 2024 eine Umfangreiche Sanierung mit der Unterstützung von Stöcker durchgeführt. Die Beratung bei der Auswahl der Fliesen …", source: "Google" },
  { author_name: "Holger Rösmann", rating: 5, text: "Wir haben im September 2024 unsere Terrasse von der Firma Stöcker komplett erneuern lassen. Mit dem Ergebnis sind wir äußerst zufrieden! …", source: "Google" },
  { author_name: "Kornelis Weinkopf", rating: 5, text: "Im Vorfeld wurden wir umfassend über die Auswahl der Fliesen sowie die professionelle Gestaltung der Terrasse beraten. Wir sind äußerst zufrieden mit der …", source: "Google" },
  { author_name: "Sportler rennrad", rating: 5, text: "Vollste Zufriedenheit / Fam. Koehler Angefangen mit einer sachkundigen und netten Beratung, raschen Terminvergabe, …", source: "Google" },
  { author_name: "Uwe Malik", rating: 5, text: "Wir haben unser Bad komplett renovieren lassen. Die Fa. Stöcker hat für die Handwerkskooperation „dieMeister“ die Projektleitung übernommen und auch die Fliesen …", source: "Google" },
  { author_name: "Marion Klatta", rating: 5, text: "Wir können Fliesen-Stöcker zu 100% empfehlen. Vom aussuchen der Fliesen, über die Beratung und Planung bis hin zur Fertigstellung des Badezimmers waren wir …", source: "Google" },
  { author_name: "Birgit Spichal", rating: 5, text: "Wir haben schon mehrfach Arbeiten von der Firma Stöcker bei uns durchführen lassen (Balkonsanierung, Badrenovierung u. Verlegung von neuen Bodenfliesen) und waren sowohl mit der Beratung als mit der Ausführung sehr zufrieden.", source: "Google" },
  { author_name: "Monika Walle", rating: 5, text: "Wir haben ein neues Bad bekommen, sowie eine Etage Steinfliesen in Holzoptik. Alle Arbeiten sind sehr gut ausgeführt worden. TOLLE BERATUNG und saubere Arbeit. Vielen Dank", source: "Google" },
];

// Team-Fotos (fest im Projekt)
export const TEAM = [
  { name: "Mitarbeiter der Familie Stöcker", role: "", photo_url: IMG.team_familie },
];

export const TIMELINE = [
  { year: "1974", title: "Gründung", text: "Fliesenlegermeister Bernhard Stöcker macht sich mit einem Fliesenverlegebetrieb selbstständig." },
  { year: "1987", title: "Erste Ausstellung", text: "Die Nachfrage nach Terra-Cotta wächst – gleichzeitig eröffnet die erste eigene Fliesenausstellung." },
  { year: "2002", title: "Zweite Generation", text: "Markus und Patrick Stöcker, seit 2001 Fliesenlegermeister, übernehmen den Betrieb vom Vater." },
  { year: "2003 / 2005", title: "Netzwerk und Barrierefreiheit", text: "Mitbegründer der Handwerkerkooperation „Die Meister“. 2005 Zertifizierung bei der Deutschen Gesellschaft für Gerontotechnik (GTT) für barrierefreie Gestaltung." },
  { year: "2007", title: "Meisterhaus", text: "Die neue Ausstellung eröffnet als Teil des Informationszentrums der Handwerkerkooperation „Die Meister“." },
  { year: "2015 / 2017", title: "Erweiterung & Gutachter", text: "Die Ausstellung wächst um ein Gebäude mit 300 m². Markus Stöcker wird öffentlich bestellter und vereidigter Sachverständiger." },
  { year: "2021 / 2023", title: "Dritte Generation", text: "Philip, Noah und Robin Stöcker, die Söhne von Markus und Patrick, steigen in den Betrieb ein." },
];

export const HOME_FAQ = [
  { q: "Kann ich bei Ihnen auch nur Fliesen kaufen, ohne sie verlegen zu lassen?", a: "Ja. Wir sind als Groß- und Einzelhandel tätig, und es ist selbstverständlich nicht erforderlich, die gelieferten Materialien auch durch uns verlegen zu lassen. Auch andere Fliesenverlegebetriebe können ihr Material über uns beziehen." },
  { q: "Wo finde ich Ihre Fliesenausstellung und wann haben Sie geöffnet?", a: "Die Ausstellung befindet sich im Meisterhaus an der Friedrich-Ebert-Str. 100 in Recklinghausen. Geöffnet ist Montag bis Freitag von 10 bis 12 und von 13 bis 17 Uhr sowie samstags von 10 bis 13 Uhr. Jeden 1. Sonntag im Monat ist von 14 bis 17 Uhr Schautag – an diesen Sonntagen gibt es keine Beratung und keinen Verkauf." },
  { q: "Wer verlegt die Fliesen?", a: "Unsere eigenen Fliesenleger. Das gesamte Fliesenlegerteam besteht aus Mitgliedern der Familie Stöcker. Die Geschäftsführer Markus und Patrick Stöcker sind Fliesenlegermeister und selbst auf den Baustellen tätig." },
  { q: "Können Sie mein neues Bad vorab planen?", a: "Ja. Damit Sie sich Ihr Bauvorhaben besser vorstellen können, erstellen wir auf Wunsch eine 3D-Badplanung. Auch für Terrasse und Balkon entwickeln wir gemeinsam mit Ihnen Konzepte." },
  { q: "Beliefern Sie auch Baustellen außerhalb von Recklinghausen?", a: "Ja. Wir beliefern Privat- und Großobjekte bundesweit, bei Bedarf mit Kranwagen oder LKW. Die Verlegung übernehmen wir in Recklinghausen, Herne, Gelsenkirchen und der Umgebung." },
];

// Öffnungszeiten in der Darstellung der Live-Website (Kontaktbereich, Footer)
export const OPENING_HOURS = {
  rows: [["Montag bis Freitag", "10:00–12:00 und 13:00–17:00 Uhr"], ["Samstag", "10:00–13:00 Uhr"]],
  note: "Jeden 1. Sonntag im Monat von 14:00 bis 17:00 Uhr Schautag (keine Beratung, kein Verkauf)",
};
export const GOOGLE_PROFILE_URL = "https://www.google.com/maps/place/Fliesen-St%C3%B6cker+Fliesenhandels-+u.+Verlegungsgesellschaft+mbH/@51.6712711,7.0144944,11z/data=!3m1!4b1!4m6!3m5!1s0x47b8e376444ca59d:0x2e17c24e9f4c5b18!8m2!3d51.6711735!4d7.179298!16s%2Fg%2F1tf27r_y";

export const DEFAULT_SETTINGS = {
  company_name: "Fliesen Stöcker",
  phone: "02361 16636",
  fax: "02361 16655",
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
  logo_die_meister: DIE_MEISTER_LOGO,
  google_rating: 4.8,
  google_review_count: 22,
  google_reviews_url: "https://www.google.com/maps/place/Fliesen-St%C3%B6cker+Fliesenhandels-+u.+Verlegungsgesellschaft+mbH/@51.6712711,7.0144944,11z/data=!3m1!4b1!4m6!3m5!1s0x47b8e376444ca59d:0x2e17c24e9f4c5b18!8m2!3d51.6711735!4d7.179298!16s%2Fg%2F1tf27r_y",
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
export const MAPS_ROUTE_URL = "https://www.google.com/maps/dir/?api=1&destination=Friedrich-Ebert-Str.%20100%2C%2045659%20Recklinghausen";