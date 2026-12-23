/** Checks the built pages in out/: titles, descriptions, H1, canonical, schema, alt text, links, Cal.com. */
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const pages = readdirSync("out", { recursive: true })
  .map(String)
  .filter((f) => f.endsWith("index.html") && !/(^|[\\/])_|404/.test(f));
const problems = [];
const seen = { title: new Map(), description: new Map(), canonical: new Map() };

for (const file of pages) {
  const html = readFileSync(join("out", file), "utf8");
  const fail = (message) => problems.push(`${file}: ${message}`);
  const found = {
    title: html.match(/<title>(.*?)<\/title>/)?.[1],
    description: html.match(/<meta name="description" content="(.*?)"/)?.[1],
    canonical: html.match(/<link rel="canonical" href="(.*?)"/)?.[1],
  };
  for (const [key, value] of Object.entries(found)) {
    if (!value) fail(`no ${key}`);
    else if (seen[key].has(value)) fail(`same ${key} as ${seen[key].get(value)}`);
    seen[key].set(value, file);
  }
  if ((found.title ?? "").replace(/&\w+;/g, "&").length > 70 && file !== "index.html") fail("title too long, search engines will cut it off");
  if ((found.description ?? "").length >= 160) fail("description too long");
  if ((html.match(/<h1[\s>]/g) ?? []).length !== 1) fail("needs exactly one H1");
  if (!html.includes('property="og:title"') || !html.includes('property="og:image"')) fail("Open Graph tags missing");
  if (/<meta name="robots" content="[^"]*noindex/.test(html)) fail("hidden from search engines");
  if (!html.includes("For a medical emergency, call")) fail("emergency line missing");
  if (/<img(?![^>]*\balt=)/.test(html)) fail("image without alt");
  if (/cal\.com\/embed|app\.cal\.com/.test(html)) fail("Cal.com script in the page");
  if (html.includes("—")) fail("em dash");
  const schemas = [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)].map((m) => JSON.parse(m[1]));
  if (JSON.stringify(schemas).match(/\[[A-Z]/)) fail("placeholder in the schema");
  const types = schemas.map((s) => s["@type"] ?? "Graph");
  if (!types.includes("Graph")) fail("clinic schema missing");
  if (file !== "index.html" && !types.includes("BreadcrumbList")) fail("breadcrumb schema missing");
  if (/services[\\/]./.test(file) && !/services[\\/]index/.test(file) && !types.includes("FAQPage")) fail("FAQ schema missing");
  for (const [, href] of html.matchAll(/<a [^>]*?href="(\/[^"#]*)/g)) {
    if (!existsSync(join("out", href, "index.html"))) fail(`broken link ${href}`);
  }
}

console.log(`Checked ${pages.length} pages`);
if (problems.length) {
  console.error(problems.join("\n"));
  process.exit(1);
}
console.log("All pages OK");
