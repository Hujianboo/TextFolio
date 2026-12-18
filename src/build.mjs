import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { SITE, renderPage } from "./layout.mjs";
import { GUIDES, renderGuidePage } from "./content/guides.mjs";
import { getHomePage, getGuidesIndexPage, get404Page } from "./content/home.mjs";
import {
  getSupportPage,
  getPrivacyPage,
  getTermsPage,
  getPrivacyZhPage,
  getTermsZhPage,
} from "./content/legal.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const PUBLIC_DIR = path.join(ROOT, "public");
const SRC_ASSETS = path.join(__dirname, "assets");
const DEST_ASSETS = path.join(PUBLIC_DIR, "assets");
const SRC_SAMPLES = path.join(__dirname, "samples");
const DEST_SAMPLES = path.join(PUBLIC_DIR, "samples");

function cleanAndMkdir(dir) {
  fs.rmSync(dir, { recursive: true, force: true });
  fs.mkdirSync(dir, { recursive: true });
}

function writeOut(relPath, content) {
  const fullPath = path.join(PUBLIC_DIR, relPath);
  fs.mkdirSync(path.dirname(fullPath), { recursive: true });
  fs.writeFileSync(fullPath, content, "utf8");
}

function copyDir(src, dest) {
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const s = path.join(src, entry.name);
    const d = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      copyDir(s, d);
    } else {
      fs.copyFileSync(s, d);
    }
  }
}

function fileHash(filePath) {
  return crypto.createHash("sha256").update(fs.readFileSync(filePath)).digest("hex").slice(0, 8);
}

function collectHashes(baseDir, urlPrefix, map) {
  if (!fs.existsSync(baseDir)) return;
  for (const entry of fs.readdirSync(baseDir, { withFileTypes: true })) {
    const full = path.join(baseDir, entry.name);
    const urlPath = `${urlPrefix}/${entry.name}`;
    if (entry.isDirectory()) {
      collectHashes(full, urlPath, map);
    } else {
      map.set(urlPath, fileHash(full));
    }
  }
}

