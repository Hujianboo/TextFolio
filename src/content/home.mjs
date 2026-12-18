import { SITE, APPLE_SVG, escapeHtml } from "../layout.mjs";
import { GUIDES } from "./guides.mjs";

export function getHomePage() {
  const homeFaqs = [
    {
      q: "Can TextFolio export iMessage and SMS to PDF without a computer?",
      a: "Yes. On iPhone running iOS 26 or newer, TextFolio uses a signed Apple Shortcut to import your selected iMessage or SMS conversation directly on your phone — no Mac, Windows PC, USB cable, or full iTunes backup needed.",
    },
    {
      q: "Which chat apps does TextFolio support?",
      a: "TextFolio supports Apple Messages (iMessage & SMS via iOS 26+ Shortcut), WhatsApp (.zip with media or .txt via Share Sheet), Instagram & Facebook Messenger (official Meta JSON ZIP), LINE, KakaoTalk, plus scroll-recording and overlapping screenshot import (Offline Apple Vision OCR or optional opt-in AI Vision) for Telegram, Signal, Slack, WeChat, ChatGPT, and any other messaging app.",
    },
    {
      q: "Are my text messages uploaded to the cloud?",
      a: "No by default. Direct iMessage import, WhatsApp/Instagram parsing, Contacts matching, Smart Redaction, PDF/CSV/TXT/ZIP rendering, and Offline OCR all run 100% locally on your iPhone. No account is required. Only if you explicitly opt into cloud AI Vision for screenshot/video transcription are selected frames sent over HTTPS for stateless processing with zero server storage.",
    },
    {
      q: "Can I preview my imported chat before paying?",
      a: "Yes. You can download TextFolio, import your real conversations, browse them, search messages, and preview the chat layout for free. TextFolio Pro ($8.99/week or $49.99/year in the US) unlocks unlimited exports to PDF, CSV, TXT, Long PNG, ZIP archives, and AirPrint.",
    },
    {
      q: "Are TextFolio PDFs accepted in court?",
      a: "TextFolio formats clean US Letter and A4 PDFs with exact timestamps, sender names, inline photos, optional Legal Transcript numbering, Bates stamps, privacy redaction, and local SHA-256 export checksums. Because evidentiary admissibility depends on your jurisdiction and proper authentication, TextFolio cannot guarantee court admission — always keep your original phone untouched and check with your attorney.",
    },
    {
      q: "Can TextFolio recover deleted text messages?",
      a: "No. TextFolio exports conversations that are currently on your device or in your official chat export archives. It does not recover permanently deleted messages.",
    },
  ];

  const schemas = [
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: SITE.name,
      url: SITE.url,
      logo: `${SITE.url}/assets/icon-512.png`,
      email: SITE.supportEmail,
      sameAs: [SITE.appStoreUrl],
    },
    {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: "Text Message Export: TextFolio",
      alternateName: "TextFolio",
      applicationCategory: "UtilitiesApplication",
      operatingSystem: "iOS 17.0 or later (iOS 26+ for direct Messages Shortcut import)",
      url: SITE.url,
      downloadUrl: SITE.appStoreUrl,
      installUrl: SITE.appStoreUrl,
      image: `${SITE.url}/assets/og-image.jpg`,
      screenshot: [
        `${SITE.url}/assets/shot-hero.jpg`,
        `${SITE.url}/assets/shot-legal.jpg`,
        `${SITE.url}/assets/shot-controls.jpg`,
      ],
      softwareVersion: "1.0.2",
      description:
        "Local-first iOS app to export iMessage, SMS, WhatsApp, Instagram, Messenger, Telegram, and other chats into clean, timestamped, print-ready PDFs, CSV spreadsheets, and ZIP archives right on your iPhone.",
      publisher: {
        "@type": "Organization",
        name: SITE.developer,
      },
      offers: [
        {
          "@type": "Offer",
          name: "Free Download & Local Import Preview",
          price: "0",
          priceCurrency: "USD",
        },
        {
          "@type": "Offer",
          name: "TextFolio Pro Weekly",
          price: "8.99",
          priceCurrency: "USD",
        },
        {
          "@type": "Offer",
          name: "TextFolio Pro Annual",
          price: "49.99",
          priceCurrency: "USD",
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: homeFaqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ];

  const guidesCards = GUIDES.map(
    (g) => `
      <a class="card card-link" href="/guides/${g.slug}">
        <span class="guide-tag">${escapeHtml(g.tag)}</span>
        <h3>${escapeHtml(g.shortTitle)}</h3>
        <p>${escapeHtml(g.description)}</p>
      </a>`
  ).join("");

  const body = `
    <section class="hero">
      <div class="container hero-grid">
        <div>
          <span class="pill">iPhone App &middot; Local-First &middot; No Computer Needed</span>
          <h1>Export iPhone Texts &amp; Chats to Print-Ready PDFs.</h1>
          <p class="hero-lead">
            Turn iMessage, SMS, WhatsApp, Instagram, Messenger, Telegram, and more into clean, timestamped PDFs, CSVs, and archives directly on your iPhone. Skip messy screenshots and 100 GB computer backups.
          </p>
          <div class="btn-row">
            <a class="btn btn-primary" href="${SITE.appStoreUrl}" target="_blank" rel="noopener">
              ${APPLE_SVG}
              <span>Download on the App Store</span>
            </a>
            <a class="btn btn-secondary" href="/guides">Read Export Guides</a>
          </div>
          <ul class="trust-list">
            <li><span class="trust-dot"></span>No account required</li>
            <li><span class="trust-dot"></span>100% on-device modes</li>
            <li><span class="trust-dot"></span>Free import &amp; preview</li>
            <li><span class="trust-dot"></span>US Letter &amp; A4 PDFs</li>
          </ul>
        </div>

        <div class="hero-visual">
          <div class="phone-duo">
            <div class="phone-frame phone-main">
              <img src="/assets/ui-chat.jpg" alt="TextFolio iPhone chat preview with timestamps and export button" width="260" height="563" loading="eager">
            </div>
            <div class="phone-frame phone-secondary">
              <img src="/assets/ui-export.jpg" alt="TextFolio PDF export options including date filter, hide names, and smart redaction" width="224" height="485" loading="eager">
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="apps-strip" aria-label="Supported messaging platforms">
      <div class="container apps-strip-inner">
        <span class="apps-label">Works with major chat apps</span>
        <div class="app-chips">
          <span class="app-chip primary">iMessage &amp; SMS (iOS 26+)</span>
          <span class="app-chip primary">WhatsApp (.zip &amp; Media)</span>
          <span class="app-chip primary">Telegram</span>
          <span class="app-chip">Instagram DMs</span>
          <span class="app-chip">Messenger</span>
          <span class="app-chip">LINE</span>
          <span class="app-chip">KakaoTalk</span>
          <span class="app-chip">WeChat</span>
          <span class="app-chip">Signal &amp; More</span>
        </div>
      </div>
    </section>

    <section id="features" class="section">
      <div class="container">
        <div class="section-head">
          <p class="eyebrow">Built for real records</p>
          <h2>Clean documents, not a folder of 200 cropped screenshots.</h2>
          <p>Every detail you need for legal documentation, family keepsakes, or work compliance — processed locally on your iPhone.</p>
        </div>

        <div class="grid-3">
          <div class="card">
            <div class="card-icon green" aria-hidden="true">&#128172;</div>
            <h3>Direct iMessage &amp; WhatsApp Import</h3>
            <p>Pull iMessage/SMS threads right on iPhone (iOS 26+ via signed Apple Shortcut) or share WhatsApp <code>.zip</code> exports with inline photos and stickers. No Mac or PC required.</p>
          </div>
          <div class="card">
            <div class="card-icon red" aria-hidden="true">&#128196;</div>
            <h3>Bubble &amp; Legal Transcript PDFs</h3>
            <p>Choose familiar chat-bubble layouts or numbered Legal Transcript PDFs with exact timestamps, sender names, cover pages, Bates numbers, and US Letter or A4 pagination.</p>
          </div>
          <div class="card">
            <div class="card-icon purple" aria-hidden="true">&#128274;</div>
            <h3>Smart On-Device Redaction</h3>
            <p>Automatically mask phone numbers, email addresses, account numbers, or participant names before sharing — computed locally on your iPhone with Face ID app lock.</p>
          </div>
          <div class="card">
            <div class="card-icon" aria-hidden="true">&#128424;</div>
            <h3>Every Format You Need</h3>
            <p>Export paginated PDFs, Excel-ready CSV spreadsheets, plain TXT transcripts, full-thread Long PNG images, ZIP media archives with SHA-256 checksums, or print via AirPrint.</p>
          </div>
          <div class="card">
            <div class="card-icon amber" aria-hidden="true">&#128197;</div>
            <h3>Date Filters, Search &amp; Bookmarks</h3>
            <p>Narrow multi-year threads down to the exact dates that matter, search keywords across every imported conversation, and export only bookmarked evidence if needed.</p>
          </div>
          <div class="card">
            <div class="card-icon green" aria-hidden="true">&#128737;</div>
            <h3>Local-First Privacy Architecture</h3>
            <p>No login, no ad SDKs, no cross-app tracking. Direct imports, PDF generation, and Apple Vision Offline OCR stay 100% on your iPhone; optional AI Vision is strictly opt-in and stateless.</p>
          </div>
        </div>
      </div>
    </section>

    <section class="section section-alt">
      <div class="container">
        <div class="section-head center">
          <p class="eyebrow">Inside TextFolio</p>
          <h2>See exactly what your exported chats look like</h2>
          <p>Real screenshots from TextFolio on iPhone — from raw thread import to redacted, Bates-numbered PDFs.</p>
        </div>

        <div class="showcase-grid">
          <div class="showcase-card">
            <img src="/assets/shot-hero.jpg" alt="TextFolio turning an iPhone Messages thread into a print-ready PDF" loading="lazy">
            <div class="showcase-body">
              <h3>Chats to Print-Ready PDF</h3>
              <p>Preserve message order, timestamps, sender alignment, and embedded photos in clean paginated pages.</p>
            </div>
          </div>
          <div class="showcase-card">
            <img src="/assets/shot-legal.jpg" alt="TextFolio Legal Transcript PDF layout with Bates numbers, redaction, and SHA-256 verification" loading="lazy">
            <div class="showcase-body">
              <h3>Court &amp; Legal Transcript Mode</h3>
              <p>Numbered entries, optional Bates stamps, smart privacy redaction, and local SHA-256 file integrity hashes.</p>
            </div>
          </div>
          <div class="showcase-card">
            <img src="/assets/shot-controls.jpg" alt="TextFolio export controls for US Letter, A4, date range filtering, and AirPrint" loading="lazy">
            <div class="showcase-body">
              <h3>Granular Export Controls</h3>
              <p>Filter by date range or bookmarks, hide names, pick US Letter or A4, or print straight via AirPrint.</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section id="how-it-works" class="section">
      <div class="container">
        <div class="section-head">
          <p class="eyebrow">How it works</p>
          <h2>From phone screen to finished PDF in 3 steps</h2>
          <p>Import and inspect your conversation for free before choosing any export plan.</p>
        </div>

        <div class="steps-grid">
          <div class="card">
            <span class="step-num">1</span>
            <h3>Import a conversation</h3>
            <p>Pull an iMessage/SMS chat via our signed Apple Shortcut (iOS 26+), share a WhatsApp <code>.zip</code> or Instagram JSON archive, or capture any other app via scroll recording or screenshots.</p>
          </div>
          <div class="card">
            <span class="step-num">2</span>
            <h3>Filter, search &amp; review</h3>
            <p>Browse your full archive locally, jump to exact dates, bookmark key messages, match contact phone numbers locally, and apply Smart Redaction where needed.</p>
          </div>
          <div class="card">
            <span class="step-num">3</span>
            <h3>Export or print</h3>
            <p>Generate a polished PDF (Bubble or Legal Transcript), CSV spreadsheet, TXT transcript, Long PNG, or ZIP bundle — then save to Files, share, or print with AirPrint.</p>
          </div>
        </div>
      </div>
    </section>

    <section id="compare" class="section section-alt">
      <div class="container">
        <div class="section-head">
          <p class="eyebrow">Honest comparison</p>
          <h2>How TextFolio compares to other ways of saving iPhone texts</h2>
          <p>Every method has trade-offs. Here is when TextFolio is the right fit — and when a desktop tool makes more sense.</p>
        </div>

        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Criteria</th>
                <th class="col-highlight">TextFolio (iPhone)</th>
                <th>Desktop Tools (iMazing / Decipher / TouchCopy)</th>
                <th>Manual Screenshots</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Requires Mac or Windows PC?</strong></td>
                <td class="col-highlight"><span class="check-yes">No</span> — runs straight on iPhone</td>
                <td>Yes + USB cable</td>
                <td>No</td>
              </tr>
              <tr>
                <td><strong>Requires full 100 GB+ phone backup?</strong></td>
                <td class="col-highlight"><span class="check-yes">No</span> — export 1 chat at a time</td>
                <td>Yes (full local backup)</td>
                <td>No</td>
              </tr>
              <tr>
                <td><strong>Timestamps, search &amp; pagination</strong></td>
                <td class="col-highlight"><span class="check-yes">Automatic</span></td>
                <td>Automatic</td>
                <td><span class="check-no">Manual / often cut off</span></td>
              </tr>
              <tr>
                <td><strong>Multi-app support (WhatsApp, IG, Messenger, Telegram)</strong></td>
                <td class="col-highlight"><span class="check-yes">All in one iOS app</span></td>
                <td>Mostly SMS/iMessage &amp; WhatsApp</td>
                <td>Manual per screen</td>
              </tr>
              <tr>
                <td><strong>Smart Redaction &amp; Bates Numbering</strong></td>
                <td class="col-highlight"><span class="check-yes">Included on-device</span></td>
                <td>Varies by product</td>
                <td><span class="check-no">Manual editing</span></td>
              </tr>
              <tr>
                <td><strong>iOS version note</strong></td>
                <td class="col-highlight">iOS 17+ (iOS 26+ for direct Messages Shortcut)</td>
                <td>Works on older iOS via PC backup</td>
                <td>Any iOS</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>

    <section id="pricing" class="section">
      <div class="container">
        <div class="section-head center">
          <p class="eyebrow">Transparent pricing</p>
          <h2>Import &amp; preview free. Upgrade only when you export.</h2>
          <p>Download TextFolio and verify your imported conversation looks right first. Billed securely through Apple — cancel anytime in iOS Settings.</p>
        </div>

        <div class="pricing-grid">
          <div class="price-card">
            <div style="font-weight:700;font-size:18px;">Weekly Pro</div>
            <div class="price-amount">$8.99 <span class="price-period">/ week</span></div>
            <p style="margin:0 0 20px;color:var(--ink-secondary);font-size:14.5px;">Best for a one-off court exhibit, move-out dispute, or quick family archive.</p>
            <a class="btn btn-secondary" style="width:100%;" href="${SITE.appStoreUrl}" target="_blank" rel="noopener">Get on App Store</a>
          </div>

          <div class="price-card featured">
            <span class="price-badge">Save 89%</span>
            <div style="font-weight:700;font-size:18px;">Annual Pro</div>
            <div class="price-amount">$49.99 <span class="price-period">/ year</span></div>
            <p style="margin:0 0 20px;color:var(--ink-secondary);font-size:14.5px;">Best for ongoing legal cases, client compliance records, and family archiving (~$0.96/wk).</p>
            <a class="btn btn-primary" style="width:100%;" href="${SITE.appStoreUrl}" target="_blank" rel="noopener">Get on App Store</a>
          </div>
        </div>
        <p class="price-note">
          US App Store pricing shown; local currency prices appear inside the App Store. Subscriptions renew automatically unless canceled at least 24 hours before the end of the current period in iOS Settings &rarr; Subscriptions.
        </p>
      </div>
    </section>

    <section class="section section-alt">
      <div class="container">
        <div class="section-head">
          <p class="eyebrow">Step-by-step guides</p>
          <h2>Guides for exporting iPhone texts &amp; chats</h2>
          <p>Detailed walkthroughs covering iMessage, WhatsApp, court formatting, desktop alternatives, and saving memories before auto-delete.</p>
        </div>

        <div class="grid-3">
          ${guidesCards}
        </div>
      </div>
    </section>

    <section id="faq" class="section">
      <div class="container">
        <div class="section-head center">
          <p class="eyebrow">FAQ</p>
          <h2>Common questions about TextFolio</h2>
        </div>

        <div class="faq-list">
          ${homeFaqs
            .map(
              (f) => `
            <details class="faq-item">
              <summary>${escapeHtml(f.q)}</summary>
              <p>${escapeHtml(f.a)}</p>
            </details>`
            )
            .join("")}
        </div>
      </div>
    </section>

    <section class="section" style="padding-top:12px;">
      <div class="container">
        <div class="cta-banner">
          <div>
            <h2>Ready to export your chats cleanly?</h2>
            <p>Download TextFolio for iPhone, import your thread locally in minutes, and preview your layout before exporting.</p>
          </div>
          <a class="btn btn-white" href="${SITE.appStoreUrl}" target="_blank" rel="noopener">
            ${APPLE_SVG}
            <span>Download TextFolio</span>
          </a>
        </div>
      </div>
    </section>
  `;

  return {
    title: SITE.fullTitle,
    description:
      "Export iMessage, SMS, WhatsApp, Instagram, Messenger, and Telegram chats into clean, timestamped, print-ready PDFs directly on your iPhone — no computer required.",
    path: "/",
    schemas,
    body,
  };
}

export function getGuidesIndexPage() {
  const cards = GUIDES.map(
    (g) => `
      <a class="card card-link" href="/guides/${g.slug}">
        <span class="guide-tag">${escapeHtml(g.tag)}</span>
        <h3>${escapeHtml(g.title)}</h3>
        <p style="margin-bottom:14px;">${escapeHtml(g.description)}</p>
        <span style="font-size:13.5px;font-weight:600;color:var(--accent);">Read guide (${escapeHtml(g.readTime)}) &rarr;</span>
      </a>`
  ).join("");

  const schemas = [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: "TextFolio iPhone Text & Chat Export Guides",
      url: `${SITE.url}/guides`,
      description:
        "Practical, up-to-date 2026 guides for exporting iMessage, SMS, and WhatsApp conversations to PDF on iPhone without a computer.",
    },
  ];

  const body = `
    <section class="page-hero">
      <div class="container">
        <nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="/">Home</a> <span>/</span> <span>Guides</span>
        </nav>
        <h1>iPhone Text &amp; Chat Export Guides</h1>
        <p class="lead" style="max-width:680px;">Practical, honest walkthroughs for exporting iMessage, SMS, and WhatsApp chats to clean PDFs for court, backup, or family keepsakes.</p>
      </div>
    </section>

    <section class="section" style="padding-top:48px;">
      <div class="container">
        <div class="grid-2">
          ${cards}
        </div>
      </div>
    </section>
  `;

  return {
    title: "iPhone Text & Chat Export Guides | TextFolio",
    description:
      "Step-by-step guides to exporting iMessage, SMS, and WhatsApp conversations to PDF on iPhone for court, family archives, and storage cleanup.",
    path: "/guides",
    navActive: "guides",
    schemas,
    body,
  };
}

export function get404Page() {
  const body = `
    <section class="section" style="text-align:center;padding:96px 0;">
      <div class="prose-container">
        <span class="pill">404</span>
        <h1 style="margin:18px 0 12px;font-size:38px;letter-spacing:-0.03em;">Page not found</h1>
        <p style="color:var(--ink-secondary);margin:0 0 28px;">That page doesn't exist or may have moved. Head back to TextFolio or browse our iPhone export guides.</p>
        <div class="btn-row" style="justify-content:center;">
          <a class="btn btn-primary" href="/">Go to Homepage</a>
          <a class="btn btn-secondary" href="/guides">Browse Guides</a>
        </div>
      </div>
    </section>
  `;

  return {
    title: "Page Not Found | TextFolio",
    description: "The requested page could not be found on TextFolio.",
    path: "/404",
    noindex: true,
    body,
  };
}
