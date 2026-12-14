// Originalbilder aus dem SCHÖNER WOHNEN-Fliesen-Umsetzungspaket (unverändert gespeichert,
// Auslieferung erfolgt automatisch verkleinert als WebP über die Image-Komponente).
const BASE = "https://media.base44.com/images/public/6abe960de9acc80536232438/";

export const SWF_LOGO = { src: `${BASE}6b892e8ace9bb1d748fc710f71afe46c_SCHOENER_WOHNEN-Fliesen_Logo.png`, width: 2480, height: 1381 };

export const SWF_HERO = { src: `${BASE}7575a995eb0e6952574596344cf0710d_00_Hero_Dune-Amber.jpg`, width: 2829, height: 2000 };

const c = (name, file, width, height) => ({
  name,
  src: BASE + file,
  width,
  height,
  alt: `Raumbeispiel mit der Kollektion ${name} von SCHÖNER WOHNEN-Fliesen`,
});

export const SWF_COLLECTIONS = [
  c("Color Studio", "5cbb601b601d5c0e81262ed76f16cf88_Color-Studio.jpg", 2829, 2000),
  c("Dune", "ecebfbee54d17d1b3e3238e56c160801_Dune.jpg", 2829, 2000),
  c("Estro", "ec9b7d91228895e7f73148752b9fc9a1_Estro.jpg", 2829, 2000),
  c("Eternal Stone", "7ece3ed64c7725db598d808aaf76d644_Eternal-Stone.jpg", 2829, 2000),
  c("In Wood", "bc6fc07cb0a07014be48b61e69cafc1b_In-Wood.jpg", 2800, 2000),
  c("Loft", "e08b9a96e335b24061213e723a0bc1d8_Loft.jpg", 2800, 2000),
  c("Native Stone", "f042991df3b0615b2692e6d668e4dc4f_Native-Stone.jpg", 2828, 2000),
  c("Pure Wood", "de498627c668dcf0634e4313a23e5ebe_Pure-Wood.jpg", 2829, 2000),
  c("Radical", "9533dffdc40aae1afa01cb43c2e0837a_Radical.jpg", 2000, 2000),
  c("Royal Stone", "94d7977ef391cfce1b49a4834e6ed595_Royal-Stone.jpg", 2801, 2000),
  c("Silk Stone", "b16ab16826a115203c302070fd06d053_Silk-Stone.jpg", 2829, 2000),
  c("Soft Concrete", "59bb084748ea72ace32b5866f26a20f4_Soft-Concrete.jpg", 2797, 2000),
  c("Solid Stone", "6e44e303d6df674dd136cd8d3086cb34_Solid-Stone.jpg", 2829, 2000),
  c("Stardust", "2dee880ded9924ac583b2650c9f007ff_Stardust.jpg", 2000, 2451),
  c("Urban", "ecb6eb3a100fe36b5b8c462de0a356cb_Urban.jpg", 2829, 2000),
];

// Ziele = vorhandene Galerien auf den Leistungsseiten der Händler-Website.
export const SWF_ROOMS = [
  { name: "Wohnraum", src: `${BASE}77d2f7b1f51a9a927b1bc6f4f0411ffe_Wohnraum.jpg`, width: 2000, height: 2800, to: "/leistungen/wohnraum#galerie", gallery: "Wohnraum", wide: false },
  { name: "Bad", src: `${BASE}9c7e59a3ce588eda709fe451d64461e9_Bad.jpg`, width: 2000, height: 2829, to: "/leistungen/baeder#galerie", gallery: "Bäder", wide: false },
  { name: "Küche", src: `${BASE}476a9dc160d53485dfb585bbdd587699_Kueche.jpg`, width: 2800, height: 2000, to: "/leistungen/wohnraum#galerie", gallery: "Wohnraum", wide: true },
  { name: "Terrasse", src: `${BASE}b49d6cb8185860ed62eb70c64fe25278_Terrasse.jpg`, width: 2829, height: 2000, to: "/leistungen/terrassen#galerie", gallery: "Terrassen", wide: true },
];

export const SWF_CRUMBS = [
  { label: "Startseite", to: "/" },
  { label: "SCHÖNER WOHNEN-Fliesen", to: "/schoener-wohnen-fliesen" },
];

export const SWF_LICENSE = "® Lizenz der Marke SCHÖNER WOHNEN durch Gruner + Jahr Deutschland GmbH – Alle Rechte vorbehalten –";