// Post-build: render every indexable route to static HTML and generate sitemap.xml.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const distDir = path.join(root, "dist");
const ssrEntry = path.join(root, "dist-ssr", "entry-server.js");

const template = fs.readFileSync(path.join(distDir, "index.html"), "utf8");
if (!template.includes("<!--app-head-->") || !template.includes("<!--app-html-->")) {
  throw new Error("index.html is missing <!--app-head--> or <!--app-html--> placeholders");
}

const { render, getRoutes, SITE_URL } = await import(pathToFileURL(ssrEntry).href);

// Netlify serves /foo/bar from foo/bar.html, keeping URLs without trailing slash.
const fileFor = (route) => (route === "/" ? "index.html" : `${route.slice(1)}.html`);

const fill = (head, html) =>
  template.replace("<!--app-head-->", head).replace("<!--app-html-->", html);

const routes = getRoutes();
for (const route of routes) {
  const { html, head } = render(route);
  if (!html.trim()) throw new Error(`Empty render for ${route}`);
  const out = path.join(distDir, fileFor(route));
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, fill(head, html));
}

// 404 page: head only (noindex). Body renders client-side for whatever URL was requested.
const notFound = render("/__not-found__");
fs.writeFileSync(path.join(distDir, "404.html"), fill(notFound.head, ""));

const urls = routes
  .map((route) => `  <url><loc>${SITE_URL}${route === "/" ? "/" : route}</loc></url>`)
  .join("\n");
fs.writeFileSync(
  path.join(distDir, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
);

fs.rmSync(path.join(root, "dist-ssr"), { recursive: true, force: true });
console.log(`Prerendered ${routes.length} routes + 404.html + sitemap.xml`);
