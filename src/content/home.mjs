import { SITE, APPLE_SVG, escapeHtml } from "../layout.mjs";
import { GUIDES } from "./guides.mjs";

const ICONS = {
  check: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>`,
  arrowRight: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m13 5 7 7-7 7"/></svg>`,
  fileText: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/></svg>`,
  clock: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>`,
  hash: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="4" x2="20" y1="9" y2="9"/><line x1="4" x2="20" y1="15" y2="15"/><line x1="10" x2="8" y1="3" y2="21"/><line x1="16" x2="14" y1="3" y2="21"/></svg>`,
  eyeOff: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49"/><path d="M14.084 14.158a3 3 0 0 1-4.242-4.242"/><path d="M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143"/><path d="m2 2 20 20"/></svg>`,
  shieldCheck: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/></svg>`,
  printer: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><path d="M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6"/><rect x="6" y="14" width="12" height="8" rx="1"/></svg>`,
  userX: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><line x1="17" x2="22" y1="8" y2="13"/><line x1="22" x2="17" y1="8" y2="13"/></svg>`,
  smartphone: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="14" height="20" x="5" y="2" rx="2" ry="2"/><path d="M12 18h.01"/></svg>`,
  lock: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>`,
  cloudOff: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m2 2 20 20"/><path d="M5.782 5.782A7 7 0 0 0 9 19h8.5a4.5 4.5 0 0 0 1.307-.193"/><path d="M21.532 16.5A4.5 4.5 0 0 0 17.5 10h-1.79A7.008 7.008 0 0 0 10 5.07"/></svg>`,
  ban: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="m4.9 4.9 14.2 14.2"/></svg>`,
  folderCheck: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/><path d="m9 13 2 2 4-4"/></svg>`,
};

