// Renders the site's generated artwork (lib/plates.ts) to public/plates/*.webp,
// so visitors download an image instead of painting it on their phone.
// Add a plate here before using it in <Plate>, then run: node scripts/render-plates.mjs
import { mkdir } from "node:fs/promises";
import { build } from "esbuild";
import { chromium } from "playwright";
import sharp from "sharp";

const plates = [
  ["monolith", 11, 1800, 900], // home, desktop
  ["monolith", 11, 1100, 900], // home, mobile
  ["monolith", 19, 1800, 900], // about
  ["towers", 23, 1800, 900], // services
  ["contour", 31, 1800, 900], // products
  ["lab", 27, 1800, 900], // research
  ["lab", 23, 1800, 900], // careers
  ["grid", 37, 1800, 900], // contact
  ["towers", 5, 1800, 1000], // closing call to action
  ["grid", 40, 520, 520], // principles
  ["signal", 41, 520, 520],
  ["contour", 42, 520, 520],
  ["chain", 43, 520, 520],
  ["contour", 70, 1000, 700], // work cards and product pages
  ["signal", 71, 1000, 700],
  ["ledger", 72, 1000, 700],
  ["chain", 73, 1000, 700],
  ["lab", 74, 1000, 700],
];

const bundle = await build({
  entryPoints: ["lib/plates.ts"],
  bundle: true,
  write: false,
  format: "iife",
  globalName: "plates",
});
await mkdir("public/plates", { recursive: true });
const browser = await chromium.launch({ channel: "chrome" });
const page = await browser.newPage();
await page.addScriptTag({ content: bundle.outputFiles[0].text });
for (const args of plates) {
  const url = await page.evaluate((a) => globalThis.plates.paintPlate(...a), args);
  const [kind, seed, w, h] = args;
  const image = sharp(Buffer.from(url.split(",")[1], "base64")).grayscale();
  const base = `public/plates/${kind}-${seed}-${w}x${h}`;
  await image.clone().webp({ quality: 62, effort: 6 }).toFile(`${base}.webp`);
  // Half-size copy for small screens.
  await image.clone().resize({ width: w / 2 }).webp({ quality: 62, effort: 6 }).toFile(`${base}-half.webp`);
}
await browser.close();
