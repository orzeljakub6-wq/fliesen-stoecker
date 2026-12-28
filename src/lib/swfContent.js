// Bilder aus dem SCHÖNER WOHNEN-Fliesen-Umsetzungspaket, web-verkleinert in public/images/swf.
const BASE = `${import.meta.env.BASE_URL}images/swf/`;

export const SWF_LOGO = { src: `${BASE}schoener-wohnen-fliesen-logo.png`, width: 1000, height: 557 };

export const SWF_HERO = { src: `${BASE}hero-dune-amber.jpg`, width: 1800, height: 1272 };

const c = (name, file, width, height) => ({
  name,
  src: BASE + file,
  width,
  height,
  alt: `Raumbeispiel mit der Kollektion ${name} von SCHÖNER WOHNEN-Fliesen`,
});

export const SWF_COLLECTIONS = [
  c("Color Studio", "color-studio.jpg", 1800, 1272),
  c("Dune", "dune.jpg", 1800, 1272),
  c("Estro", "estro.jpg", 1800, 1272),
  c("Eternal Stone", "eternal-stone.jpg", 1800, 1272),
  c("In Wood", "in-wood.jpg", 1800, 1285),
  c("Loft", "loft.jpg", 1800, 1285),
  c("Native Stone", "native-stone.jpg", 1800, 1273),
  c("Pure Wood", "pure-wood.jpg", 1800, 1272),
  c("Radical", "radical.jpg", 1800, 1800),
  c("Royal Stone", "royal-stone.jpg", 1800, 1285),
  c("Silk Stone", "silk-stone.jpg", 1800, 1272),
  c("Soft Concrete", "soft-concrete.jpg", 1800, 1287),
  c("Solid Stone", "solid-stone.jpg", 1800, 1272),
  c("Stardust", "stardust.jpg", 1468, 1800),
  c("Urban", "urban.jpg", 1800, 1272),
];

// Ziele = vorhandene Galerien auf den Leistungsseiten der Händler-Website.
export const SWF_ROOMS = [
  { name: "Wohnraum", src: `${BASE}wohnraum.jpg`, width: 1285, height: 1800, to: "/leistungen/wohnraum#galerie", gallery: "Wohnraum", wide: false },
  { name: "Bad", src: `${BASE}bad.jpg`, width: 1272, height: 1800, to: "/leistungen/baeder#galerie", gallery: "Bäder", wide: false },
  { name: "Küche", src: `${BASE}kueche.jpg`, width: 1800, height: 1285, to: "/leistungen/wohnraum#galerie", gallery: "Wohnraum", wide: true },
  { name: "Terrasse", src: `${BASE}terrasse.jpg`, width: 1800, height: 1272, to: "/leistungen/terrassen#galerie", gallery: "Terrassen", wide: true },
];

export const SWF_CRUMBS = [
  { label: "Startseite", to: "/" },
  { label: "SCHÖNER WOHNEN-Fliesen", to: "/schoener-wohnen-fliesen" },
];

export const SWF_LICENSE = "® Lizenz der Marke SCHÖNER WOHNEN durch Gruner + Jahr Deutschland GmbH – Alle Rechte vorbehalten –";