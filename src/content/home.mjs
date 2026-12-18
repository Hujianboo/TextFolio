import { SITE, APPLE_SVG, escapeHtml } from "../layout.mjs";
import { GUIDES } from "./guides.mjs";

const ICONS = {
  phone: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="12" height="20" x="6" y="2" rx="2.5"/><path d="M12 18h.01"/></svg>`,
  clock: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9.5"/><path d="M12 7v5l3.5 2"/></svg>`,
  lock: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="16" height="11" x="4" y="11" rx="2.5"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>`,
  shield: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/></svg>`,
  chat: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>`,
  doc: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/></svg>`,
  check: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>`,
  checkBox: `<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><path d="m9 12.2 2 2 4.5-4.7" fill="none" stroke="#ffffff" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  arrowRight: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m13 5 7 7-7 7"/></svg>`,
  arrowDown: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 5v14"/><path d="m19 12-7 7-7-7"/></svg>`,
  eyeOff: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49"/><path d="M14.084 14.158a3 3 0 0 1-4.242-4.242"/><path d="M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143"/><path d="m2 2 20 20"/></svg>`,
  hash: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="4" x2="20" y1="9" y2="9"/><line x1="4" x2="20" y1="15" y2="15"/><line x1="10" x2="8" y1="3" y2="21"/><line x1="16" x2="14" y1="3" y2="21"/></svg>`,
  miniChat: `<svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 3C6.5 3 2 6.8 2 11.5c0 2.5 1.3 4.7 3.3 6.2L4 21l4.1-1.4c1.2.4 2.5.6 3.9.6 5.5 0 10-3.8 10-8.7S17.5 3 12 3z"/></svg>`,
  miniCam: `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/></svg>`,
  miniBolt: `<svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2C6.5 2 2 6.1 2 11.2c0 2.9 1.4 5.5 3.7 7.2V22l3.4-1.9c.9.2 1.9.4 2.9.4 5.5 0 10-4.1 10-9.3S17.5 2 12 2zm1 12.5-2.6-2.8-5 2.8 5.5-5.9 2.6 2.8 5-2.8-5.5 5.9z"/></svg>`,
};

const PDF_CORNER_SVG = `<svg class="pdf-corner-badge" viewBox="0 0 68 82" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <path d="M8 2h38l18 18v54a6 6 0 0 1-6 6H8a6 6 0 0 1-6-6V8a6 6 0 0 1 6-6z" fill="#ffffff" stroke="rgba(15,23,42,0.08)" stroke-width="1"/>
  <path d="M46 2v12a6 6 0 0 0 6 6h12L46 2z" fill="#f1f5f9"/>
  <path d="M24 38c3-7 5-13 4-16s-3-1-2 4 6 12 13 15c4 1 7 0 6-2s-6-2-11 0-11 6-12 9 2 3 5-2" stroke="#dc2626" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>
  <rect x="6" y="54" width="56" height="20" rx="4" fill="#dc2626"/>
  <text x="34" y="68" text-anchor="middle" fill="#ffffff" font-family="-apple-system, BlinkMacSystemFont, sans-serif" font-size="11.5" font-weight="700" letter-spacing="0.06em">PDF</text>
</svg>`;