const HOME_SCRIPT = `<script>
(function () {
  var tabs = document.querySelectorAll('[data-walk-tab]');
  var imgs = document.querySelectorAll('[data-walk-img]');
  var dots = document.querySelectorAll('[data-walk-dot]');
  var caption = document.getElementById('walk-caption');

  function setStep(idx) {
    tabs.forEach(function (el) {
      var active = el.getAttribute('data-walk-tab') === idx;
      el.classList.toggle('is-active', active);
      el.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
    imgs.forEach(function (el) {
      el.classList.toggle('is-active', el.getAttribute('data-walk-img') === idx);
    });
    dots.forEach(function (el) {
      var active = el.getAttribute('data-walk-dot') === idx;
      el.classList.toggle('is-active', active);
      if (active && caption) {
        caption.textContent = el.getAttribute('data-label') || '';
      }
    });
  }

  tabs.forEach(function (btn) {
    btn.addEventListener('click', function () {
      setStep(btn.getAttribute('data-walk-tab'));
    });
  });

  dots.forEach(function (dot) {
    dot.addEventListener('click', function () {
      setStep(dot.getAttribute('data-walk-dot'));
    });
  });

  var modeBtns = document.querySelectorAll('[data-doc-mode]');
  var docPanels = document.querySelectorAll('[data-doc-panel]');
  modeBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var mode = btn.getAttribute('data-doc-mode');
      modeBtns.forEach(function (b) {
        b.classList.toggle('is-active', b === btn);
        b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
      });
      docPanels.forEach(function (p) {
        p.hidden = p.getAttribute('data-doc-panel') !== mode;
      });
    });
  });

  var redactBtn = document.getElementById('redact-toggle');
  if (redactBtn) {
    var redacted = true;
    redactBtn.addEventListener('click', function () {
      redacted = !redacted;
      redactBtn.classList.toggle('is-on', redacted);
      redactBtn.setAttribute('aria-pressed', redacted ? 'true' : 'false');
      var label = redactBtn.querySelector('span');
      if (label) label.textContent = redacted ? 'Smart Redaction: On' : 'Smart Redaction: Off';
      document.querySelectorAll('#doc-studio .redact-bar').forEach(function (bar) {
        bar.classList.toggle('revealed', !redacted);
      });
    });
  }
})();
</script>`;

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
        `${SITE.url}/assets/ui-chat.jpg`,
        `${SITE.url}/assets/ui-export.jpg`,
        `${SITE.url}/assets/ui-home.jpg`,
        `${SITE.url}/assets/ui-sources.jpg`,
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
    (g, idx) => `
      <a class="guide-card${idx < 2 ? " wide" : ""}" href="/guides/${g.slug}">
        <span class="guide-tag">${escapeHtml(g.tag)}</span>
        <h3>${escapeHtml(g.shortTitle)}</h3>
        <p>${escapeHtml(g.description)}</p>
        <span class="guide-more">Read guide (${escapeHtml(g.readTime)}) &rarr;</span>
      </a>`
  ).join("");

  const body = `
    <section class="hero">
      <div class="container">
        <div class="hero-header">
          <span class="status-pill">
            <span class="status-dot" aria-hidden="true"></span>
            <span>iPhone App &middot; Local-First &middot; No Computer Needed</span>
          </span>
          <h1>Export iPhone texts into <span class="h1-subtle">print-ready PDFs.</span></h1>
          <p class="hero-lead">
            Turn iMessage, SMS, WhatsApp, Instagram, Messenger, and Telegram into clean, timestamped PDFs, CSVs, and archives directly on your iPhone — with zero cloud uploads.
          </p>
          <div class="btn-row center">
            <a class="btn btn-dark" href="${SITE.appStoreUrl}" target="_blank" rel="noopener">
              ${APPLE_SVG}
              <span>Download on the App Store</span>
            </a>
            <a class="btn btn-secondary" href="/guides">Read Export Guides</a>
          </div>
        </div>

        <div class="hero-stage">
          <div class="hero-stage-grid">
            <div class="iphone-mockup flush-bottom">
              <div class="iphone-screen">
                <img src="/assets/ui-chat.jpg" alt="TextFolio iPhone chat viewer showing timestamps, date scrubber, and Export button" width="286" height="620" loading="eager">
              </div>
            </div>

            <div class="stage-bridge" aria-hidden="true">
              <div class="bridge-circle">${ICONS.arrowRight}</div>
              <span class="bridge-label">PDF &middot; CSV &middot; AirPrint</span>
            </div>

            <div class="pdf-sheet" aria-label="Sample exported Legal Transcript PDF preview">
              <div class="pdf-sheet-head">
                <div>
                  <div class="pdf-kicker">Legal Transcript &middot; Exhibit A</div>
                  <div class="pdf-title">Hannah Patel — Unit 4B Move-Out</div>
                  <div class="pdf-sub">iMessage &middot; 17 Messages &middot; US Letter</div>
                </div>
                <span class="pdf-badge">PDF</span>
              </div>

              <div class="pdf-entries">
                <div class="pdf-entry">
                  <div class="pdf-entry-top">
                    <span class="pdf-sender"><span class="pdf-num">#001</span>Alex</span>
                    <span class="pdf-time">Sep 18, 2026 &middot; 9:30 AM</span>
                  </div>
                  <p class="pdf-text">Hi Hannah, sending my 30-day notice for Unit 4B — move-out date is October 30.</p>
                </div>

                <div class="pdf-entry">
                  <div class="pdf-entry-top">
                    <span class="pdf-sender"><span class="pdf-num">#002</span>Hannah Patel</span>
                    <span class="pdf-time">Sep 18, 2026 &middot; 9:44 AM</span>
                  </div>
                  <p class="pdf-text">Received, Alex! Let&rsquo;s schedule the final walkthrough for Oct 30 at 10:00 AM.</p>
                </div>

                <div class="pdf-entry is-redacted">
                  <div class="pdf-entry-top">
                    <span class="pdf-sender"><span class="pdf-num">#003</span>Alex</span>
                    <span class="pdf-time">Oct 14, 2026 &middot; 2:19 PM</span>
                  </div>
                  <p class="pdf-text">Forwarding transfer to acct <span class="redact-bar">•••• 4821</span> &middot; phone <span class="redact-bar">(415) 555-0194</span></p>
                </div>

                <div class="pdf-entry">
                  <div class="pdf-entry-top">
                    <span class="pdf-sender"><span class="pdf-num">#004</span>Hannah Patel</span>
                    <span class="pdf-time">Oct 14, 2026 &middot; 2:24 PM</span>
                  </div>
                  <p class="pdf-text">Yes please — we can refund the $2,400 deposit via bank transfer within 5 days.</p>
                </div>
              </div>

              <div class="pdf-sheet-foot">
                <span class="sha-pill">${ICONS.check} SHA-256 &middot; 8F4A…C91E</span>
                <span>BATES #0001 &middot; Page 1 of 2</span>
              </div>
            </div>
          </div>
        </div>

        <ul class="trust-strip">
          <li>${ICONS.check} No account required</li>
          <li>${ICONS.check} 100% on-device modes</li>
          <li>${ICONS.check} Free import &amp; preview</li>
          <li>${ICONS.check} US Letter &amp; A4 PDFs</li>
        </ul>
      </div>
    </section>

    <section class="apps-bar" aria-label="Supported messaging apps">
      <div class="container apps-bar-inner">
        <span class="apps-bar-label">Works with</span>
        <span class="platform-chip featured"><span class="chip-dot"></span>iMessage &amp; SMS (iOS 26+)</span>
        <span class="platform-chip featured"><span class="chip-dot"></span>WhatsApp (.zip &amp; Media)</span>
        <span class="platform-chip">Instagram DMs</span>
        <span class="platform-chip">Messenger</span>
        <span class="platform-chip">Telegram</span>
        <span class="platform-chip">LINE</span>
        <span class="platform-chip">KakaoTalk</span>
        <span class="platform-chip">WeChat</span>
        <span class="platform-chip">Signal &amp; More</span>
      </div>
    </section>

    <section id="features" class="section">
      <div class="container">
        <div class="section-head">
          <p class="eyebrow">Inside TextFolio</p>
          <h2>Everything stays tidy on your iPhone.</h2>
          <p>Skip folders of 200 cropped screenshots and 100 GB computer backups. Click through how TextFolio imports, organizes, and exports your conversations locally.</p>
        </div>

        <div class="walkthrough-grid">
          <div class="walkthrough-tabs" role="tablist" aria-label="TextFolio app walkthrough">
            <button type="button" class="walkthrough-tab is-active" data-walk-tab="0" aria-pressed="true">
              <span class="tab-index">01</span>
              <div>
                <h3>Import from any messaging app</h3>
                <p>Pull iMessage &amp; SMS threads directly on iPhone via signed Apple Shortcut (iOS 26+), share WhatsApp <code>.zip</code> exports with inline media, or capture any other app via scroll recording.</p>
              </div>
            </button>

            <button type="button" class="walkthrough-tab" data-walk-tab="1" aria-pressed="false">
              <span class="tab-index">02</span>
              <div>
                <h3>Keep one private, searchable archive</h3>
                <p>Group legal, work, and family conversations into folders inside iOS&rsquo;s encrypted app sandbox — with instant full-text search and zero account login.</p>
              </div>
            </button>

            <button type="button" class="walkthrough-tab" data-walk-tab="2" aria-pressed="false">
              <span class="tab-index">03</span>
              <div>
                <h3>Jump to exact dates &amp; bookmark key texts</h3>
                <p>Scrub across multi-year timelines effortlessly, inspect exact timestamps on every bubble, and star specific messages for focused exhibits.</p>
              </div>
            </button>

            <button type="button" class="walkthrough-tab" data-walk-tab="3" aria-pressed="false">
              <span class="tab-index">04</span>
              <div>
                <h3>Filter, redact &amp; export in one tap</h3>
                <p>Filter by date range or bookmarks, hide participant names, turn on Smart Redaction, and output US Letter/A4 PDFs, Long PNGs, CSVs, ZIPs, or AirPrint.</p>
              </div>
            </button>
          </div>

          <div class="walkthrough-stage">
            <div class="iphone-mockup">
              <div class="iphone-screen walkthrough-screen-stack">
                <img src="/assets/ui-sources.jpg" data-walk-img="0" class="is-active" alt="TextFolio Add Chat screen supporting iMessage, WhatsApp, Messenger, Instagram, Telegram, LINE, KakaoTalk, WeChat, and more" width="274" height="594" loading="lazy">
                <img src="/assets/ui-home.jpg" data-walk-img="1" alt="TextFolio Chats archive organized into All, Legal, and Work folders with search" width="274" height="594" loading="lazy">
                <img src="/assets/ui-chat.jpg" data-walk-img="2" alt="TextFolio conversation viewer with date scrubber and exact timestamps" width="274" height="594" loading="lazy">
                <img src="/assets/ui-export.jpg" data-walk-img="3" alt="TextFolio Export screen with PDF Document, Long Image, AirPrint, Date Range, Hide Names, and Smart Redaction" width="274" height="594" loading="lazy">
              </div>
            </div>

            <div class="stage-controls" aria-label="Choose preview screen">
              <button type="button" class="stage-dot is-active" data-walk-dot="0" data-label="Add Chat Sources" aria-label="Show Add Chat Sources screen"></button>
              <button type="button" class="stage-dot" data-walk-dot="1" data-label="Local Chat Archive" aria-label="Show Local Chat Archive screen"></button>
              <button type="button" class="stage-dot" data-walk-dot="2" data-label="Timeline & Bookmarks" aria-label="Show Timeline and Bookmarks screen"></button>
              <button type="button" class="stage-dot" data-walk-dot="3" data-label="Export & Privacy Controls" aria-label="Show Export and Privacy Controls screen"></button>
              <span id="walk-caption" class="stage-caption">Add Chat Sources</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section id="legal-export" class="section section-surface">
      <div class="container">
        <div class="split-feature">
          <div id="doc-studio" class="doc-stage">
            <div class="doc-toolbar">
              <div class="segmented" role="group" aria-label="Preview layout style">
                <button type="button" class="is-active" data-doc-mode="transcript" aria-pressed="true">Legal Transcript</button>
                <button type="button" data-doc-mode="bubbles" aria-pressed="false">Chat Bubbles</button>
              </div>
              <button type="button" id="redact-toggle" class="redact-toggle is-on" aria-pressed="true">
                ${ICONS.eyeOff}
                <span>Smart Redaction: On</span>
              </button>
            </div>

            <div class="pdf-sheet" data-doc-panel="transcript">
              <div class="pdf-sheet-head">
                <div>
                  <div class="pdf-kicker">Legal Transcript &middot; Exhibit A</div>
                  <div class="pdf-title">Hannah Patel — Unit 4B Lease Deposit</div>
                  <div class="pdf-sub">Exported via TextFolio &middot; US Letter &middot; Local SHA-256</div>
                </div>
                <span class="pdf-badge">PDF</span>
              </div>
              <div class="pdf-entries">
                <div class="pdf-entry">
                  <div class="pdf-entry-top">
                    <span class="pdf-sender"><span class="pdf-num">#001</span>Alex</span>
                    <span class="pdf-time">Sep 18, 2026 &middot; 09:30 AM</span>
                  </div>
                  <p class="pdf-text">Sending 30-day notice for Unit 4B — move-out October 30.</p>
                </div>
                <div class="pdf-entry">
                  <div class="pdf-entry-top">
                    <span class="pdf-sender"><span class="pdf-num">#002</span>Hannah Patel</span>
                    <span class="pdf-time">Sep 18, 2026 &middot; 09:44 AM</span>
                  </div>
                  <p class="pdf-text">Received! Final walkthrough confirmed for Oct 30 at 10:00 AM.</p>
                </div>
                <div class="pdf-entry is-redacted">
                  <div class="pdf-entry-top">
                    <span class="pdf-sender"><span class="pdf-num">#003</span>Alex</span>
                    <span class="pdf-time">Oct 14, 2026 &middot; 02:19 PM</span>
                  </div>
                  <p class="pdf-text">Refund account <span class="redact-bar">•••• 4821</span> &middot; Contact <span class="redact-bar">(415) 555-0194</span></p>
                </div>
                <div class="pdf-entry">
                  <div class="pdf-entry-top">
                    <span class="pdf-sender"><span class="pdf-num">#004</span>Hannah Patel</span>
                    <span class="pdf-time">Oct 30, 2026 &middot; 11:42 AM</span>
                  </div>
                  <p class="pdf-text">Passed inspection — full $2,400 deposit refunded within 5 days.</p>
                </div>
              </div>
              <div class="pdf-sheet-foot">
                <span class="sha-pill">${ICONS.check} SHA-256 &middot; 8F4A…C91E</span>
                <span>BATES #0001</span>
              </div>
            </div>

            <div class="pdf-sheet" data-doc-panel="bubbles" hidden>
              <div class="pdf-sheet-head">
                <div>
                  <div class="pdf-kicker" style="color:var(--accent);">Chat Bubble Layout</div>
                  <div class="pdf-title">Hannah Patel — iMessage</div>
                  <div class="pdf-sub">Sep 18 – Oct 30, 2026 &middot; US Letter &middot; Color</div>
                </div>
                <span class="pdf-badge">PDF</span>
              </div>
              <div class="bubble-entries">
                <div class="b-msg out">
                  <span class="b-meta">Alex &middot; Sep 18, 2026 at 9:30 AM</span>
                  <div class="b-pill">Sending 30-day notice for Unit 4B — move-out October 30.</div>
                </div>
                <div class="b-msg in">
                  <span class="b-meta">Hannah Patel &middot; Sep 18, 2026 at 9:44 AM</span>
                  <div class="b-pill">Received! Final walkthrough confirmed for Oct 30 at 10:00 AM.</div>
                </div>
                <div class="b-msg out">
                  <span class="b-meta">Alex &middot; Oct 14, 2026 at 2:19 PM</span>
                  <div class="b-pill">Refund account <span class="redact-bar">•••• 4821</span> &middot; <span class="redact-bar">(415) 555-0194</span></div>
                </div>
                <div class="b-msg in">
                  <span class="b-meta">Hannah Patel &middot; Oct 30, 2026 at 11:42 AM</span>
                  <div class="b-pill">Passed inspection — full $2,400 deposit refunded within 5 days.</div>
                </div>
              </div>
              <div class="pdf-sheet-foot">
                <span>TextFolio PDF</span>
                <span>Page 1 of 2 &middot; Print Ready</span>
              </div>
            </div>
          </div>

          <div>
            <p class="eyebrow">Built for real records</p>
            <h2 style="margin:0 0 14px;font-size:clamp(28px,3.4vw,40px);line-height:1.12;font-weight:800;letter-spacing:-0.035em;">Documents lawyers, HR, and family can actually read.</h2>
            <p style="margin:0;font-size:16.5px;color:var(--ink-secondary);line-height:1.65;">
              Toggle between authentic chat bubbles and numbered Legal Transcript layouts. Every exported document preserves chronological order, exact timestamps, inline images, and clean page breaks across US Letter or A4 paper.
            </p>

            <ul class="icon-list">
              <li>${ICONS.fileText} Bubble &amp; Transcript PDFs</li>
              <li>${ICONS.clock} Exact timestamps on every text</li>
              <li>${ICONS.hash} Bates &amp; exhibit numbering</li>
              <li>${ICONS.eyeOff} On-device Smart Redaction</li>
              <li>${ICONS.shieldCheck} Local SHA-256 manifest</li>
              <li>${ICONS.printer} CSV, TXT, ZIP &amp; AirPrint</li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <section id="privacy-first" class="section">
      <div class="container">
        <div class="section-head center">
          <p class="eyebrow">Privacy by architecture</p>
          <h2>Your private conversations stay on your iPhone.</h2>
          <p>TextFolio is engineered local-first from the ground up — no sign-up wall, no cloud archive, and no hidden ad trackers.</p>
        </div>

        <div class="bento-3">
          <div class="feature-card">
            <div class="svg-badge">${ICONS.userX}</div>
            <h3>No account required</h3>
            <p>Open TextFolio and start importing immediately. We never ask for your name, email address, phone number, or an account password.</p>
          </div>

          <div class="feature-card">
            <div class="svg-badge">${ICONS.smartphone}</div>
            <h3>100% on-device modes</h3>
            <p>Direct iMessage Shortcut import, WhatsApp &amp; Instagram parsing, Contacts matching, Smart Redaction, PDF rendering, and Apple Vision Offline OCR all run locally.</p>
          </div>

          <div class="feature-card">
            <div class="svg-badge">${ICONS.lock}</div>
            <h3>Hardware encryption &amp; Face ID</h3>
            <p>Saved threads live inside iOS&rsquo;s hardware-encrypted sandbox (<code>FileProtectionType.complete</code>) with optional Face ID / Touch ID lock and App Switcher blur.</p>
          </div>

          <div class="feature-card">
            <div class="svg-badge">${ICONS.cloudOff}</div>
            <h3>Opt-in stateless AI Vision</h3>
            <p>Only if you explicitly consent to cloud AI Vision for screenshots or scroll videos are keyframes sent over HTTPS with <code>store: false</code> and <code>Cache-Control: no-store</code>.</p>
          </div>

          <div class="feature-card">
            <div class="svg-badge">${ICONS.ban}</div>
            <h3>Zero ads or tracking SDKs</h3>
            <p>No ad networks, no data brokers, no IDFA collection, and no cross-app tracking (<code>NSPrivacyTracking = false</code>).</p>
          </div>

          <div class="feature-card">
            <div class="svg-badge">${ICONS.folderCheck}</div>
            <h3>Complete file ownership</h3>
            <p>Export standard PDF, CSV, TXT, PNG, or ZIP files you can store anywhere — or erase any conversation or cached recording permanently with one tap.</p>
          </div>
        </div>
      </div>
    </section>

    <section id="how-it-works" class="section section-surface">
      <div class="container">
        <div class="section-head">
          <p class="eyebrow">How it works</p>
          <h2>From chat thread to finished PDF in three steps.</h2>
          <p>Import and inspect your real conversation locally for free before choosing any export plan.</p>
        </div>

        <div class="steps-row">
          <div class="step-col">
            <span class="step-label">STEP 01</span>
            <h3>Import a conversation</h3>
            <p>Pull an iMessage/SMS chat via our signed Apple Shortcut (iOS 26+), share a WhatsApp <code>.zip</code> or Instagram JSON archive, or capture any other app via scroll recording.</p>
          </div>

          <div class="step-col">
            <span class="step-label">STEP 02</span>
            <h3>Filter, search &amp; redact</h3>
            <p>Narrow multi-year threads to the exact dates that matter, bookmark key messages, match contact details locally, and mask phone numbers or names on-device.</p>
          </div>

          <div class="step-col">
            <span class="step-label">STEP 03</span>
            <h3>Export or print</h3>
            <p>Generate a Bubble or Legal Transcript PDF (US Letter or A4), Excel-ready CSV, TXT transcript, Long PNG, or ZIP archive — then save to Files, share, or AirPrint.</p>
          </div>
        </div>
      </div>
    </section>

    <section id="compare" class="section">
      <div class="container">
        <div class="section-head">
          <p class="eyebrow">Honest comparison</p>
          <h2>When TextFolio fits — and when a computer makes sense.</h2>
          <p>Every export method has trade-offs. Here is a straightforward side-by-side comparison.</p>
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
                <td class="col-highlight"><span class="cell-yes">${ICONS.check} No</span> — runs straight on iPhone</td>
                <td>Yes + USB cable</td>
                <td>No</td>
              </tr>
              <tr>
                <td><strong>Requires full 100 GB+ phone backup?</strong></td>
                <td class="col-highlight"><span class="cell-yes">${ICONS.check} No</span> — export 1 chat at a time</td>
                <td>Yes (full local backup)</td>
                <td>No</td>
              </tr>
              <tr>
                <td><strong>Timestamps, search &amp; pagination</strong></td>
                <td class="col-highlight"><span class="cell-yes">${ICONS.check} Automatic</span></td>
                <td>Automatic</td>
                <td><span class="cell-muted">Manual / often cut off</span></td>
              </tr>
              <tr>
                <td><strong>Multi-app support (WhatsApp, IG, Messenger, Telegram)</strong></td>
                <td class="col-highlight"><span class="cell-yes">${ICONS.check} All in one iOS app</span></td>
                <td>Mostly SMS/iMessage &amp; WhatsApp</td>
                <td>Manual per screen</td>
              </tr>
              <tr>
                <td><strong>Smart Redaction &amp; Bates Numbering</strong></td>
                <td class="col-highlight"><span class="cell-yes">${ICONS.check} Included on-device</span></td>
                <td>Varies by product</td>
                <td><span class="cell-muted">Manual editing</span></td>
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

    <section id="pricing" class="section section-surface">
      <div class="container">
        <div class="section-head center">
          <p class="eyebrow">Transparent pricing</p>
          <h2>Import &amp; preview free. Upgrade only when you export.</h2>
          <p>Download TextFolio and confirm your imported chat looks right first. Billed securely through Apple — cancel anytime in iOS Settings.</p>
        </div>

        <div class="pricing-grid">
          <div class="price-card">
            <div class="price-top">
              <span class="price-name">Free</span>
            </div>
            <div class="price-amount">$0 <span class="price-period">forever</span></div>
            <p class="price-desc">Download, import your real chats, and verify everything locally before paying a cent.</p>
            <ul class="price-list">
              <li>${ICONS.check} Import iMessage, WhatsApp, Instagram &amp; Messenger</li>
              <li>${ICONS.check} Full local search, folders &amp; bookmarks</li>
              <li>${ICONS.check} Inspect exact timestamps &amp; preview layouts</li>
              <li>${ICONS.check} Face ID / Touch ID local app lock</li>
            </ul>
            <a class="btn btn-secondary" style="width:100%;" href="${SITE.appStoreUrl}" target="_blank" rel="noopener">Download Free</a>
          </div>

          <div class="price-card">
            <div class="price-top">
              <span class="price-name">Weekly Pro</span>
            </div>
            <div class="price-amount">$8.99 <span class="price-period">/ week</span></div>
            <p class="price-desc">Ideal for a one-off court exhibit, landlord dispute, or quick family archive.</p>
            <ul class="price-list">
              <li>${ICONS.check} Unlimited PDF exports (Bubble &amp; Legal Transcript)</li>
              <li>${ICONS.check} CSV, TXT, Long PNG, ZIP archives &amp; AirPrint</li>
              <li>${ICONS.check} Smart Redaction, Bates numbers &amp; SHA-256</li>
              <li>${ICONS.check} All chat sources including Telegram, LINE &amp; more</li>
            </ul>
            <a class="btn btn-dark" style="width:100%;" href="${SITE.appStoreUrl}" target="_blank" rel="noopener">Get on App Store</a>
          </div>

          <div class="price-card featured">
            <div class="price-top">
              <span class="price-name">Annual Pro</span>
              <span class="price-badge">Save 89%</span>
            </div>
            <div class="price-amount">$49.99 <span class="price-period">/ year</span></div>
            <p class="price-desc">Best value for ongoing legal matters, client compliance, and family archives (~$0.96/wk).</p>
            <ul class="price-list">
              <li>${ICONS.check} Everything in Weekly Pro, unlocked all year</li>
              <li>${ICONS.check} Unlimited multi-year exports &amp; batch archives</li>
              <li>${ICONS.check} Priority access to new parsers &amp; PDF templates</li>
              <li>${ICONS.check} Restore purchases across your Apple devices</li>
            </ul>
            <a class="btn btn-white" style="width:100%;" href="${SITE.appStoreUrl}" target="_blank" rel="noopener">Get on App Store</a>
          </div>
        </div>

        <p class="price-note">
          US App Store pricing shown; local currency prices appear inside the App Store. Subscriptions renew automatically unless canceled at least 24 hours before the end of the current period in iOS Settings &rarr; Subscriptions.
        </p>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="section-head">
          <p class="eyebrow">Step-by-step guides</p>
          <h2>Practical guides for saving iPhone texts &amp; chats.</h2>
          <p>Honest walkthroughs covering iMessage, WhatsApp, court exhibit formatting, desktop alternatives, and saving memories before auto-delete.</p>
        </div>

        <div class="guides-bento">
          ${guidesCards}
        </div>
      </div>
    </section>

    <section id="faq" class="section section-surface">
      <div class="container">
        <div class="section-head center">
          <p class="eyebrow">FAQ</p>
          <h2>Common questions</h2>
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
  `;

  return {
    title: SITE.fullTitle,
    description:
      "Export iMessage, SMS, WhatsApp, Instagram, Messenger, and Telegram chats into clean, timestamped, print-ready PDFs directly on your iPhone — no computer required.",
    path: "/",
    schemas,
    body,
    extraScripts: HOME_SCRIPT,
  };
}

