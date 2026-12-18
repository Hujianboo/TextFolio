export const SITE = {
  name: "TextFolio",
  fullTitle: "TextFolio — Export iPhone Texts & Chats to Print-Ready PDFs",
  url: "https://textfolio.app",
  appStoreUrl: "https://apps.apple.com/us/app/id6845321718",
  appId: "6845321718",
  supportEmail: "support@wavecave-studio.uk",
  developer: "WaveCave Software Development Studio",
  updatedIso: "2026-12-18",
  updatedDisplay: "December 18, 2026",
};

export const APPLE_SVG = `<svg width="15" height="18" viewBox="0 0 16 19" fill="currentColor" aria-hidden="true"><path d="M13.34 10.05c-.02-2.05 1.68-3.04 1.75-3.09-.96-1.4-2.45-1.59-2.97-1.61-1.26-.13-2.47.74-3.11.74-.64 0-1.63-.72-2.69-.7-1.38.02-2.66.8-3.37 2.04-1.44 2.5-.37 6.2 1.03 8.23.69.99 1.5 2.11 2.57 2.07 1.04-.04 1.43-.67 2.68-.67 1.25 0 1.61.67 2.7.65 1.11-.02 1.82-1.01 2.5-2.01.79-1.15 1.11-2.27 1.13-2.33-.02-.01-2.19-.84-2.22-3.32zM11.3 3.98c.57-.69.95-1.65.85-2.61-.82.03-1.82.55-2.4 1.24-.52.6-.98 1.58-.86 2.52.91.07 1.84-.46 2.41-1.15z"/></svg>`;

export function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

