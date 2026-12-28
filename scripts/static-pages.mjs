// Läuft nach `vite build`: legt für jede Route eine eigene HTML-Datei in dist/ an
// (z. B. dist/kontakt/index.html) sowie dist/404.html. So funktionieren Direktaufrufe auf
// jedem einfachen Webspace ohne Weiterleitungsregeln, und jede Seite hat eigene Meta-Angaben.
import { cp, mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { createServer } from "vite";

// Aufruf mit "swf": Einzelpaket in dist-swf/ (nur eine Seite, plus ihre Bilder und Icons).
const swfOnly = process.argv[2] === "swf";
const dist = swfOnly ? "dist-swf" : "dist";
const server = await createServer({
  configFile: false,
  logLevel: "error",
  server: { middlewareMode: true, hmr: false, ws: false },
  appType: "custom",
  optimizeDeps: { noDiscovery: true },
  resolve: { alias: { "@": join(process.cwd(), "src") } },
});

try {
  const load = (file) => server.ssrLoadModule(`/src/lib/${file}.js`);
  const { PAGE_META } = await load("pageMeta");
  const { LOCAL_PAGES } = await load("localContent");
  const { SERVICE_PAGES } = await load("servicesContent");
  const { SITE_URL } = await load("siteData");

  const seo = (p) => ({ title: p.seoTitle, description: p.seoDescription });
  const pages = {
    ...PAGE_META,
    ...Object.fromEntries(Object.values(LOCAL_PAGES).map((p) => [p.path, seo(p)])),
    ...Object.fromEntries(Object.entries(SERVICE_PAGES).map(([slug, p]) => [`/leistungen/${slug}`, seo(p)])),
  };

  const template = await readFile(join(dist, "index.html"), "utf8");
  const esc = (v) => v.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

  // Ersetzt genau eine Stelle; bricht ab, wenn sie in index.html fehlt.
  const swap = (html, pattern, value) => {
    if (!pattern.test(html)) throw new Error(`static-pages: ${pattern} nicht gefunden`);
    return html.replace(pattern, (_, start, end) => start + value + end);
  };
  const render = ({ title, description }, url) => {
    let html = swap(template, /(<title>)[^<]*(<\/title>)/, esc(title));
    html = swap(html, /(<meta name="description" content=")[^"]*(")/, esc(description));
    html = swap(html, /(<meta property="og:title" content=")[^"]*(")/, esc(title));
    html = swap(html, /(<meta property="og:description" content=")[^"]*(")/, esc(description));
    html = swap(html, /(<meta property="og:url" content=")[^"]*(")/, url);
    return swap(html, /(<link rel="canonical" href=")[^"]*(")/, url);
  };

  if (swfOnly) {
    const path = "/schoener-wohnen-fliesen";
    await writeFile(join(dist, "index.html"), render(pages[path], `${SITE_URL}${path}/`));
    for (const file of ["images/swf", "images/logo.png", "images/die-meister-logo.png", "favicon.ico", "icon.png", "apple-icon.png"]) {
      await cp(join("public", file), join(dist, file), { recursive: true });
    }
    console.log("static-pages: Einzelseite in dist-swf/");
  }

  for (const [path, meta] of swfOnly ? [] : Object.entries(pages)) {
    const dir = join(dist, path);
    await mkdir(dir, { recursive: true });
    await writeFile(join(dir, "index.html"), render(meta, `${SITE_URL}${path.replace(/\/?$/, "/")}`));
  }

  const notFound = render({ title: "Seite nicht gefunden | Fliesen Stöcker", description: "Die angeforderte Seite wurde nicht gefunden." }, `${SITE_URL}/`)
    .replace(/\s*<link rel="canonical"[^>]*>/, "")
    .replace("</title>", '</title>\n    <meta name="robots" content="noindex" />');
  if (!swfOnly) {
    await writeFile(join(dist, "404.html"), notFound);
    console.log(`static-pages: ${Object.keys(pages).length} Seiten + 404.html`);
  }
} finally {
  await server.close();
}