const HOME_SCRIPT = `<script>
(function () {
  var btn = document.getElementById('toggle-redaction-sample');
  if (!btn) return;
  var masked = true;
  btn.addEventListener('click', function () {
    masked = !masked;
    btn.setAttribute('aria-pressed', masked ? 'true' : 'false');
    var txt = btn.querySelector('span');
    if (txt) txt.textContent = masked ? 'Smart Redaction: On' : 'Smart Redaction: Off';
    document.querySelectorAll('#transcript-sample .mask-bar').forEach(function (el) {
      el.classList.toggle('is-revealed', !masked);
    });
  });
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
      <div class="container hero-grid">
        <div class="hero-copy">
          <img class="hero-app-icon" src="/assets/apple-touch-icon.png" alt="TextFolio iOS app icon" width="80" height="80">

          <div class="hero-apps-line">
            <span class="mini-app-stack" aria-hidden="true">
              <span class="mini-app imsg">${ICONS.miniChat}</span>
              <span class="mini-app wa">${ICONS.miniChat}</span>
              <span class="mini-app ig">${ICONS.miniCam}</span>
              <span class="mini-app msgr">${ICONS.miniBolt}</span>
              <span class="mini-app-plus">+6</span>
            </span>
            <span>For iMessage, WhatsApp, Messenger &amp; more</span>
          </div>

          <h1>Export iPhone messages to PDF</h1>
          <p class="hero-lead">Turn any chat into a clean PDF, photos included.</p>

          <ul class="hero-points">
            <li>${ICONS.phone}<span>Straight from your iPhone. No computer needed.</span></li>
            <li>${ICONS.clock}<span>Every message in order, with who sent it, the date and the time.</span></li>
            <li>${ICONS.lock}<span>Local-first — your chat data stays on your device.</span></li>
          </ul>

          <div class="btn-row">
            <a class="btn btn-hero" href="${SITE.appStoreUrl}" target="_blank" rel="noopener">
              ${APPLE_SVG}
              <span>Download For iPhone</span>
            </a>
            <a class="btn-link" href="#formats">
              ${ICONS.arrowDown}
              <span>See sample formats</span>
            </a>
          </div>

          <div class="hero-meta-row">
            <span>Free import &amp; preview</span>
            <span>&middot;</span>
            <span>No account required</span>
            <span>&middot;</span>
            <span>US Letter &amp; A4</span>
          </div>
        </div>

        <div class="hero-visual">
          <div class="pdf-stack-wrap">
            <div class="pdf-halo" aria-hidden="true"></div>
            <div class="pdf-stack" aria-label="Three stacked US Letter PDF pages exported by TextFolio">
              <!-- Back Sheet 3: Continuation Page -->
              <div class="paper-page" data-n="3" aria-hidden="true">
                <div class="tf-paper-inner">
                  <div class="tf-p-head">
                    <p><b>Messages exported from: Alex</b></p>
                    <p>With: Hannah Patel (+1 415-555-0194)</p>
                    <p class="tf-p-gen">Page 2 &middot; <span class="tf-p-brand">TextFolio for iPhone</span></p>
                  </div>
                  <div class="tf-p-day">Friday, October 30, 2026</div>
                  <div class="tf-p-msg" data-side="out">
                    <span class="tf-p-meta"><b>Alex</b> &middot; Oct 30, 2026, 10:12 AM</span>
                    <div class="tf-p-bubble">Keys and fobs are inside the lockbox.</div>
                  </div>
                  <div class="tf-p-msg" data-side="in">
                    <span class="tf-p-meta"><b>Hannah Patel</b> &middot; Oct 30, 2026, 11:42 AM</span>
                    <div class="tf-p-bubble">Walkthrough complete — full $2,400 deposit refunded.</div>
                  </div>
                  <div class="tf-p-msg" data-side="out">
                    <span class="tf-p-meta"><b>Alex</b> &middot; Oct 30, 2026, 11:45 AM</span>
                    <div class="tf-p-bubble">Thank you! Received the bank confirmation email.</div>
                  </div>
                </div>
              </div>

              <!-- Middle Sheet 2: Numbered Legal Transcript -->
              <div class="paper-page" data-n="2" aria-hidden="true">
                <div class="tf-paper-inner">
                  <div class="tf-p-head">
                    <p><b>LEGAL TRANSCRIPT &middot; EXHIBIT A</b></p>
                    <p>Hannah Patel &middot; Unit 4B Move-Out</p>
                    <p class="tf-p-gen"><span class="tf-p-brand">BATES #0001</span> &middot; Local SHA&#8209;256</p>
                  </div>
                  <div class="tf-tr-list">
                    <div class="tf-tr-row">
                      <div class="tf-tr-top"><b>#001 Alex</b><span>Sep 18, 9:30 AM</span></div>
                      <p class="tf-tr-text">Sending 30-day notice for Unit 4B — move-out October 30.</p>
                    </div>
                    <div class="tf-tr-row">
                      <div class="tf-tr-top"><b>#002 Hannah Patel</b><span>Sep 18, 9:44 AM</span></div>
                      <p class="tf-tr-text">Received! Final walkthrough confirmed Oct 30 at 10:00 AM.</p>
                    </div>
                    <div class="tf-tr-row is-redacted">
                      <div class="tf-tr-top"><b>#003 Alex</b><span>Oct 14, 2:19 PM</span></div>
                      <p class="tf-tr-text">Account <span class="mask-bar">•••• 4821</span> &middot; Phone <span class="mask-bar">(415) 555-0194</span></p>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Front Hero Sheet 1: Print-Scale Chat Bubble PDF with Real Inline Photo -->
              <div class="paper-page" data-n="1">
                <div class="tf-paper-inner">
                  <div class="tf-p-head">
                    <p><b>Messages exported from: Alex</b></p>
                    <p>With: Hannah Patel (+1 415-555-0194)</p>
                    <p class="tf-p-gen">PDF generated on Dec 18, 2026 using <span class="tf-p-brand">TextFolio for iPhone</span></p>
                  </div>
                  <div class="tf-p-day">Friday, September 18, 2026</div>
                  <div class="tf-p-msg" data-side="out">
                    <span class="tf-p-meta"><b>Alex</b> &middot; Sep 18, 2026, 9:30 AM</span>
                    <div class="tf-p-bubble">Hi Hannah, sending my 30-day notice for Unit 4B — move-out date is October 30.</div>
                  </div>
                  <div class="tf-p-msg" data-side="in">
                    <span class="tf-p-meta"><b>Hannah Patel</b> &middot; Sep 18, 2026, 9:44 AM</span>
                    <div class="tf-p-bubble">Received, Alex! Let&rsquo;s schedule the final walkthrough for Oct 30 at 10:00 AM.</div>
                  </div>
                  <div class="tf-p-day">Friday, October 30, 2026</div>
                  <div class="tf-p-msg" data-side="out">
                    <span class="tf-p-meta"><b>Alex</b> &middot; Oct 30, 2026, 9:58 AM</span>
                    <img class="tf-p-photo" src="/assets/demo-photo.jpg" alt="Empty cleaned apartment photo embedded inside exported iMessage PDF" width="250" height="156" loading="eager">
                    <div class="tf-p-bubble">Unit 4B is empty and professionally cleaned. Keys are in the lockbox.</div>
                  </div>
                  <div class="tf-p-msg" data-side="in">
                    <span class="tf-p-meta"><b>Hannah Patel</b> &middot; Oct 30, 2026, 11:42 AM</span>
                    <div class="tf-p-bubble">Walkthrough passed — refunding the full $2,400 deposit within 5 days.</div>
                  </div>
                  <div class="tf-p-foot">
                    <span class="tf-sha">SHA&#8209;256 &middot; 8F4A…C91E</span>
                    <span>Page 1 of 2</span>
                  </div>
                </div>
              </div>

              ${PDF_CORNER_SVG}
              <div class="pdf-fade-bottom" aria-hidden="true"></div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="trust-band" aria-label="Core privacy and platform highlights">
      <div class="container">
        <div class="trust-tiles">
          <div class="trust-tile">
            <div class="trust-badge-icon">${ICONS.shield}</div>
            <h3>Local-First Privacy</h3>
            <p>100% on-device modes &middot; No account or ad trackers</p>
          </div>
          <div class="trust-tile">
            <div class="trust-badge-icon">${ICONS.chat}</div>
            <h3>Direct on iPhone</h3>
            <p>iOS 26+ Apple Shortcut &middot; WhatsApp .zip &amp; media</p>
          </div>
          <div class="trust-tile">
            <div class="trust-badge-icon">${ICONS.doc}</div>
            <h3>Court &amp; Print Ready</h3>
            <p>US Letter / A4 &middot; Smart Redaction &middot; SHA&#8209;256</p>
          </div>
        </div>
      </div>
    </section>

    <section id="how-it-works" class="section">
      <div class="container">
        <div class="section-head">
          <h2>How it Works</h2>
          <p>Pick a conversation. TextFolio takes care of the rest.</p>
        </div>

        <div class="how-bento">
          <div class="bento-card tall">
            <div>
              <h3>Pick a conversation</h3>
              <p>Choose any chat source right on your iPhone — iMessage, WhatsApp, Instagram, Messenger, Telegram, and more.</p>
            </div>
            <div class="bento-phone-wrap">
              <div class="iphone-shell crop-bottom">
                <div class="iphone-inner">
                  <img src="/assets/ui-sources.jpg" alt="TextFolio Add Chat screen on iPhone showing iMessage, WhatsApp, Messenger, Instagram, Telegram, LINE, KakaoTalk, and WeChat" width="248" height="430" loading="lazy">
                </div>
              </div>
            </div>
          </div>

          <div class="bento-card">
            <div class="bento-art" aria-hidden="true">
              <div class="import-flow">
                <div class="flow-chip">${ICONS.chat}</div>
                <span class="flow-arrow">${ICONS.arrowRight}</span>
                <div class="flow-chip app-mid">
                  <img src="/assets/apple-touch-icon.png" alt="" width="64" height="64">
                </div>
                <span class="flow-arrow">${ICONS.arrowRight}</span>
                <div class="flow-chip">${ICONS.doc}</div>
              </div>
            </div>
            <h3>TextFolio imports it</h3>
            <p>Straight from iMessage (iOS 26+ Shortcut) or a WhatsApp <code>.zip</code> export: every message with timestamps and senders, in order.</p>
          </div>

          <div class="bento-card">
            <div class="bento-art" aria-hidden="true">
              <div class="doc-icons-row">
                <div class="doc-tile">
                  <div class="doc-lines"><span></span><span></span><span></span></div>
                  <span class="doc-ext pdf">PDF</span>
                </div>
                <div class="doc-tile">
                  <div class="doc-lines"><span></span><span></span><span></span></div>
                  <span class="doc-ext csv">CSV</span>
                </div>
                <div class="doc-tile">
                  <div class="doc-lines"><span></span><span></span><span></span></div>
                  <span class="doc-ext txt">TXT</span>
                </div>
                <div class="doc-tile">
                  <div class="doc-lines"><span></span><span></span><span></span></div>
                  <span class="doc-ext zip">ZIP</span>
                </div>
              </div>
            </div>
            <h3>Export as PDF or Excel</h3>
            <p>Download your messages as a formatted PDF for court, a CSV spreadsheet for sorting, plain text, long PNG, or print via AirPrint.</p>
          </div>
        </div>
      </div>
    </section>

    <section id="features" class="section">
      <div class="container">
        <div class="section-head">
          <h2>Everything you need</h2>
          <p>Turn your chats into data you can search, redact, back up, and print.</p>
        </div>

        <div class="grid-2">
          <div class="bento-card">
            <div class="bento-art">
              <div class="app-ribbon">
                <span class="app-pill-badge"><span class="app-dot" style="background:#34c759;"></span>iMessage &amp; SMS</span>
                <span class="app-pill-badge"><span class="app-dot" style="background:#25d366;"></span>WhatsApp</span>
                <span class="app-pill-badge"><span class="app-dot" style="background:#e1306c;"></span>Instagram</span>
                <span class="app-pill-badge"><span class="app-dot" style="background:#0084ff;"></span>Messenger</span>
                <span class="app-pill-badge"><span class="app-dot" style="background:#2aabee;"></span>Telegram</span>
                <span class="app-pill-badge"><span class="app-dot" style="background:#06c755;"></span>LINE</span>
                <span class="app-pill-badge"><span class="app-dot" style="background:#1e1e1e;"></span>WeChat &amp; More</span>
              </div>
            </div>
            <h3>Works with any app</h3>
            <p>Your conversations aren&rsquo;t stuck in one app. Export from iMessage, WhatsApp, Messenger, Instagram DMs, Telegram, Signal, and more.</p>
          </div>

          <div class="bento-card">
            <div class="bento-art">
              <div class="controls-preview" aria-label="TextFolio export privacy controls">
                <div class="ctrl-row">
                  <span>Bookmarked Only</span>
                  <span class="ios-switch off" aria-hidden="true"></span>
                </div>
                <div class="ctrl-row">
                  <span>Filter by Date Range</span>
                  <span class="ios-switch" aria-hidden="true"></span>
                </div>
                <div class="ctrl-row">
                  <span>Hide Names</span>
                  <span class="ios-switch off" aria-hidden="true"></span>
                </div>
                <div class="ctrl-row">
                  <span>Smart Redaction</span>
                  <span class="ios-switch" aria-hidden="true"></span>
                </div>
              </div>
            </div>
            <h3>Granular privacy &amp; date controls</h3>
            <p>Narrow multi-year threads to exact dates, export only bookmarked texts, hide names, or automatically redact phone numbers on-device.</p>
          </div>

          <div class="bento-card">
            <div class="bento-art">
              <div class="court-pills">
                <span class="court-pill">${ICONS.clock} Timestamps</span>
                <span class="court-pill">${ICONS.hash} Bates #0001</span>
                <span class="court-pill">${ICONS.eyeOff} Smart Redaction</span>
                <span class="court-pill">${ICONS.shield} Local SHA&#8209;256</span>
              </div>
            </div>
            <h3>Court-friendly exports</h3>
            <p>Get a clean, readable record with sender names, timestamps, message order, optional Bates numbers, and local SHA&#8209;256 verification.</p>
          </div>

          <div class="bento-card">
            <div class="bento-art">
              <div class="court-pills">
                <span class="court-pill">${ICONS.lock} Face ID Lock</span>
                <span class="court-pill">${ICONS.phone} 100% On-Device</span>
                <span class="court-pill">${ICONS.shield} Zero Trackers</span>
              </div>
            </div>
            <h3>Private by architecture</h3>
            <p>Stored inside iOS&rsquo;s hardware-encrypted sandbox (<code>FileProtectionType.complete</code>). Direct imports and Offline OCR stay on-device; optional AI Vision is strictly opt-in.</p>
          </div>
        </div>
      </div>
    </section>

    <section id="formats" class="section">
      <div class="container">
        <div class="section-head">
          <h2>See what you get</h2>
          <p>One chat. Every format ready to save, print, or share.</p>
        </div>

        <div class="grid-2">
          <div class="format-card">
            <div class="format-paper-stage">
              <div class="tf-paper-inner">
                <div class="tf-p-head">
                  <p><b>Messages exported from: Alex</b></p>
                  <p>With: Hannah Patel &middot; US Letter &middot; Color</p>
                </div>
                <div class="tf-p-day">Friday, September 18, 2026</div>
                <div class="tf-p-msg" data-side="out">
                  <span class="tf-p-meta"><b>Alex</b> &middot; Sep 18, 9:30 AM</span>
                  <div class="tf-p-bubble">Sending my 30-day notice for Unit 4B — move-out Oct 30.</div>
                </div>
                <div class="tf-p-msg" data-side="out">
                  <span class="tf-p-meta"><b>Alex</b> &middot; Oct 30, 9:58 AM</span>
                  <img class="tf-p-photo" src="/assets/demo-photo.jpg" alt="Inline photo inside Chat Bubbles PDF export" width="250" height="156" loading="lazy">
                </div>
                <div class="tf-p-msg" data-side="in">
                  <span class="tf-p-meta"><b>Hannah Patel</b> &middot; Oct 30, 11:42 AM</span>
                  <div class="tf-p-bubble">Walkthrough passed — full $2,400 deposit refunded.</div>
                </div>
              </div>
            </div>
            <h3>Chat bubbles</h3>
            <p>Photos appear right inside the chat with exact timestamps.</p>
          </div>

          <div class="format-card" id="transcript-sample">
            <div class="format-paper-stage">
              <div class="tf-paper-inner">
                <div class="tf-p-head">
                  <p><b>LEGAL TRANSCRIPT &middot; EXHIBIT A</b></p>
                  <p>Hannah Patel &middot; US Letter &middot; Local SHA&#8209;256</p>
                </div>
                <div class="tf-tr-list">
                  <div class="tf-tr-row">
                    <div class="tf-tr-top"><b>#001 Alex</b><span>Sep 18, 09:30 AM</span></div>
                    <p class="tf-tr-text">Sending 30-day notice for Unit 4B — move-out October 30.</p>
                  </div>
                  <div class="tf-tr-row">
                    <div class="tf-tr-top"><b>#002 Hannah Patel</b><span>Sep 18, 09:44 AM</span></div>
                    <p class="tf-tr-text">Received! Final walkthrough confirmed Oct 30 at 10:00 AM.</p>
                  </div>
                  <div class="tf-tr-row is-redacted">
                    <div class="tf-tr-top"><b>#003 Alex</b><span>Oct 14, 02:19 PM</span></div>
                    <p class="tf-tr-text">Account <span class="mask-bar">•••• 4821</span> &middot; Phone <span class="mask-bar">(415) 555-0194</span></p>
                  </div>
                  <div class="tf-tr-row">
                    <div class="tf-tr-top"><b>#004 Hannah Patel</b><span>Oct 30, 11:42 AM</span></div>
                    <p class="tf-tr-text">Passed inspection — full $2,400 deposit refunded.</p>
                  </div>
                </div>
                <div class="tf-p-foot">
                  <span class="tf-sha">SHA&#8209;256 &middot; 8F4A…C91E</span>
                  <span>BATES #0001</span>
                </div>
              </div>
            </div>
            <h3>Numbered transcript</h3>
            <p>Indexed entries, Bates numbers, and one-tap on-device redaction.</p>
            <button type="button" id="toggle-redaction-sample" class="format-action-btn" aria-pressed="true">
              ${ICONS.eyeOff}
              <span>Smart Redaction: On</span>
            </button>
          </div>
        </div>

        <div class="format-list-box">
          <div class="format-list-row">
            <div class="format-row-left">
              <div class="mini-doc-thumb" aria-hidden="true">
                <div class="doc-lines"><span></span><span></span></div>
                <span class="doc-ext txt">TXT</span>
              </div>
              <div>
                <h4>Plain text</h4>
                <p>Date, time, and sender on every message.</p>
              </div>
            </div>
            <span class="format-row-meta">.txt transcript</span>
          </div>

          <div class="format-list-row">
            <div class="format-row-left">
              <div class="mini-doc-thumb" aria-hidden="true">
                <div class="doc-lines"><span></span><span></span></div>
                <span class="doc-ext csv">CSV</span>
              </div>
              <div>
                <h4>Spreadsheet</h4>
                <p>One message per row — open cleanly in Excel or Apple Numbers.</p>
              </div>
            </div>
            <span class="format-row-meta">.csv spreadsheet</span>
          </div>

          <div class="format-list-row">
            <div class="format-row-left">
              <div class="mini-doc-thumb" aria-hidden="true">
                <div class="doc-lines"><span></span><span></span></div>
                <span class="doc-ext zip">ZIP</span>
              </div>
              <div>
                <h4>Evidence archive &amp; Long PNG</h4>
                <p>Full transcript, original media attachments, and a local SHA&#8209;256 checksum manifest.</p>
              </div>
            </div>
            <span class="format-row-meta">.zip + AirPrint</span>
          </div>
        </div>
      </div>
    </section>

    <section class="section-inverted">
      <div class="container">
        <div class="section-head">
          <h2>When the conversation matters</h2>
          <p>Turn important conversations into clear, organized records for court, custody cases, workplace issues, or your own files. No complicated desktop software required.</p>
        </div>

        <div class="cases-grid">
          <div class="case-card">
            <h3>Keep personal records</h3>
            <p>Preserve meaningful messages and photos from parents, partners, or loved ones as timeless PDFs before turning on <a href="/guides/save-text-messages-before-auto-delete">iPhone auto-delete</a>.</p>
          </div>

          <div class="case-card">
            <h3>Disputes and documentation</h3>
            <p>Organize conversations for landlord-tenant deposit disputes, contractor agreements, HR complaints, and other situations where a clear record matters.</p>
          </div>

          <div class="case-card full">
            <h3>Court and custody cases</h3>
            <p>Export conversations into clean PDFs for <a href="/guides/print-text-messages-for-court">court filings, custody hearings, mediation, or a meeting with your attorney</a>. TextFolio is a formatting utility, not a law firm — always keep your original device untouched.</p>
          </div>
        </div>

        <div class="case-checks">
          <div class="case-check-item">
            ${ICONS.checkBox}
            <p>Preserves sender names, timestamps, and message order</p>
          </div>
          <div class="case-check-item">
            ${ICONS.checkBox}
            <p>US Letter and A4 pagination ready to save, share, or AirPrint</p>
          </div>
          <div class="case-check-item">
            ${ICONS.checkBox}
            <p>Your chat data stays on your device. Export directly from your phone in minutes.</p>
          </div>
        </div>
      </div>
    </section>

    <section id="compare" class="section">
      <div class="container">
        <div class="section-head">
          <h2>How TextFolio compares</h2>
          <p>Every export method has trade-offs. Here is when TextFolio fits best — and when a desktop tool makes more sense.</p>
        </div>

        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Criteria</th>
                <th class="col-hi">TextFolio (iPhone)</th>
                <th>Desktop Tools (iMazing / TouchCopy)</th>
                <th>Manual Screenshots</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Requires Mac or Windows PC?</strong></td>
                <td class="col-hi"><span class="yes-mark">No</span> — runs straight on iPhone</td>
                <td>Yes + USB cable</td>
                <td>No</td>
              </tr>
              <tr>
                <td><strong>Requires full 100 GB+ backup?</strong></td>
                <td class="col-hi"><span class="yes-mark">No</span> — export 1 chat at a time</td>
                <td>Yes (full local backup)</td>
                <td>No</td>
              </tr>
              <tr>
                <td><strong>Timestamps &amp; pagination</strong></td>
                <td class="col-hi"><span class="yes-mark">Automatic</span></td>
                <td>Automatic</td>
                <td><span class="muted-mark">Manual / often cut off</span></td>
              </tr>
              <tr>
                <td><strong>Multi-app support</strong></td>
                <td class="col-hi"><span class="yes-mark">iMessage, WhatsApp, IG, Telegram &amp; more</span></td>
                <td>Mostly SMS/iMessage &amp; WhatsApp</td>
                <td>Manual per screen</td>
              </tr>
              <tr>
                <td><strong>Smart Redaction &amp; Bates</strong></td>
                <td class="col-hi"><span class="yes-mark">Built in on-device</span></td>
                <td>Varies by product</td>
                <td><span class="muted-mark">Manual editing</span></td>
              </tr>
              <tr>
                <td><strong>iOS version note</strong></td>
                <td class="col-hi">iOS 17+ (iOS 26+ for direct Messages Shortcut)</td>
                <td>Works on older iOS via PC</td>
                <td>Any iOS</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>

    <section id="pricing" class="section">
      <div class="container">
        <div class="section-head">
          <h2>Import &amp; preview free</h2>
          <p>Verify your imported conversation looks right on your iPhone first. Billed securely through Apple — cancel anytime in iOS Settings.</p>
        </div>

        <div class="pricing-grid">
          <div class="price-card">
            <div class="price-head">
              <span class="price-title">Free</span>
            </div>
            <div class="price-val">$0 <span>forever</span></div>
            <p class="price-sub">Import your real chats and inspect everything locally before paying.</p>
            <ul class="price-features">
              <li>${ICONS.check}<span>Import iMessage, WhatsApp, Instagram &amp; Messenger</span></li>
              <li>${ICONS.check}<span>Full local search, folders &amp; bookmarks</span></li>
              <li>${ICONS.check}<span>Verify exact timestamps &amp; layout preview</span></li>
              <li>${ICONS.check}<span>Face ID / Touch ID local app lock</span></li>
            </ul>
            <a class="btn btn-soft" style="width:100%;" href="${SITE.appStoreUrl}" target="_blank" rel="noopener">Download Free</a>
          </div>

          <div class="price-card">
            <div class="price-head">
              <span class="price-title">Weekly Pro</span>
            </div>
            <div class="price-val">$8.99 <span>/ week</span></div>
            <p class="price-sub">Best for a one-off court exhibit, move-out dispute, or quick archive.</p>
            <ul class="price-features">
              <li>${ICONS.check}<span>Unlimited PDFs (Bubble &amp; Legal Transcript)</span></li>
              <li>${ICONS.check}<span>CSV, TXT, Long PNG, ZIP &amp; AirPrint</span></li>
              <li>${ICONS.check}<span>Smart Redaction, Bates &amp; SHA&#8209;256</span></li>
              <li>${ICONS.check}<span>All chat apps including Telegram &amp; LINE</span></li>
            </ul>
            <a class="btn btn-soft" style="width:100%;" href="${SITE.appStoreUrl}" target="_blank" rel="noopener">Get on App Store</a>
          </div>

          <div class="price-card featured">
            <div class="price-head">
              <span class="price-title">Annual Pro</span>
              <span class="price-pill">Save 89%</span>
            </div>
            <div class="price-val">$49.99 <span>/ year</span></div>
            <p class="price-sub">Best value for ongoing legal records, compliance, and family archiving (~$0.96/wk).</p>
            <ul class="price-features">
              <li>${ICONS.check}<span>Everything in Weekly Pro, all year</span></li>
              <li>${ICONS.check}<span>Unlimited multi-year thread exports</span></li>
              <li>${ICONS.check}<span>New parsers &amp; PDF templates included</span></li>
              <li>${ICONS.check}<span>Restore purchases across your Apple devices</span></li>
            </ul>
            <a class="btn btn-hero" style="width:100%;" href="${SITE.appStoreUrl}" target="_blank" rel="noopener">Get on App Store</a>
          </div>
        </div>

        <p class="price-footnote">
          US App Store pricing shown; local currency prices appear inside the App Store. Subscriptions renew automatically unless canceled at least 24 hours before the end of the current period in iOS Settings &rarr; Subscriptions.
        </p>
      </div>
    </section>

    <section id="guides" class="section">
      <div class="container">
        <div class="section-head">
          <h2>Step-by-step export guides</h2>
          <p>Practical walkthroughs covering iMessage, WhatsApp, court formatting, desktop alternatives, and saving memories before auto-delete.</p>
        </div>

        <div class="guides-bento">
          ${guidesCards}
        </div>
      </div>
    </section>

    <section id="faq" class="section-faq">
      <div class="container">
        <div class="section-head">
          <h2>Frequently asked questions</h2>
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
        <p class="lead" style="max-width:640px;">Practical, honest walkthroughs for exporting iMessage, SMS, and WhatsApp chats to clean PDFs for court, backup, or family keepsakes.</p>
      </div>
    </section>

    <section class="section">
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
        <h1 style="margin:0 0 12px;font-size:40px;letter-spacing:-0.025em;">Page not found</h1>
        <p style="color:var(--muted);margin:0 0 28px;">That page doesn&rsquo;t exist or may have moved. Head back to TextFolio or browse our iPhone export guides.</p>
        <div class="btn-row center">
          <a class="btn btn-hero" href="/">Go to Homepage</a>
          <a class="btn btn-tint" href="/guides">Browse Guides</a>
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