export function renderPage({
  title,
  description,
  path,
  body,
  navActive = "",
  ogType = "website",
  schemas = [],
  noindex = false,
  lang = "en",
  showFooterCta = true,
  extraScripts = "",
}) {
  const canonical = path === "/" ? `${SITE.url}/` : `${SITE.url}${path}`;
  const jsonLd = schemas
    .map(
      (schema) =>
        `<script type="application/ld+json">${JSON.stringify(schema)}</script>`
    )
    .join("\n  ");

  const footerCtaHtml = showFooterCta
    ? `
      <div class="footer-cta">
        <div>
          <h2>Turn messy chats into clean PDFs.</h2>
          <p>Download TextFolio for iPhone, import your conversation locally, and inspect every page before exporting.</p>
        </div>
        <a class="btn btn-white" href="${SITE.appStoreUrl}" target="_blank" rel="noopener">
          ${APPLE_SVG}
          <span>Download on the App Store</span>
        </a>
      </div>`
    : "";

  return `<!DOCTYPE html>
<html lang="${escapeHtml(lang)}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escapeHtml(title)}</title>
  <meta name="description" content="${escapeHtml(description)}">
  ${noindex ? '<meta name="robots" content="noindex, follow">' : '<meta name="robots" content="index, follow, max-image-preview:large">'}
  <link rel="canonical" href="${escapeHtml(canonical)}">
  <meta name="apple-itunes-app" content="app-id=${SITE.appId}">
  <meta name="theme-color" content="#ffffff">

  <meta property="og:site_name" content="${SITE.name}">
  <meta property="og:type" content="${ogType}">
  <meta property="og:title" content="${escapeHtml(title)}">
  <meta property="og:description" content="${escapeHtml(description)}">
  <meta property="og:url" content="${escapeHtml(canonical)}">
  <meta property="og:image" content="${SITE.url}/assets/og-image.jpg">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${escapeHtml(title)}">
  <meta name="twitter:description" content="${escapeHtml(description)}">
  <meta name="twitter:image" content="${SITE.url}/assets/og-image.jpg">

  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">

  <link rel="icon" type="image/png" href="/assets/favicon-64.png">
  <link rel="apple-touch-icon" href="/assets/apple-touch-icon.png">
  <link rel="stylesheet" href="/styles.css">
  ${jsonLd}
</head>
<body>
  <header class="site-header">
    <div class="nav-pill">
      <a class="brand" href="/">
        <img class="brand-icon" src="/assets/apple-touch-icon.png" alt="TextFolio app icon" width="30" height="30">
        <span>TextFolio</span>
      </a>
      <nav class="nav-links" aria-label="Main navigation">
        <a href="/#features" class="hide-sm">Features</a>
        <a href="/#how-it-works" class="hide-sm">How It Works</a>
        <a href="/guides"${navActive === "guides" ? ' aria-current="page"' : ""}>Guides</a>
        <a href="/#pricing" class="hide-sm">Pricing</a>
        <a href="/support"${navActive === "support" ? ' aria-current="page"' : ""}>Support</a>
        <a class="nav-cta" href="${SITE.appStoreUrl}" target="_blank" rel="noopener">
          ${APPLE_SVG}
          <span>Download</span>
        </a>
      </nav>
    </div>
  </header>

  <main>
${body}
  </main>

  <footer class="site-footer">
    <div class="container">
      ${footerCtaHtml}
      <div class="footer-grid">
        <div class="footer-col">
          <a class="brand footer-brand" href="/">
            <img class="brand-icon" src="/assets/apple-touch-icon.png" alt="TextFolio" width="28" height="28">
            <span>TextFolio</span>
          </a>
          <p style="margin:0 0 12px;max-width:290px;line-height:1.6;">
            Local-first iOS app for turning iMessage, SMS, WhatsApp, Instagram, Messenger, and Telegram chats into print-ready PDFs, CSVs, and archives.
          </p>
          <p style="margin:0;font-size:12.5px;color:rgba(255,255,255,0.45);">
            Built by ${SITE.developer}.
          </p>
        </div>

        <div class="footer-col">
          <h4>Product</h4>
          <ul>
            <li><a href="/#features">Inside TextFolio</a></li>
            <li><a href="/#legal-export">Legal &amp; PDF Studio</a></li>
            <li><a href="/#privacy-first">Local-First Privacy</a></li>
            <li><a href="/#compare">Compare Methods</a></li>
            <li><a href="/#pricing">Pricing</a></li>
            <li><a href="${SITE.appStoreUrl}" target="_blank" rel="noopener">App Store (iOS)</a></li>
          </ul>
        </div>

        <div class="footer-col">
          <h4>Export Guides</h4>
          <ul>
            <li><a href="/guides/export-imessage-to-pdf-without-computer">Export iMessage Without a PC</a></li>
            <li><a href="/guides/print-text-messages-for-court">Print Text Messages for Court</a></li>
            <li><a href="/guides/export-whatsapp-chat-to-pdf-iphone">Export WhatsApp to PDF</a></li>
            <li><a href="/guides/imazing-touchcopy-alternative-iphone">iMazing &amp; TouchCopy Alternative</a></li>
            <li><a href="/guides/save-text-messages-before-auto-delete">Save Texts Before Auto-Delete</a></li>
          </ul>
        </div>

        <div class="footer-col">
          <h4>Support &amp; Legal</h4>
          <ul>
            <li><a href="/support">Support &amp; FAQ</a></li>
            <li><a href="/privacy">Privacy Policy</a></li>
            <li><a href="/terms">Terms of Service</a></li>
            <li><a href="/zh/privacy">隐私政策（中文）</a></li>
            <li><a href="/zh/terms">使用条款（中文）</a></li>
            <li><a href="mailto:${SITE.supportEmail}">${SITE.supportEmail}</a></li>
          </ul>
        </div>
      </div>

      <div class="footer-bottom">
        <span>&copy; 2026 ${SITE.developer}. All rights reserved.</span>
        <span>Not affiliated with Apple Inc., Meta Platforms, WhatsApp LLC, or Telegram.</span>
      </div>

      <div class="footer-watermark" aria-hidden="true">TextFolio</div>
    </div>
  </footer>
  ${extraScripts}
</body>
</html>
`;
}