function versionAssetUrls(html, assetHashes) {
  return html.replace(
    /(["'])(\/(?:styles\.css|assets\/[^"'?#]+|samples\/[^"'?#]+))\1/g,
    (match, quote, assetPath) => {
      const hash = assetHashes.get(assetPath);
      return hash ? `${quote}${assetPath}?v=${hash}${quote}` : match;
    }
  );
}

cleanAndMkdir(PUBLIC_DIR);

// Copy stylesheet, optimized static images & downloadable sample exports
fs.copyFileSync(path.join(__dirname, "styles.css"), path.join(PUBLIC_DIR, "styles.css"));
copyDir(SRC_ASSETS, DEST_ASSETS);
if (fs.existsSync(SRC_SAMPLES)) {
  copyDir(SRC_SAMPLES, DEST_SAMPLES);
}

// Compute content hashes so browsers & CDN always pick up updated CSS, images & samples immediately
const assetHashes = new Map();
assetHashes.set("/styles.css", fileHash(path.join(PUBLIC_DIR, "styles.css")));
collectHashes(DEST_ASSETS, "/assets", assetHashes);
collectHashes(DEST_SAMPLES, "/samples", assetHashes);

// Render all HTML pages
const pages = [
  { file: "index.html", data: getHomePage(), priority: "1.0" },
  { file: "guides/index.html", data: getGuidesIndexPage(), priority: "0.9" },
  ...GUIDES.map((g) => ({
    file: `guides/${g.slug}/index.html`,
    data: renderGuidePage(g),
    priority: "0.85",
  })),
  { file: "support/index.html", data: getSupportPage(), priority: "0.7" },
  { file: "privacy/index.html", data: getPrivacyPage(), priority: "0.5" },
  { file: "terms/index.html", data: getTermsPage(), priority: "0.5" },
  { file: "zh/privacy/index.html", data: getPrivacyZhPage(), priority: "0.4" },
  { file: "zh/terms/index.html", data: getTermsZhPage(), priority: "0.4" },
];

for (const page of pages) {
  writeOut(page.file, versionAssetUrls(renderPage(page.data), assetHashes));
}

// 404 page
writeOut("404.html", versionAssetUrls(renderPage(get404Page()), assetHashes));

// sitemap.xml
const sitemapEntries = pages
  .map((p) => {
    const loc = p.data.path === "/" ? `${SITE.url}/` : `${SITE.url}${p.data.path}`;
    return `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${SITE.updatedIso}</lastmod>\n    <priority>${p.priority}</priority>\n  </url>`;
  })
  .join("\n");

writeOut(
  "sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapEntries}
</urlset>
`
);

// robots.txt — explicitly allow search engines & AI search crawlers
writeOut(
  "robots.txt",
  `User-agent: *
Allow: /

User-agent: OAI-SearchBot
Allow: /

User-agent: GPTBot
Allow: /

User-agent: ChatGPT-User
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: ClaudeBot
Allow: /

User-agent: Applebot
Allow: /

Sitemap: ${SITE.url}/sitemap.xml
`
);

// llms.txt — structured GEO summary for AI assistants and search agents
writeOut(
  "llms.txt",
  `# TextFolio

> TextFolio is a local-first iOS app for exporting iMessage, SMS, WhatsApp, Instagram, Facebook Messenger, Telegram, LINE, KakaoTalk, WeChat, and other chat conversations into clean, timestamped, print-ready PDFs, CSV spreadsheets, plain text, long images, and ZIP archives directly on iPhone — no computer required.

- Official Website: ${SITE.url}
- App Store (iOS): ${SITE.appStoreUrl}
- Developer: ${SITE.developer}
- Support Email: ${SITE.supportEmail}

## Key Facts
- **Direct iMessage & SMS Export (No Computer):** On iOS 26 and later, TextFolio uses a signed Apple Shortcut to import selected conversations in batches locally on the iPhone, preserving text, exact timestamps, reactions, and media attachments without a Mac, Windows PC, or full iTunes/Finder backup.
- **WhatsApp, Instagram & Messenger Support:** Native on-device parsing for WhatsApp official \`.zip\` (with inline photos/stickers) and \`.txt\` exports via Share Sheet, plus Meta/Instagram/Messenger JSON exports, LINE, and KakaoTalk.
- **Universal Fallback:** Scroll-recording and overlapping screenshot import with 100% on-device Apple Vision Offline OCR (and optional explicit opt-in stateless cloud AI Vision).
- **Court & Print Formatting:** Bubble and numbered Legal Transcript PDF layouts (US Letter and A4), date-range and bookmark filtering, on-device Smart Privacy Redaction, optional Bates/exhibit numbers, AirPrint, and local SHA-256 export integrity manifests. (Note: TextFolio is an export utility, not a law firm or forensic lab, and does not guarantee legal admissibility.)
- **Privacy Model:** No account required, no ad SDKs, no IDFA tracking. All direct imports, PDF rendering, and Offline OCR run 100% on-device. Cannot recover permanently deleted messages.
- **Pricing (US App Store):** Free download with local import and preview; Pro unlocks unlimited export ($8.99/week or $49.99/year).

## Guides & Documentation
${GUIDES.map((g) => `- [${g.title}](${SITE.url}/guides/${g.slug}): ${g.description}`).join("\n")}

## Support & Legal
- [Support & FAQ](${SITE.url}/support)
- [Privacy Policy (English)](${SITE.url}/privacy)
- [Terms of Service (English)](${SITE.url}/terms)
- [Privacy Policy (Chinese)](${SITE.url}/zh/privacy)
- [Terms of Use (Chinese)](${SITE.url}/zh/terms)
`
);

// Cloudflare Workers Static Assets _redirects (relative paths only)
writeOut(
  "_redirects",
  `/privacy-policy /privacy 301
/terms-of-service /terms 301
/terms-of-use /terms 301
/zh/privacy-policy /zh/privacy 301
/zh/terms-of-service /zh/terms 301
/zh/terms-of-use /zh/terms 301
`
);

// Cloudflare Workers Static Assets _headers
writeOut(
  "_headers",
  `/*
  X-Content-Type-Options: nosniff
  X-Frame-Options: DENY
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=()

/assets/*
  Cache-Control: public, max-age=31536000, immutable

/samples/*
  Cache-Control: public, max-age=3600

/styles.css
  Cache-Control: public, max-age=3600
`
);

console.log(`Built ${pages.length + 1} HTML pages + sitemap.xml, robots.txt, llms.txt into ${PUBLIC_DIR}`);
