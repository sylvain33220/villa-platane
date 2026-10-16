
import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

import {
  getSeoUrl,
  SEO_PAGES,
} from "../src/seo/seo.urls.ts";

const LANGUAGES = ["fr", "en"];
const OUTPUT_DIR = join(process.cwd(), "build", "client");

function escapeXml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function generateUrlEntry(page, language) {
  const url = getSeoUrl(page, language);

  const alternateLinks = LANGUAGES.map((lang) => {
    return `    <xhtml:link rel="alternate" hreflang="${lang}" href="${escapeXml(getSeoUrl(page, lang))}" />`;
  });

  alternateLinks.push(
    `    <xhtml:link rel="alternate" hreflang="x-default" href="${escapeXml(getSeoUrl(page, "fr"))}" />`,
  );

  return [
    "  <url>",
    `    <loc>${escapeXml(url)}</loc>`,
    ...alternateLinks,
    "  </url>",
  ].join("\n");
}

async function generateSitemap() {
  const entries = SEO_PAGES.flatMap((page) =>
    LANGUAGES.map((language) =>
      generateUrlEntry(page, language),
    ),
  );

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    ...entries,
    "</urlset>",
  ].join("\n");

  await mkdir(OUTPUT_DIR, { recursive: true });

  await writeFile(
    join(OUTPUT_DIR, "sitemap.xml"),
    xml + "\n",
    "utf8",
  );

  console.log(
    `✅ Sitemap generated successfully: ${entries.length} URLs`,
  );
}

generateSitemap().catch((error) => {
  console.error("❌ Sitemap generation failed:", error);
  process.exitCode = 1;
});