export function getGuidesIndexPage() {
  const cards = GUIDES.map(
    (g, idx) => `
      <a class="guide-card${idx < 2 ? " wide" : ""}" href="/guides/${g.slug}">
        <span class="guide-tag">${escapeHtml(g.tag)}</span>
        <h3>${escapeHtml(g.title)}</h3>
        <p>${escapeHtml(g.description)}</p>
        <span class="guide-more">Read guide (${escapeHtml(g.readTime)}) &rarr;</span>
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
        <div class="page-hero-top">
          <nav class="breadcrumb" aria-label="Breadcrumb">
            <a href="/">Home</a> <span>/</span> <span>Guides</span>
          </nav>
        </div>
        <h1>iPhone Text &amp; Chat Export Guides</h1>
        <p class="lead" style="max-width:660px;">Practical, honest walkthroughs for exporting iMessage, SMS, and WhatsApp chats to clean PDFs for court, backup, or family keepsakes.</p>
      </div>
    </section>

    <section class="section" style="padding-top:52px;">
      <div class="container">
        <div class="guides-bento">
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
    <section class="section" style="text-align:center;padding:112px 0;">
      <div class="prose-container">
        <span class="status-pill">404 &middot; Not Found</span>
        <h1 style="margin:20px 0 12px;font-size:40px;letter-spacing:-0.035em;">Page not found</h1>
        <p style="color:var(--ink-secondary);margin:0 0 28px;">That page doesn&rsquo;t exist or may have moved. Head back to TextFolio or browse our iPhone export guides.</p>
        <div class="btn-row center">
          <a class="btn btn-dark" href="/">Go to Homepage</a>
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
    showFooterCta: false,
    body,
  };
}
