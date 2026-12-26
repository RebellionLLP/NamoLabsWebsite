// SEO audit: node scripts/seo-audit.mjs [origin]
// Crawls the site from the homepage and the sitemap using the raw server HTML
// (what a crawler sees before JavaScript) and exits 1 on any problem.
const origin = (process.argv[2] || "http://localhost:3000").replace(/\/$/, "");
const SITE = "https://rebellionllp.com";
const problems = [];
const bad = (path, msg) => problems.push(`${path}: ${msg}`);
const get = (path, init) =>
  fetch(origin + path, { redirect: "manual", signal: AbortSignal.timeout(15000), ...init });
const all = (html, re) => [...html.matchAll(re)].map((m) => m[1]);
const decode = (s) =>
  s.replace(/&amp;/g, "&").replace(/&#x27;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">");
const text = (s) => decode(s.replace(/<[^>]+>/g, "")).replace(/\s+/g, " ").trim();
const local = (url) => url.replace(SITE, "") || "/";

const sitemap = await (await get("/sitemap.xml")).text();
const listed = all(sitemap, /<loc>([^<]+)<\/loc>/g).map(local);
if (!listed.length) bad("/sitemap.xml", "no URLs");
const robots = await (await get("/robots.txt")).text();
if (!robots.includes(`${SITE}/sitemap.xml`)) bad("/robots.txt", "sitemap not listed");
if (/^Disallow:\s*\/\s*$/im.test(robots)) bad("/robots.txt", "blocks the whole site");

const pages = new Map();
const queue = ["/", ...listed];
while (queue.length) {
  const path = queue.shift();
  if (pages.has(path)) continue;
  const res = await get(path);
  const html = await res.text();
  const meta = (n) => {
    const m =
      html.match(new RegExp(`<meta (?:name|property)="${n}" content="([^"]*)"`)) ?? [];
    return m[1] && decode(m[1]);
  };
  const links = all(html, /<a\b[^>]*?href="([^"]+)"/g).map(decode);
  const page = {
    status: res.status,
    title: text(html.match(/<title>([\s\S]*?)<\/title>/)?.[1] ?? ""),
    description: meta("description"),
    canonical: html.match(/<link rel="canonical" href="([^"]+)"/)?.[1],
    robots: [...html.matchAll(/<meta name="robots" content="([^"]*)"/g)].map((m) => m[1]),
    xrobots: res.headers.get("x-robots-tag"),
    og: Object.fromEntries(["title", "description", "url", "image", "site_name"].map((k) => [k, meta(`og:${k}`)])),
    twitter: meta("twitter:card"),
    h1: all(html, /<h1\b[^>]*>([\s\S]*?)<\/h1>/g).map(text),
    ids: new Set(all(html, /\sid="([^"]+)"/g)),
    schema: all(html, /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g),
    images: all(html, /<img\b([^>]*)>/g),
    words: text(html.replace(/<(script|style|head)[\s\S]*?<\/\1>/g, " ").replace(/</g, " <")).split(" ").length,
    links,
  };
  pages.set(path, page);
  for (const href of links) {
    const url = new URL(href, SITE + path);
    if (url.origin === SITE && !pages.has(url.pathname)) queue.push(url.pathname);
  }
}

const seen = { title: new Map(), description: new Map(), canonical: new Map() };
for (const [path, p] of pages) {
  if (p.status !== 200) {
    bad(path, `linked page returns ${p.status}`);
    continue;
  }
  for (const key of Object.keys(seen)) {
    if (!p[key]) bad(path, `missing ${key}`);
    else if (seen[key].has(p[key])) bad(path, `${key} duplicates ${seen[key].get(p[key])}`);
    else seen[key].set(p[key], path);
  }
  if (p.canonical && local(p.canonical) !== path) bad(path, `canonical is ${p.canonical}`);
  if (p.title.length > 65) bad(path, `title is ${p.title.length} characters`);
  if (p.description?.length > 165) bad(path, `description is ${p.description.length} characters`);
  if (p.h1.length !== 1) bad(path, `${p.h1.length} h1 elements`);
  if (p.robots.length !== 1 || /noindex/.test(p.robots[0])) bad(path, `robots: ${p.robots.join(" | ") || "none"}`);
  if (p.xrobots) bad(path, `X-Robots-Tag: ${p.xrobots}`);
  for (const [k, v] of Object.entries(p.og)) if (!v) bad(path, `missing og:${k}`);
  if (p.og.url !== p.canonical) bad(path, "og:url differs from canonical");
  if (!p.twitter) bad(path, "missing twitter:card");
  if (!listed.includes(path)) bad(path, "not in sitemap");
  if (p.images.some((i) => !/\balt=/.test(i))) bad(path, "image without alt");
  if (!p.schema.length) bad(path, "no JSON-LD");
  for (const raw of p.schema) {
    try {
      JSON.parse(raw);
    } catch {
      bad(path, "invalid JSON-LD");
    }
  }
  for (const href of p.links) {
    const url = new URL(href, SITE + path);
    if (url.origin !== SITE || url.hash.length < 2) continue;
    const target = pages.get(url.pathname);
    if (target && !target.ids.has(url.hash.slice(1))) bad(path, `anchor ${href} has no target`);
  }
}

// Files the metadata and structured data point to, and the icons.
const assets = new Set(["/favicon.ico", "/icon.png", "/apple-icon.png"]);
for (const p of pages.values()) {
  for (const i of p.images) for (const m of i.matchAll(/(\/(?:plates|services)\/[\w.-]+)/g)) assets.add(m[1]);
  if (p.og.image) assets.add(local(p.og.image));
  for (const raw of p.schema) for (const u of all(raw, /"(?:content)?[uU]rl":"([^"]+\.png)"/g)) assets.add(local(u));
}
for (const a of assets) {
  const res = await get(a);
  if (res.status !== 200) bad(a, `returns ${res.status}`);
}

const missing = await get("/no-such-page");
const missingHtml = await missing.text();
if (missing.status !== 404) bad("/no-such-page", `returns ${missing.status}, expected 404`);
if (/rel="canonical"/.test(missingHtml)) bad("/no-such-page", "has a canonical");
if (/content="index/.test(missingHtml)) bad("/no-such-page", "says index");

for (const [from, to] of Object.entries({
  "/apply": "/careers",
  "/career": "/careers",
  "/careers/apply": "/careers",
  "/team": "/about",
  "/research/ai": "/research",
  "/contact/research": "/contact",
})) {
  const res = await get(from);
  const loc = res.headers.get("location") ?? "";
  if (![301, 308].includes(res.status) || new URL(loc, origin).pathname !== to) bad(from, `${res.status} to ${loc}`);
}
for (const path of ["/admin", "/admin/offer-letter", "/task"]) {
  const res = await get(path);
  if (!/noindex/.test(res.headers.get("x-robots-tag") ?? "")) bad(path, "missing noindex header");
}

for (const [path, p] of pages)
  console.log(`${p.status} ${path}\n    ${p.title}\n    ${p.description}\n    H1: ${p.h1.join(" | ")}  (${p.words} words)`);
const external = [...new Set([...pages.values()].flatMap((p) => p.links))].filter(
  (h) => /^https?:/.test(h) && !h.startsWith(SITE)
);
console.log("\nExternal links:", external.join(" "));
console.log(problems.length ? `\n${problems.length} problem(s):\n${problems.join("\n")}` : "\nNo problems found.");
process.exit(problems.length ? 1 : 0);
