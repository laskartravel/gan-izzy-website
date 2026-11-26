// One-time helper: reads the ganizzy.info content export and writes src/data/galleries.json
// (every photo URL of every old photo gallery, newest first). Run: node scripts/extract-galleries.mjs <export.md>
import { readFileSync, writeFileSync } from "node:fs";

const text = readFileSync(process.argv[2], "utf8");
const pages = text.split("=== PAGE ===").slice(1);
const galleries = [];
for (const page of pages) {
  const url = page.match(/^URL: (\S+)/m)?.[1] ?? "";
  if (!url.includes("photogallery_cdo")) continue;
  const title = page.match(/^Page title: (.+)$/m)[1].trim();
  const photos = [...page.matchAll(/^- (https:\/\/w2\.chabad\.org\/media\/images\/\S+)/gm)].map((m) => m[1]);
  const year = title.match(/20\d\d/)?.[0] ?? null;
  const slug = title.toLowerCase().replace(/^cgi /, "").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
  galleries.push({ slug, title, year, oldUrl: url, photos });
}
writeFileSync("src/data/galleries.json", JSON.stringify(galleries, null, 1) + "\n");
console.log(galleries.map((g) => `${g.slug}: ${g.photos.length}`).join("\n"));
