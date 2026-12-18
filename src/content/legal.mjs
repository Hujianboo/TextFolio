import { SITE, APPLE_SVG, escapeHtml } from "../layout.mjs";

export function getSupportPage() {
  const faqs = [
    {
      q: "Why does direct iMessage / SMS import ask to add an Apple Shortcut?",
      a: "iOS keeps Apple Messages strictly sandboxed from third-party apps for security. Starting in iOS 26, Apple Shortcuts provides official on-device Messages actions. TextFolio uses a signed Apple Shortcut to read your chosen conversation locally on your iPhone and pass it straight into TextFolio — no computer, cable, or cloud server required.",
    },
    {
      q: "Which iOS version do I need?",
      a: "TextFolio runs on iOS 17.0 and later (for WhatsApp, Instagram, Messenger, LINE, KakaoTalk, and screenshot/screen-recording imports). Direct on-device Apple Messages (iMessage/SMS) shortcut import requires iOS 26 or newer.",
    },
    {
      q: "How do I import a WhatsApp chat with photos?",
      a: "In WhatsApp, open the chat, tap the contact or group name at the top, tap Export Chat, choose Attach Media, and select TextFolio from the iOS Share Sheet (or Save to Files and import the .zip inside TextFolio).",
    },
    {
      q: "Can TextFolio recover permanently deleted text messages?",
      a: "No. TextFolio only exports messages that still exist on your device (or in your official chat export archives). It cannot recover permanently deleted messages.",
    },
    {
      q: "How do I cancel my subscription or request a refund?",
      a: "All subscriptions are billed and managed directly by Apple. To cancel anytime, open iPhone Settings > [Your Name] > Subscriptions > TextFolio > Cancel Subscription (deleting the app does not cancel a subscription). For refund requests, visit reportaproblem.apple.com.",
    },
    {
      q: "How do I restore my Pro purchase on a new iPhone?",
      a: "Make sure you are signed into the same Apple Account used for the original purchase, open TextFolio > Settings (or the Pro upgrade screen), and tap Restore Purchases.",
    },
  ];

  const schemas = [
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ];

  const body = `
    <section class="page-hero">
      <div class="prose-container">
        <div class="page-hero-top">
          <nav class="breadcrumb" aria-label="Breadcrumb">
            <a href="/">Home</a> <span>/</span> <span>Support</span>
          </nav>
        </div>
        <h1>TextFolio Support</h1>
        <p class="lead">Troubleshooting, subscription help, and direct email support from the developer.</p>
      </div>
    </section>

    <section class="prose">
      <div class="prose-container">
        <div class="grid-2" style="margin-bottom:36px;">
          <div class="card">
            <h3>Email Support</h3>
            <p style="margin-bottom:16px;">Questions about iMessage Shortcuts, WhatsApp exports, PDF formatting, or a bug? Email us directly and include your iOS version.</p>
            <a class="btn btn-primary" href="mailto:${SITE.supportEmail}?subject=TextFolio%20Support">Email ${SITE.supportEmail}</a>
          </div>
          <div class="card">
            <h3>Billing &amp; Subscriptions</h3>
            <p style="margin-bottom:16px;">Subscriptions and refunds are handled exclusively by Apple via your Apple Account.</p>
            <div class="btn-row" style="gap:10px;">
              <a class="btn btn-soft" href="https://apps.apple.com/account/subscriptions" target="_blank" rel="noopener">Manage Subscriptions</a>
              <a class="btn btn-soft" href="https://reportaproblem.apple.com" target="_blank" rel="noopener">Apple Refunds</a>
            </div>
          </div>
        </div>

        <div class="callout">
          <strong>Privacy tip:</strong> Please avoid emailing sensitive unredacted personal chats unless necessary to troubleshoot a specific bug. We typically reply within 1–2 business days.
        </div>

        <h2>Common Questions</h2>
        <div class="faq-list" style="margin:18px 0 40px;">
          ${faqs
            .map(
              (f) => `
            <details class="faq-item">
              <summary>${escapeHtml(f.q)}</summary>
              <p>${escapeHtml(f.a)}</p>
            </details>`
            )
            .join("")}
        </div>

        <h2>Helpful Export Guides</h2>
        <ul>
          <li><a href="/guides/export-imessage-to-pdf-without-computer">How to Export iMessage &amp; Text Messages to PDF Without a Computer</a></li>
          <li><a href="/guides/print-text-messages-for-court">How to Print Text Messages for Court (Timestamps &amp; Formatting Checklist)</a></li>
          <li><a href="/guides/export-whatsapp-chat-to-pdf-iphone">How to Export WhatsApp Chats with Photos to PDF on iPhone</a></li>
          <li><a href="/guides/save-text-messages-before-auto-delete">How to Save Important Texts Before Turning On Auto-Delete</a></li>
        </ul>

        <h2>Legal &amp; Privacy</h2>
        <ul>
          <li><a href="/privacy">Privacy Policy (English)</a> &middot; <a href="/zh/privacy">隐私政策（简体中文）</a></li>
          <li><a href="/terms">Terms of Service (English)</a> &middot; <a href="/zh/terms">使用条款（简体中文）</a></li>
        </ul>

        <div class="guide-cta-box">
          <div>
            <h3>Need the latest version of TextFolio?</h3>
            <p>Update on the App Store to get the newest iMessage Shortcut engine and WhatsApp media improvements.</p>
          </div>
          <a class="btn btn-primary" href="${SITE.appStoreUrl}" target="_blank" rel="noopener">
            ${APPLE_SVG}
            <span>Download for iPhone</span>
          </a>
        </div>
      </div>
    </section>
  `;

  return {
    title: "Support & FAQ | TextFolio",
    description:
      "Get help with TextFolio for iOS: iMessage Shortcut setup, WhatsApp ZIP import, subscription management, and direct developer support.",
    path: "/support",
    navActive: "support",
    schemas,
    body,
  };
}

export function getPrivacyPage() {
  const toc = [
    ["summary", "1. Plain-Language Summary"],
    ["on-device", "2. On-Device Processing"],
    ["ai-vision", "3. Optional AI Vision"],
    ["purchases", "4. Purchases & Subscriptions"],
    ["support", "5. Support Communications"],
    ["analytics", "6. Analytics & Tracking"],
    ["security", "7. Security & Storage"],
    ["retention", "8. Retention & Deletion"],
    ["rights", "9. Your Privacy Rights"],
    ["children", "10. Children's Privacy"],
    ["changes", "11. Changes to Policy"],
    ["contact", "12. Contact Us"],
  ];

  const body = `
    <section class="page-hero">
      <div class="container">
        <div class="page-hero-top">
          <nav class="breadcrumb" aria-label="Breadcrumb">
            <a href="/">Home</a> <span>/</span> <span>Privacy Policy</span>
          </nav>
          <div class="lang-switch" aria-label="Language switcher">
            <a href="/privacy" class="is-active" aria-current="page">English</a>
            <a href="/zh/privacy">简体中文</a>
          </div>
        </div>
        <h1>Privacy Policy</h1>
        <p class="lead" style="max-width:660px;">How WaveCave Software Development Studio handles information in the TextFolio iOS application (also listed on the App Store as <strong>Text Message Export: TextFolio</strong>).</p>
        <div class="article-meta">
          <span class="meta-pill">Effective Date: December 9, 2026</span>
          <span class="meta-pill">Last Updated: December 9, 2026</span>
          <span class="meta-pill">Developer: ${SITE.developer}</span>
        </div>
      </div>
    </section>

    <div class="container">
      <div class="legal-shell">
        <aside class="legal-toc" aria-label="On this page">
          <p class="legal-toc-title">On this page</p>
          <ol>
            ${toc.map(([id, label]) => `<li><a href="#${id}">${escapeHtml(label)}</a></li>`).join("")}
          </ol>
        </aside>

        <article class="prose">
          <p>This Privacy Policy explains how <strong>${SITE.developer}</strong> ("WaveCave," "we," "us," or "our") handles information in the <strong>TextFolio</strong> iOS application (the "App," also listed on the App Store as <strong>Text Message Export: TextFolio</strong>). Contact: <a href="mailto:${SITE.supportEmail}">${SITE.supportEmail}</a> &middot; Website: <a href="${SITE.url}">${SITE.url}</a>.</p>

          <h2 id="summary">1. Plain-Language Summary</h2>
          <p>TextFolio is designed with a <strong>local-first</strong> architecture to help you archive, organize, search, and export your own conversations (such as SMS/iMessage, WhatsApp, Instagram, and screenshots or screen recordings of other chat apps).</p>
          <ul>
            <li><strong>No Account Required:</strong> You do not need to create an account, sign in, or provide your name, email address, or phone number to use TextFolio.</li>
            <li><strong>Stored Locally on Your Device:</strong> Imported chats, attachments, screen recordings, folders, bookmarks, and exported files (PDF, CSV, TXT, ZIP, PNG) stay on your iPhone/iPad inside iOS&rsquo;s encrypted app sandbox.</li>
            <li><strong>100% On-Device Modes Available:</strong> Apple Messages import (via Apple Shortcuts), WhatsApp and Instagram official export parsing, Contacts matching, Face ID / Touch ID lock, chat statistics, PDF/ZIP/CSV rendering, and <strong>Offline OCR</strong> (powered by Apple Vision) run <strong>entirely on your device</strong> with no data sent to any server.</li>
            <li><strong>Optional Cloud AI Vision (Explicit Opt-In Only):</strong> Only if you explicitly consent and choose <strong>AI Vision</strong> mode to transcribe chat screenshots or screen recordings are the selected screenshots or locally extracted video keyframes transmitted over HTTPS to our stateless Cloudflare Worker relay and processed by <strong>Google&rsquo;s Gemini API</strong>. We do <strong>not</strong> store your images or chat messages on our servers.</li>
            <li><strong>No Tracking &amp; No Selling of Data:</strong> We do not sell your personal information, do not display third-party ads, and do not track you across other apps or websites.</li>
          </ul>

          <h2 id="on-device">2. Information Processed On-Device (Never Sent to Us)</h2>
          <p>Unless you explicitly enable the optional <strong>AI Vision</strong> extraction mode described in Section 3, the following data is processed strictly on your device and never transmitted to our servers:</p>
          <ol>
            <li><strong>Imported Chat Content &amp; Media:</strong> Messages, timestamps, sender names, reactions, and media attachments that you intentionally import via:
              <ul>
                <li>Apple Shortcuts / App Intents (Apple Messages / SMS / iMessage);</li>
                <li>iOS Share Sheet or Files picker (WhatsApp <code>.zip</code>/<code>.txt</code>, Instagram/Meta JSON <code>.zip</code>);</li>
                <li>Photos Library picker (<code>PhotosPicker</code>) for screenshots or screen-recording videos;</li>
                <li>In-app screen recording via Apple ReplayKit (Broadcast Upload Extension).</li>
              </ul>
            </li>
            <li><strong>Contacts (Optional Local Matching):</strong> If you tap "Match Contacts" and grant Contacts permission, TextFolio queries Apple&rsquo;s on-device <code>Contacts</code> framework solely to match participant display names to phone numbers or email addresses for your local archive and PDF cover pages. Your Contacts database is never uploaded or shared with us or any third party.</li>
            <li><strong>Photos Library (Read &amp; Save):</strong>
              <ul>
                <li><em>Reading:</em> We use Apple&rsquo;s privacy-preserving <code>PhotosPicker</code> so TextFolio only receives the specific screenshots or videos you select.</li>
                <li><em>Writing:</em> If you export a conversation as a long screenshot image, we request permission to add that image to your Photos Library.</li>
              </ul>
            </li>
            <li><strong>Biometric Authentication (Face ID / Touch ID / Passcode):</strong> If you enable App Lock, authentication is handled entirely by Apple&rsquo;s <code>LocalAuthentication</code> framework. TextFolio only receives whether authentication succeeded and never accesses, collects, or stores your biometric templates or device passcode.</li>
            <li><strong>Local Notifications:</strong> Used solely on-device to notify you when a background import or screen recording finishes, or to coordinate local Apple Shortcuts automations you configure.</li>
            <li><strong>Exports &amp; Sharing:</strong> Generated PDFs, CSV/TXT files, ZIP evidence bundles, local SHA-256 checksum manifests, and long images remain on your device until you explicitly choose to share, print, or save them via the iOS Share Sheet or AirPrint.</li>
          </ol>

          <h2 id="ai-vision">3. Optional Cloud Processing: AI Vision Extraction</h2>
          <p>TextFolio offers two visual extraction engines for screenshots and screen recordings:</p>
          <ul>
            <li><strong>Offline OCR (Apple Vision):</strong> Runs 100% on your device; no network connection is required.</li>
            <li><strong>AI Vision (Optional Cloud Processing):</strong> Uses multimodal AI for higher accuracy on complex chat layouts, overlapping scroll frames, quoted replies, and media bounding boxes.</li>
          </ul>

          <h3>3.1 Explicit Consent Required</h3>
          <p>Before any screenshot or video frame leaves your device for <strong>AI Vision</strong>, TextFolio displays an in-app privacy notice asking for your explicit consent. You may decline and use <strong>Offline OCR</strong> instead, or switch back at any time in the import settings.</p>

          <h3>3.2 What Data Is Transmitted</h3>
          <p>When you initiate an <strong>AI Vision</strong> import:</p>
          <ol>
            <li>For screen recordings, your device first extracts and deduplicates representative keyframes locally (full raw video files are <strong>not</strong> uploaded).</li>
            <li>Selected screenshots or deduplicated JPEG keyframes — along with minimal technical parameters (<code>mode</code>, <code>scrollDirection</code>, optional layout <code>sourceHint</code> such as app layout type, reference local timestamp, <code>locale</code>, and model quality tier) — are transmitted over encrypted <strong>HTTPS (TLS)</strong> to our relay service hosted on <strong>Cloudflare Workers</strong> (Cloudflare, Inc.).</li>
            <li>Our Cloudflare Worker forwards the batch to the <strong>Google Gemini API</strong> (Google LLC) with <code>store: false</code> (stateless processing) to extract structured JSON message transcripts and media bounding coordinates.</li>
            <li>Cropping of visual media bubbles (photos/stickers) from your frames happens <strong>locally on your device</strong> using the returned coordinates.</li>
          </ol>

          <h3>3.3 Retention, Logs &amp; No Training</h3>
          <ul>
            <li><strong>TextFolio / Cloudflare Worker:</strong> Our Worker is stateless and does <strong>not</strong> write your screenshots, video frames, chat messages, sender names, or extracted transcripts to any database, bucket, or persistent storage (<code>Cache-Control: no-store</code>).</li>
            <li><strong>Operational Telemetry Logs:</strong> For reliability, abuse prevention, and error diagnostics, our Cloudflare Worker records limited <strong>non-content</strong> operational logs (request ID, timestamp, HTTP status, model name, frame count, extracted message count, detected layout type, processing duration, and standard edge network metadata such as IP address handled by Cloudflare&rsquo;s edge network). These logs do <strong>not</strong> contain your screenshots or message text.</li>
            <li><strong>Google Gemini API (Third-Party AI Processor):</strong> Requests are processed through the paid/commercial Gemini API tier with <code>store: false</code>. Under Google&rsquo;s Gemini API Additional Terms for paid services, Google does not use API inputs or outputs to train its models; however, Google may temporarily retain API traffic as described in its terms solely for abuse monitoring and legal compliance. Please review <a href="https://policies.google.com/privacy" target="_blank" rel="noopener">Google&rsquo;s Privacy Policy</a>, the <a href="https://ai.google.dev/gemini-api/terms" target="_blank" rel="noopener">Gemini API Additional Terms</a>, and <a href="https://www.cloudflare.com/privacypolicy/" target="_blank" rel="noopener">Cloudflare&rsquo;s Privacy Policy</a>.</li>
            <li><strong>Custom Self-Hosted Endpoint (Advanced Users):</strong> If you configure your own custom server endpoint in advanced settings, your frames are sent solely to the endpoint you specify under your own control.</li>
          </ul>

          <h2 id="purchases">4. Purchases &amp; Subscriptions</h2>
          <p>If you purchase an in-app subscription or one-time pass, all billing, payment processing, renewals, and refunds are handled exclusively by <strong>Apple Inc.</strong> through the App Store (StoreKit). TextFolio verifies Apple&rsquo;s signed transaction status on your device to unlock features. We do not collect, see, or store your credit card number, billing address, or Apple Account credentials. See <a href="https://www.apple.com/legal/privacy/" target="_blank" rel="noopener">Apple&rsquo;s Privacy Policy</a>.</p>

          <h2 id="support">5. Support Communications</h2>
          <p>If you voluntarily email us at <a href="mailto:${SITE.supportEmail}">${SITE.supportEmail}</a> for customer support, we receive your email address and any details or attachments you choose to include. We use that information solely to respond to your inquiry and resolve technical issues, and we delete support correspondence upon request or when no longer needed. Please avoid emailing sensitive unredacted personal chats unless necessary to troubleshoot a bug.</p>

          <h2 id="analytics">6. Analytics, Advertising &amp; Tracking</h2>
          <ul>
            <li>TextFolio does <strong>not</strong> integrate third-party advertising networks, data brokers, or cross-app tracking SDKs.</li>
            <li>We do <strong>not</strong> collect IDFA (Identifier for Advertisers) or track you across third-party apps or websites (<code>NSPrivacyTracking = false</code>).</li>
            <li>If you have opted into Apple&rsquo;s device-level "Share With App Developers" setting in iOS, Apple may provide us with anonymized, aggregated crash reports and App Store analytics through App Store Connect.</li>
          </ul>

          <h2 id="security">7. Data Security &amp; Storage</h2>
          <ul>
            <li><strong>Device Encryption:</strong> Imported transcripts and media files stored in TextFolio&rsquo;s local container and App Group are protected using iOS hardware-backed encryption (<code>FileProtectionType.complete</code>, protecting files when your device is locked).</li>
            <li><strong>App Lock:</strong> You can optionally require Face ID, Touch ID, Optic ID, or device passcode to open TextFolio, and TextFolio blurs its screen preview in the iOS App Switcher while locked.</li>
            <li><strong>iCloud / Device Backups:</strong> Depending on your iOS system backup settings (iCloud Backup or encrypted Finder/iTunes local backups), data stored in app containers may be backed up by Apple under your Apple Account settings. You can manage backup settings directly in iOS Settings.</li>
            <li><strong>In-Transit Encryption:</strong> All optional AI Vision requests use HTTPS/TLS encryption.</li>
          </ul>

          <h2 id="retention">8. Data Retention &amp; Your Controls (Deletion)</h2>
          <p>Because your chat archives live on your device, <strong>you are in full control</strong>:</p>
          <ul>
            <li><strong>Delete Individual Messages or Chats:</strong> Swipe to delete any conversation, or use batch selection to delete multiple conversations at once.</li>
            <li><strong>Clear Cached Screen Recordings:</strong> Go to <strong>Settings &rarr; Storage &rarr; Clear Cached Recordings</strong> to remove raw source screen recordings while keeping extracted chats.</li>
            <li><strong>Delete All Data:</strong> You can permanently erase all local conversations, attachments, folders, and settings at any time by deleting all chats inside the app or uninstalling TextFolio from your device.</li>
            <li><strong>Revoke Permissions:</strong> You can revoke Contacts, Photos, or Notifications permissions at any time in <strong>iOS Settings &rarr; TextFolio</strong>.</li>
          </ul>

          <h2 id="rights">9. Your Privacy Rights (GDPR, UK GDPR, CCPA/CPRA &amp; Other Regions)</h2>
          <p>Depending on where you live (including the European Economic Area, United Kingdom, Switzerland, California, and other US states), you may have rights to access, correct, delete, port, or restrict processing of your personal data, or withdraw consent:</p>
          <ul>
            <li><strong>On-Device Data:</strong> You can exercise access, correction, export (portability), and deletion directly inside TextFolio at any time.</li>
            <li><strong>AI Vision Consent:</strong> You may withdraw consent for cloud AI Vision at any time by switching to <strong>Offline OCR</strong> (legal basis under GDPR Art. 6(1)(a): your explicit consent; operational edge logs under Art. 6(1)(f): legitimate interest in service security and reliability).</li>
            <li><strong>No Sale / No Sharing for Cross-Context Behavioral Advertising (CCPA/CPRA):</strong> We do <strong>not</strong> sell your personal information and do <strong>not</strong> share it for cross-context behavioral advertising.</li>
            <li><strong>International Transfers:</strong> When you opt into AI Vision, data may be processed on Cloudflare and Google servers located outside your country of residence (including the United States) subject to those providers&rsquo; legal transfer mechanisms (such as Standard Contractual Clauses).</li>
            <li><strong>Contact &amp; Complaints:</strong> To make a privacy request (for example, regarding support emails you sent us), email <a href="mailto:${SITE.supportEmail}">${SITE.supportEmail}</a>. EEA/UK residents also have the right to lodge a complaint with their local supervisory authority.</li>
          </ul>

          <h2 id="children">10. Children&rsquo;s Privacy</h2>
          <p>TextFolio is not directed to children under 13 (or under 16 in the EEA/UK where required by law), and we do not knowingly collect personal information from children. If you believe a child has emailed us personal information, please contact <a href="mailto:${SITE.supportEmail}">${SITE.supportEmail}</a> and we will promptly delete it.</p>

          <h2 id="changes">11. Changes to This Privacy Policy</h2>
          <p>We may update this Privacy Policy from time to time to reflect feature updates, third-party processors, or legal requirements. When we make material changes, we will update the "Last Updated" date at the top of this policy and, where appropriate, notify you within the app.</p>

          <h2 id="contact">12. Contact Us</h2>
          <p>If you have any questions or requests regarding this Privacy Policy or how TextFolio handles your data, please contact:</p>
          <ul>
            <li><strong>Developer:</strong> ${SITE.developer}</li>
            <li><strong>Email:</strong> <a href="mailto:${SITE.supportEmail}">${SITE.supportEmail}</a></li>
            <li><strong>Website:</strong> <a href="${SITE.url}">${SITE.url}</a></li>
          </ul>
        </article>
      </div>
    </div>
  `;

  return {
    title: "Privacy Policy | TextFolio",
    description:
      "TextFolio Privacy Policy: local-first iOS chat exporter with no account required, no tracking, hardware sandbox encryption, and optional opt-in stateless AI Vision.",
    path: "/privacy",
    showFooterCta: false,
    body,
  };
}

export function getTermsPage() {
  const toc = [
    ["nature", "1. Nature of the Service"],
    ["disclaimer", "2. Legal & Evidentiary Disclaimer"],
    ["authorized-use", "3. Authorized Use"],
    ["accuracy", "4. OCR & AI Accuracy"],
    ["trademarks", "5. Third-Party Platforms"],
    ["billing", "6. Purchases & Subscriptions"],
    ["license", "7. License & IP"],
    ["acceptable-use", "8. Cloud Acceptable Use"],
    ["warranties", "9. Disclaimer of Warranties"],
    ["liability", "10. Limitation of Liability"],
    ["indemnification", "11. Indemnification"],
    ["apple", "12. Apple App Store Terms"],
    ["termination", "13. Termination"],
    ["governing-law", "14. Governing Law & Changes"],
    ["contact", "15. Contact Us"],
  ];

  const body = `
    <section class="page-hero">
      <div class="container">
        <div class="page-hero-top">
          <nav class="breadcrumb" aria-label="Breadcrumb">
            <a href="/">Home</a> <span>/</span> <span>Terms of Service</span>
          </nav>
          <div class="lang-switch" aria-label="Language switcher">
            <a href="/terms" class="is-active" aria-current="page">English</a>
            <a href="/zh/terms">简体中文</a>
          </div>
        </div>
        <h1>Terms of Service &amp; Use</h1>
        <p class="lead" style="max-width:660px;">Terms governing your download, installation, and use of the TextFolio iOS application (also listed on the App Store as <strong>Text Message Export: TextFolio</strong>).</p>
        <div class="article-meta">
          <span class="meta-pill">Effective Date: December 9, 2026</span>
          <span class="meta-pill">Last Updated: December 9, 2026</span>
          <span class="meta-pill">Developer: ${SITE.developer}</span>
        </div>
      </div>
    </section>

    <div class="container">
      <div class="legal-shell">
        <aside class="legal-toc" aria-label="On this page">
          <p class="legal-toc-title">On this page</p>
          <ol>
            ${toc.map(([id, label]) => `<li><a href="#${id}">${escapeHtml(label)}</a></li>`).join("")}
          </ol>
        </aside>

        <article class="prose">
          <p>These Terms of Service / Terms of Use ("Terms") govern your download, installation, access, and use of the <strong>TextFolio</strong> iOS application and any related services (collectively, the "App," also listed on the App Store as <strong>Text Message Export: TextFolio</strong>) provided by <strong>${SITE.developer}</strong> ("WaveCave," "we," "us," or "our"). By using the App, you agree to be bound by these Terms and our <a href="/privacy">Privacy Policy</a>. If you do not agree to these Terms, do not use the App. See also <a href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/" target="_blank" rel="noopener">Apple&rsquo;s Standard End User License Agreement</a>.</p>

          <h2 id="nature">1. Nature of the Service</h2>
          <p>TextFolio is a self-service software utility that allows you to import, organize, search, annotate, analyze, and export copies of chat conversations (for example, into PDF, CSV, TXT, PNG long-image, print, or ZIP archive formats) directly on your iPhone or iPad.</p>

          <h2 id="disclaimer">2. Important Legal &amp; Evidentiary Disclaimer</h2>
          <div class="callout warn">
            <strong>PLEASE READ THIS SECTION CAREFULLY.</strong> TextFolio is a formatting and archiving tool — not a law firm, attorney, court reporter, forensic examiner, e-discovery vendor, or notary public.
          </div>
          <ol>
            <li><strong>Not Legal Advice &amp; Not a Forensic Service:</strong> TextFolio and ${SITE.developer} are <strong>not</strong> a law firm, attorney, court reporter, e-discovery vendor, certified digital forensics examiner, or notary public. Nothing in the App, its templates, watermarks (e.g., <code>CONFIDENTIAL</code>), Bates/exhibit numbering, or documentation constitutes legal advice.</li>
            <li><strong>No Guarantee of Admissibility:</strong> We make <strong>no guarantee</strong> that any PDF, CSV, TXT, screenshot, or ZIP archive exported from TextFolio will be accepted or admitted as evidence by any court, judge, immigration authority (such as USCIS), arbitrator, employer, HR department, or government agency. Evidentiary admissibility depends on local rules of evidence, jurisdiction, and proper authentication (for example, witness testimony or sworn declarations).</li>
            <li><strong>Scope of SHA-256 Checksums &amp; Verification Manifests:</strong> Any SHA-256 cryptographic hash or verification manifest generated by TextFolio is computed <strong>locally on your device at the time of export</strong> solely to help detect whether an exported file was modified <em>after</em> export. Checksums and manifests do <strong>not</strong> independently certify the origin, completeness, or truthfulness of the underlying messages, nor do they detect manual edits made before export.</li>
            <li><strong>Preserve Original Records:</strong> TextFolio does not alter your original messaging apps, but you are solely responsible for preserving original devices, native backups, and unmodified source threads if you intend to rely on messages in legal, immigration, or compliance matters. Always consult a qualified attorney before submitting exported documents in legal proceedings.</li>
          </ol>

          <h2 id="authorized-use">3. Authorized Use &amp; User Responsibilities</h2>
          <p>You represent, warrant, and agree that:</p>
          <ol>
            <li><strong>Lawful Access:</strong> You will only import, copy, store, or export conversations that belong to you or that you are legally authorized to access and export. You will not use the App to access another person&rsquo;s private messages without authorization.</li>
            <li><strong>No Forgery or Misrepresentation:</strong> TextFolio includes convenience tools (such as fixing OCR typos, assigning sender labels, or anonymizing names for privacy). You must <strong>never</strong> use editing or formatting features to fabricate, falsify, alter, or misrepresent communications as genuine records in any legal, financial, workplace, or official proceeding.</li>
            <li><strong>Compliance with Laws:</strong> You are solely responsible for complying with all applicable privacy, data protection, wiretapping, recording-consent, copyright, and evidentiary laws in your jurisdiction, as well as the terms of any third-party messaging platforms you use.</li>
            <li><strong>Data Backup Responsibility:</strong> Because TextFolio stores archives locally on your device, we cannot recover conversations lost due to accidental deletion, device damage, loss, or app uninstallation. You are responsible for backing up important exports.</li>
          </ol>

          <h2 id="accuracy">4. OCR, AI Vision &amp; Parsing Accuracy</h2>
          <p>TextFolio supports multiple import methods (Apple Shortcuts, native third-party export files, on-device Apple Vision OCR, and optional cloud AI Vision). Because third-party messaging formats change frequently and visual recognition (OCR/AI) is probabilistic:</p>
          <ul>
            <li>Extracted text, timestamps, sender attributions, quoted replies, reactions, and cropped media may contain omissions, misreadings, or formatting discrepancies.</li>
            <li><strong>You are solely responsible for reviewing and verifying</strong> every imported and exported transcript against the original conversation before relying on, sharing, or submitting it.</li>
            <li>Optional cloud <strong>AI Vision</strong> depends on third-party infrastructure (Cloudflare and Google Gemini API) and network availability, and may be subject to reasonable fair-use rate or frame limits to protect service stability; we do not guarantee uninterrupted availability or specific response speeds.</li>
          </ul>

          <h2 id="trademarks">5. Third-Party Platforms &amp; Trademarks</h2>
          <p>TextFolio is an independent software utility and is <strong>not</strong> affiliated with, sponsored by, endorsed by, or officially connected to <strong>Apple Inc.</strong> (iMessage, Messages, Shortcuts), <strong>WhatsApp LLC / Meta Platforms, Inc.</strong> (WhatsApp, Instagram, Messenger), <strong>Tencent Holdings Ltd.</strong> (WeChat), <strong>Telegram FZ-LLC</strong>, <strong>OpenAI</strong> (ChatGPT), <strong>LY Corporation</strong> (LINE), or any other messaging or AI service provider. All third-party product names, logos, and trademarks are the property of their respective owners and are referenced solely for compatibility and identification.</p>
          <p>Third-party apps or operating systems (including iOS updates) may change export formats, Shortcuts actions, or screen layouts at any time, which may temporarily affect or disable certain import workflows.</p>

          <h2 id="billing">6. Purchases, Subscriptions &amp; Billing (Apple App Store)</h2>
          <p>TextFolio may offer optional paid features, including <strong>auto-renewable subscriptions</strong> (e.g., weekly or annual plans) and/or <strong>non-renewing passes or non-consumable one-time purchases</strong>, sold through Apple&rsquo;s In-App Purchase system. Exact plan names, durations, prices, currencies, renewal status, and any free trial terms are displayed by Apple before you confirm a purchase:</p>
          <ol>
            <li><strong>Payment:</strong> Payment is charged to your Apple Account upon confirmation of purchase.</li>
            <li><strong>Auto-Renewal (Subscriptions):</strong> If you purchase an auto-renewable subscription, it automatically renews at the end of each billing period at the then-current price unless you cancel at least <strong>24 hours before</strong> the end of the current period (or free trial period, if offered).</li>
            <li><strong>Free Trials:</strong> If a free trial is offered, any unused portion of the trial is forfeited when you purchase a subscription. Unless canceled at least 24 hours before the trial ends, the trial automatically converts into a paid subscription.</li>
            <li><strong>Managing &amp; Canceling:</strong> You can manage or cancel your subscription at any time in <strong>iOS Settings &rarr; [Your Name] &rarr; Subscriptions</strong>. Deleting the App does <strong>not</strong> cancel an active subscription.</li>
            <li><strong>One-Time Purchases &amp; Passes:</strong> Non-renewing passes or non-consumable one-time purchases (where offered) do not auto-renew.</li>
            <li><strong>Restore Purchases:</strong> Eligible purchases can be restored on devices signed into the same Apple Account via the "Restore Purchases" option in the App.</li>
            <li><strong>Refunds:</strong> All payments are processed by Apple. We cannot directly issue App Store refunds; refund requests must be submitted to Apple at <a href="https://reportaproblem.apple.com" target="_blank" rel="noopener">https://reportaproblem.apple.com</a> and are subject to Apple&rsquo;s refund policies.</li>
            <li><strong>Price Changes:</strong> We may modify subscription pricing or plan offerings prospectively in accordance with Apple App Store rules, with advance notice where required.</li>
          </ol>

          <h2 id="license">7. License &amp; Intellectual Property</h2>
          <p>Subject to your compliance with these Terms, we grant you a personal, limited, non-exclusive, non-transferable, revocable license to download and use TextFolio on Apple-branded devices that you own or control, solely as permitted by the Usage Rules set forth in the Apple Media Services Terms and Conditions.</p>
          <p>All rights, title, and interest in and to the App — including its code, user interface, visual design, PDF templates, trademarks, and documentation (excluding your own imported chat content) — belong exclusively to ${SITE.developer} or its licensors. You may not copy, modify, sell, rent, sublicense, reverse engineer, decompile, disassemble, distribute, resell, or attempt to extract source code from the App, except to the extent permitted by mandatory applicable law. You retain full ownership of all conversations and content you import into or export from TextFolio.</p>

          <h2 id="acceptable-use">8. Acceptable Use of Cloud Infrastructure</h2>
          <p>If you use optional <strong>AI Vision</strong> processing, you agree not to:</p>
          <ul>
            <li>Abuse, overload, scrape, or circumvent authentication or rate limits on our Cloudflare Worker backend;</li>
            <li>Upload unlawful content (including child sexual abuse material or malware) or attempt to probe, attack, or disrupt our services.</li>
          </ul>
          <p>We reserve the right to throttle, suspend, or block abusive traffic to protect service stability and comply with law.</p>

          <h2 id="warranties">9. Disclaimer of Warranties</h2>
          <p>TO THE MAXIMUM EXTENT PERMITTED BY APPLICABLE LAW, THE APP AND ALL RELATED SERVICES ARE PROVIDED <strong>"AS IS"</strong> AND <strong>"AS AVAILABLE,"</strong> WITHOUT WARRANTIES OF ANY KIND, WHETHER EXPRESS, IMPLIED, OR STATUTORY, INCLUDING IMPLIED WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, ACCURACY, QUIET ENJOYMENT, AND NON-INFRINGEMENT. WE DO NOT WARRANT THAT THE APP WILL BE ERROR-FREE, UNINTERRUPTED, OR COMPATIBLE WITH EVERY FUTURE OS OR THIRD-PARTY APP UPDATE.</p>

          <h2 id="liability">10. Limitation of Liability</h2>
          <p>TO THE MAXIMUM EXTENT PERMITTED BY APPLICABLE LAW, IN NO EVENT SHALL ${SITE.developer} OR ITS OWNERS, OFFICERS, EMPLOYEES, CONTRACTORS, AFFILIATES, OR SUPPLIERS BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, EXEMPLARY, OR PUNITIVE DAMAGES, OR FOR ANY LOSS OF DATA, LOSS OF EVIDENCE, ADVERSE LEGAL OUTCOMES, LOSS OF PROFITS, OR BUSINESS INTERRUPTION ARISING OUT OF OR RELATED TO YOUR USE OF OR INABILITY TO USE THE APP, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGES.</p>
          <p>TO THE MAXIMUM EXTENT PERMITTED BY APPLICABLE LAW, OUR TOTAL AGGREGATE LIABILITY FOR ANY CLAIMS ARISING OUT OF OR RELATING TO THESE TERMS OR THE APP SHALL NOT EXCEED THE GREATER OF: (A) THE TOTAL AMOUNT YOU ACTUALLY PAID FOR THE APP OR IN-APP PURCHASES DURING THE TWELVE (12) MONTHS IMMEDIATELY PRECEDING THE EVENT GIVING RISE TO THE CLAIM, OR (B) FIFTY U.S. DOLLARS (USD $50).</p>
          <p><em>Some jurisdictions do not allow certain warranty disclaimers or liability limitations; nothing in these Terms excludes or limits rights, warranties, or liabilities that cannot lawfully be excluded under mandatory consumer-protection law.</em></p>

          <h2 id="indemnification">11. Indemnification</h2>
          <p>To the maximum extent permitted by applicable law, you agree to defend, indemnify, and hold harmless ${SITE.developer} from any third-party claims, damages, losses, liabilities, and reasonable legal fees arising out of: (a) your unlawful import, alteration, or use of conversations; (b) your violation of these Terms or any applicable law or third-party rights (including privacy rights); or (c) any dispute involving documents you exported using the App.</p>

          <h2 id="apple">12. Apple App Store Terms (Mandatory Disclosures)</h2>
          <p>Because you obtained the App through Apple&rsquo;s App Store, you and ${SITE.developer} acknowledge and agree that:</p>
          <ol>
            <li>These Terms are concluded between you and ${SITE.developer} only, and <strong>not</strong> with Apple Inc. ("Apple"). ${SITE.developer}, not Apple, is solely responsible for the App and its content.</li>
            <li>Apple has no obligation whatsoever to furnish any maintenance or support services with respect to the App.</li>
            <li>In the event of any failure of the App to conform to any applicable warranty, you may notify Apple, and Apple will refund the purchase price (if any) for the App to you. To the maximum extent permitted by applicable law, Apple will have no other warranty obligation whatsoever with respect to the App.</li>
            <li>${SITE.developer}, not Apple, is responsible for addressing any claims by you or any third party relating to the App, including product liability claims, legal/regulatory compliance claims, or consumer protection/privacy claims.</li>
            <li>In the event of any third-party claim that the App infringes that third party&rsquo;s intellectual property rights, ${SITE.developer}, not Apple, is solely responsible for the investigation, defense, settlement, and discharge of any such claim.</li>
            <li>You represent and warrant that (i) you are not located in a region subject to a U.S. Government embargo or designated as a "terrorist supporting" region, and (ii) you are not listed on any U.S. Government list of prohibited or restricted parties.</li>
            <li><strong>Third-Party Beneficiary:</strong> Apple and Apple&rsquo;s subsidiaries are third-party beneficiaries of these Terms, and upon your acceptance of these Terms, Apple will have the right (and will be deemed to have accepted the right) to enforce these Terms against you as a third-party beneficiary thereof.</li>
          </ol>

          <h2 id="termination">13. Termination</h2>
          <p>These Terms remain effective until terminated. Your license terminates automatically if you fail to comply with these Terms. You may stop using the App and uninstall it at any time (remembering to cancel any active Apple subscription separately in iOS Settings). Sections 2, 3, 5, 7, 9, 10, 11, 12, and 14 survive termination.</p>

          <h2 id="governing-law">14. Governing Law &amp; Changes to Terms</h2>
          <p>These Terms are governed by applicable law, without limiting any mandatory consumer protections that apply where you live. Disputes arising from or relating to the App or these Terms will be handled by a court or other forum with jurisdiction under applicable law.</p>
          <p>We may update these Terms from time to time. The updated version will be published on this page with an updated effective date. Continued use of the App after the revised Terms take effect constitutes acceptance of the updated Terms.</p>

          <h2 id="contact">15. Contact Us</h2>
          <p>For support, questions, or legal notices regarding TextFolio, please contact:</p>
          <ul>
            <li><strong>Developer:</strong> ${SITE.developer}</li>
            <li><strong>Email:</strong> <a href="mailto:${SITE.supportEmail}">${SITE.supportEmail}</a></li>
            <li><strong>Website:</strong> <a href="${SITE.url}">${SITE.url}</a></li>
          </ul>
        </article>
      </div>
    </div>
  `;

  return {
    title: "Terms of Service & Use | TextFolio",
    description:
      "TextFolio Terms of Service: legal/evidentiary disclaimer, authorized use, Apple App Store subscription terms, mandatory disclosures, and trademark notices.",
    path: "/terms",
    showFooterCta: false,
    body,
  };
}

export function getPrivacyZhPage() {
  const toc = [
    ["zh-summary", "1. 核心摘要"],
    ["zh-on-device", "2. 本地处理信息"],
    ["zh-ai-vision", "3. 可选云端 AI 识别"],
    ["zh-purchases", "4. 内购与订阅"],
    ["zh-support", "5. 客服支持通信"],
    ["zh-analytics", "6. 数据统计与追踪"],
    ["zh-security", "7. 数据安全与保护"],
    ["zh-retention", "8. 数据留存与删除"],
    ["zh-rights", "9. 你的隐私权利"],
    ["zh-children", "10. 未成年人隐私"],
    ["zh-changes", "11. 隐私政策更新"],
    ["zh-contact", "12. 联系我们"],
  ];

  const body = `
    <section class="page-hero">
      <div class="container">
        <div class="page-hero-top">
          <nav class="breadcrumb" aria-label="Breadcrumb">
            <a href="/">首页</a> <span>/</span> <span>隐私政策</span>
          </nav>
          <div class="lang-switch" aria-label="Language switcher">
            <a href="/privacy">English</a>
            <a href="/zh/privacy" class="is-active" aria-current="page">简体中文</a>
          </div>
        </div>
        <h1>隐私政策 — TextFolio</h1>
        <p class="lead" style="max-width:660px;">TextFolio 采用本地优先（Local-First）架构，以下为你完整说明数据处理、权限使用及隐私权利。</p>
        <div class="article-meta">
          <span class="meta-pill">生效日期：2026年12月9日</span>
          <span class="meta-pill">最近更新：2026年12月9日</span>
          <span class="meta-pill">开发者：${SITE.developer}</span>
        </div>
      </div>
    </section>

    <div class="container">
      <div class="legal-shell">
        <aside class="legal-toc" aria-label="目录">
          <p class="legal-toc-title">本页目录</p>
          <ol>
            ${toc.map(([id, label]) => `<li><a href="#${id}">${escapeHtml(label)}</a></li>`).join("")}
          </ol>
        </aside>

        <article class="prose">
          <p><strong>开发者：</strong>${SITE.developer}（以下简称“我们”） &middot; <strong>联系邮箱：</strong><a href="mailto:${SITE.supportEmail}">${SITE.supportEmail}</a> &middot; <strong>官方网站：</strong><a href="${SITE.url}">${SITE.url}</a></p>

          <h2 id="zh-summary">1. 核心摘要（一目了然）</h2>
          <p>TextFolio 采用 <strong>本地优先（Local-First）</strong> 架构，帮助你归档、检索并导出自己的聊天记录（包括苹果「信息」/ SMS / iMessage、WhatsApp、Instagram，以及通过截图或录屏导入的其他应用对话）。</p>
          <ul>
            <li><strong>无需注册账号：</strong>无需创建账号、登录，也不需要向我们提供姓名、手机号或电子邮箱即可使用。</li>
            <li><strong>数据存储在你的设备本地：</strong>导入的聊天记录、媒体附件、录屏缓存、文件夹、书签及导出的文件（PDF / CSV / TXT / ZIP / 长图 PNG）均保存在你的 iPhone/iPad 的 iOS 加密沙盒内。</li>
            <li><strong>支持 100% 纯离线模式：</strong>苹果「信息」快捷指令导入、WhatsApp 与 Instagram 官方导出包解析、通讯录本地匹配、Face ID / Touch ID 应用锁、聊天数据统计、PDF/ZIP/CSV 生成以及 <strong>本地离线 OCR（Apple Vision）</strong> 均完全在设备端运行，数据不离开手机。</li>
            <li><strong>可选的云端「AI 智能识别」（仅在你明确同意后启用）：</strong>只有当你主动勾选并同意使用 <strong>AI 智能识别</strong> 模式解析聊天截图或录屏时，所选截图或本地抽帧去重后的关键帧才会通过 HTTPS 加密发送至我们的无状态 Cloudflare Worker 中转服务，并由 <strong>Google Gemini API</strong> 完成识别提取。我们不在服务器存储你的图片或聊天内容。</li>
            <li><strong>绝不追踪、绝不出售数据：</strong>我们不接入第三方广告或跨应用追踪 SDK，不出售你的个人信息。</li>
          </ul>

          <h2 id="zh-on-device">2. 仅在设备本地处理的信息（不会上传至服务器）</h2>
          <p>除非你主动同意并启用第 3 条所述的 <strong>AI 智能识别</strong> 模式，以下数据仅在你的设备本地处理，绝不会发送给我们或任何第三方：</p>
          <ol>
            <li><strong>导入的聊天记录与附件：</strong>你主动通过以下途径导入的消息文本、时间戳、发送方名称、回应及图片/音视频附件：
              <ul>
                <li>苹果「快捷指令」与 App Intents（Apple Messages / SMS / iMessage）；</li>
                <li>系统分享面板或「文件」选择器（WhatsApp <code>.zip</code>/<code>.txt</code>、Instagram / Meta JSON <code>.zip</code>）；</li>
                <li>系统照片选择器（<code>PhotosPicker</code>）中由你手动勾选的截图或录屏视频；</li>
                <li>应用内基于 Apple ReplayKit 的屏幕录制扩展（Broadcast Upload Extension）。</li>
              </ul>
            </li>
            <li><strong>通讯录（可选本地匹配）：</strong>仅当你主动点击「匹配通讯录」并授权后，TextFolio 会调用 iOS 本地 <code>Contacts</code> 框架按姓名匹配联系人手机号或邮箱，用于补全本地存档和导出封面信息。你的通讯录数据绝不会上传或分享。</li>
            <li><strong>照片图库（读取与保存）：</strong>
              <ul>
                <li><em>读取：</em>使用系统级 <code>PhotosPicker</code>，应用仅能读取你明确勾选的截图或视频。</li>
                <li><em>保存：</em>仅当你选择将聊天导出为长图保存至相册时，才会请求写入相册权限。</li>
              </ul>
            </li>
            <li><strong>生物识别锁（Face ID / Touch ID / 密码）：</strong>开启应用锁后，身份验证完全由 Apple <code>LocalAuthentication</code> 系统框架在本地完成，TextFolio 无法读取或存储你的生物特征信息或锁屏密码。</li>
            <li><strong>本地通知：</strong>仅用于在设备本地提醒你后台导入或录屏已完成，以及触发你本地配置的苹果「快捷指令」自动化流程。</li>
            <li><strong>导出与分享文件：</strong>生成的 PDF、CSV、TXT、ZIP 证据归档包、SHA-256 校验清单及长图均保存在本地，仅在你主动通过 iOS 系统分享面板或隔空打印（AirPrint）分发时才会离开应用。</li>
          </ol>

          <h2 id="zh-ai-vision">3. 可选云端处理：AI 智能识别（AI Vision）</h2>
          <p>针对截图与滚动录屏导入，TextFolio 提供两种引擎供你自由选择：</p>
          <ul>
            <li><strong>本地离线 OCR（Apple Vision）：</strong>100% 在本机离线完成，无需联网。</li>
            <li><strong>AI 智能识别（可选云端处理）：</strong>借助多模态 AI 提升复杂聊天气泡、长回复拼接、引用消息及图片裁剪框的识别准确率。</li>
          </ul>

          <h3>3.1 必须先获得你的明确同意</h3>
          <p>在任何截图或录屏画面通过网络发出之前，TextFolio 会在应用内弹出隐私说明并征求你的明确同意。你可以随时拒绝并改用 <strong>本地离线 OCR</strong>，也可随时在导入界面切回离线模式。</p>

          <h3>3.2 传输的数据内容与流程</h3>
          <p>当你主动发起 <strong>AI 智能识别</strong> 导入时：</p>
          <ol>
            <li>对于录屏视频，TextFolio 会先在你的 iPhone 本地提取并去重关键帧，<strong>不会上传完整原始视频文件</strong>。</li>
            <li>所选截图或去重后的 JPEG 关键帧，以及必要的技术参数（导入模式 <code>mode</code>、滚动方向 <code>scrollDirection</code>、可选的来源版式提示 <code>sourceHint</code>、参考本地时间、语言区域 <code>locale</code> 及模型档位），会通过 <strong>HTTPS (TLS)</strong> 加密发送至部署在 <strong>Cloudflare Workers</strong>（Cloudflare, Inc.）的无状态中转服务。</li>
            <li>中转服务随后以 <code>store: false</code>（无留存/无状态模式）调用 <strong>Google Gemini API</strong>（Google LLC），将画面提取为结构化聊天 JSON 及媒体区域坐标并返回你的设备。</li>
            <li>聊天中的图片/表情包裁切完全在你的设备本地完成。</li>
          </ol>

          <h3>3.3 存储期限与不用于训练说明</h3>
          <ul>
            <li><strong>TextFolio / Cloudflare Worker：</strong>我们的中转服务为无状态架构，<strong>不会</strong>将你的截图、关键帧、聊天正文或联系人姓名写入任何数据库、对象存储或持久缓存（<code>Cache-Control: no-store</code>）。</li>
            <li><strong>运维诊断日志：</strong>为保障服务稳定性、防止滥用和排查故障，Cloudflare Worker 会记录有限的<strong>非内容类</strong>运维日志（如请求 ID、时间戳、HTTP 状态码、模型名称、图片帧数、提取条数、识别到的版式类型、耗时，以及 Cloudflare 边缘网络处理的常规网络元数据如 IP 地址）。这些日志<strong>不包含</strong>你的图片画面或聊天正文。</li>
            <li><strong>第三方 AI 处理方（Google Gemini API）：</strong>我们通过付费商业版 Gemini API 并开启 <code>store: false</code> 调用识别服务。根据 Google 付费版 Gemini API 条款，Google 不会使用 API 输入或输出训练其模型；但 Google 可能依据其服务条款出于滥用监控和法律合规目的短暂留存 API 流量。你可查阅 <a href="https://policies.google.com/privacy" target="_blank" rel="noopener">Google 隐私政策</a>、<a href="https://ai.google.dev/gemini-api/terms" target="_blank" rel="noopener">Gemini API 服务条款</a> 及 <a href="https://www.cloudflare.com/privacypolicy/" target="_blank" rel="noopener">Cloudflare 隐私政策</a>。</li>
            <li><strong>自定义私有后端（高级设置）：</strong>如果你在高级设置中自行配置了自定义服务器地址，相关帧数据将仅发往你自行指定的服务器。</li>
          </ul>

          <h2 id="zh-purchases">4. 内购与订阅</h2>
          <p>如果你在应用内购买订阅或单次买断项目，所有扣款、支付处理、自动续费与退款均由 <strong>Apple Inc.</strong> 通过 App Store（StoreKit）直接完成。我们不会收集、查看或存储你的银行卡号、账单地址或 Apple 账户凭据。</p>

          <h2 id="zh-support">5. 客服支持通信</h2>
          <p>如果你主动发送邮件至 <a href="mailto:${SITE.supportEmail}">${SITE.supportEmail}</a> 联系我们获取技术支持，我们将收到你的邮箱地址及你在邮件中主动提供的信息或附件。我们仅将这些信息用于回复你的咨询与排查问题，并在不再需要或你要求删除时予以清除。请尽量避免通过邮件发送未脱敏的敏感聊天记录。</p>

          <h2 id="zh-analytics">6. 数据统计、广告与追踪</h2>
          <ul>
            <li>TextFolio <strong>不接入</strong>任何第三方广告网络、数据经纪商或跨应用追踪 SDK。</li>
            <li>我们<strong>不采集</strong>广告标识符（IDFA），也不会跨其他 App 或网站追踪你（<code>NSPrivacyTracking = false</code>）。</li>
            <li>如你在 iOS 系统设置中开启了「与 App 开发者共享分析」，Apple 可能会通过 App Store Connect 向我们提供匿名的聚合崩溃日志与商店统计数据。</li>
          </ul>

          <h2 id="zh-security">7. 数据安全与存储保护</h2>
          <ul>
            <li><strong>设备级加密：</strong>保存在 TextFolio 本地容器及 App Group 中的聊天记录与附件均启用了 iOS 硬件级完整文件保护（<code>FileProtectionType.complete</code>，锁屏状态下加密保护）。</li>
            <li><strong>应用隐私锁：</strong>你可开启 Face ID / Touch ID / 设备密码锁，且锁定状态下在多任务切换界面会自动模糊遮罩内容。</li>
            <li><strong>iCloud / 本机备份：</strong>根据你的 iOS 系统备份设置（iCloud 备份或电脑加密备份），应用沙盒数据可能会随设备整机备份至你的个人 Apple 账户空间，你可在 iOS 系统设置中自行管理。</li>
            <li><strong>传输加密：</strong>所有可选的 AI 智能识别请求均使用 HTTPS/TLS 加密传输。</li>
          </ul>

          <h2 id="zh-retention">8. 数据留存与你的控制权（随时删除）</h2>
          <p>由于聊天记录存储在你的设备本地，你拥有完全控制权：</p>
          <ul>
            <li><strong>删除单条或单个聊天：</strong>在聊天列表左滑删除，或使用多选功能批量删除。</li>
            <li><strong>清理录屏缓存：</strong>前往 <strong>设置 &rarr; 存储空间 &rarr; 清理缓存录屏</strong>，可在保留已提取文字的前提下删除原始录屏文件。</li>
            <li><strong>彻底清除全部数据：</strong>你可随时在应用内删除全部聊天，或直接卸载 TextFolio，以永久清除本地存储的所有记录、附件与设置。</li>
            <li><strong>撤回系统权限：</strong>你可随时前往 <strong>iOS 设置 &rarr; TextFolio</strong> 关闭通讯录、照片或通知权限。</li>
          </ul>

          <h2 id="zh-rights">9. 你的隐私权利（GDPR / CCPA 等适用地区）</h2>
          <p>根据你所在地区的适用法律（包括欧洲经济区、英国、瑞士、美国加州及其他州）：</p>
          <ul>
            <li>你可以随时在应用内直接行使访问、更正、导出（可携带权）及删除本地数据的权利。</li>
            <li>你可以随时切换回 <strong>本地离线 OCR</strong> 以撤回对云端 AI 识别的授权。</li>
            <li>我们<strong>不出售</strong>个人信息，也<strong>不共享</strong>个人信息用于跨上下文行为广告（CCPA/CPRA）。</li>
            <li>当你主动使用云端 AI 智能识别时，数据可能经由 Cloudflare 与 Google 位于你所在国家/地区以外（包括美国）的服务器进行处理，并受其合规传输机制保护。</li>
            <li>如你对曾经发送给我们的客服邮件有任何查询或删除请求，请联系 <a href="mailto:${SITE.supportEmail}">${SITE.supportEmail}</a>。</li>
          </ul>

          <h2 id="zh-children">10. 未成年人隐私</h2>
          <p>TextFolio 不面向 13 周岁以下（或在欧盟/英国等法律要求下为 16 周岁以下）的未成年人，我们不会有意收集未成年人的个人信息。如你认为未成年人曾向我们发送个人信息，请联系 <a href="mailto:${SITE.supportEmail}">${SITE.supportEmail}</a>，我们将及时删除。</p>

          <h2 id="zh-changes">11. 隐私政策的更新</h2>
          <p>我们可能因功能迭代或法律变化不定期更新本隐私政策。发生重大变更时，我们会更新顶部的「最近更新」日期，并在必要时于应用内向你提示。</p>

          <h2 id="zh-contact">12. 联系我们</h2>
          <p>如对本隐私政策或数据处理方式有任何疑问或请求，请联系：</p>
          <ul>
            <li><strong>开发者：</strong>${SITE.developer}</li>
            <li><strong>联系邮箱：</strong><a href="mailto:${SITE.supportEmail}">${SITE.supportEmail}</a></li>
            <li><strong>官方网站：</strong><a href="${SITE.url}">${SITE.url}</a></li>
          </ul>
        </article>
      </div>
    </div>
  `;

  return {
    title: "隐私政策 | TextFolio",
    description:
      "TextFolio 隐私政策：本地优先的 iOS 聊天记录导出工具，无需注册账号，不追踪广告数据，支持本地离线 OCR 与可选无状态云端 AI 识别。",
    path: "/zh/privacy",
    lang: "zh-CN",
    showFooterCta: false,
    body,
  };
}

export function getTermsZhPage() {
  const toc = [
    ["zh-nature", "1. 服务性质"],
    ["zh-disclaimer", "2. 法律与证据免责声明"],
    ["zh-authorized", "3. 合法授权与用户责任"],
    ["zh-accuracy", "4. 识别与解析准确性"],
    ["zh-trademarks", "5. 第三方平台与商标"],
    ["zh-billing", "6. 内购、订阅与退款"],
    ["zh-license", "7. 许可授权与知识产权"],
    ["zh-cloud", "8. 云服务合理使用"],
    ["zh-warranty", "9. 免责声明"],
    ["zh-liability", "10. 责任限制"],
    ["zh-indemnity", "11. 赔偿责任"],
    ["zh-apple", "12. Apple 强制披露条款"],
    ["zh-termination", "13. 终止"],
    ["zh-law", "14. 适用法律与变更"],
    ["zh-contact", "15. 联系我们"],
  ];

  const body = `
    <section class="page-hero">
      <div class="container">
        <div class="page-hero-top">
          <nav class="breadcrumb" aria-label="Breadcrumb">
            <a href="/">首页</a> <span>/</span> <span>使用条款</span>
          </nav>
          <div class="lang-switch" aria-label="Language switcher">
            <a href="/terms">English</a>
            <a href="/zh/terms" class="is-active" aria-current="page">简体中文</a>
          </div>
        </div>
        <h1>使用条款（用户协议）— TextFolio</h1>
        <p class="lead" style="max-width:660px;">下载、安装或使用 TextFolio iOS 应用及相关服务的完整法律条款、证据免责声明与 Apple App Store 订阅说明。</p>
        <div class="article-meta">
          <span class="meta-pill">生效日期：2026年12月9日</span>
          <span class="meta-pill">最近更新：2026年12月9日</span>
          <span class="meta-pill">开发者：${SITE.developer}</span>
        </div>
      </div>
    </section>

    <div class="container">
      <div class="legal-shell">
        <aside class="legal-toc" aria-label="目录">
          <p class="legal-toc-title">本页目录</p>
          <ol>
            ${toc.map(([id, label]) => `<li><a href="#${id}">${escapeHtml(label)}</a></li>`).join("")}
          </ol>
        </aside>

        <article class="prose">
          <p>下载、安装、访问或使用 <strong>TextFolio</strong> iOS 应用及相关服务（合称“本应用”），即表示你同意受本《使用条款》（以下简称“本条款”）及我们的《<a href="/zh/privacy">隐私政策</a>》约束。如你不同意本条款，请勿使用本应用。另请查阅 <a href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/" target="_blank" rel="noopener">Apple 标准最终用户许可协议（Standard EULA）</a>。</p>

          <h2 id="zh-nature">1. 服务性质</h2>
          <p>TextFolio 是一款自助式工具软件，帮助你在自己的设备上导入、整理、检索、标注、统计并导出聊天记录副本（支持 PDF、CSV、TXT、长图 PNG、直接打印及 ZIP 归档等格式）。</p>

          <h2 id="zh-disclaimer">2. 重要法律与证据免责声明</h2>
          <div class="callout warn">
            <strong>请仔细阅读本条款内容：</strong>TextFolio 是一款聊天记录排版与归档工具软件，并非律师事务所、法庭速记员、电子取证机构、司法鉴定机构或公证机构。
          </div>
          <ol>
            <li><strong>非法律意见，非司法鉴定机构：</strong>TextFolio 及 ${SITE.developer} <strong>不是</strong>律师事务所、执业律师、法庭速记员、电子取证机构、司法鉴定机构或公证机构。本应用内的任何功能、模板、机密水印（如 <code>CONFIDENTIAL</code>）、页码/证据编号（Bates / Exhibit）或说明文档均不构成法律意见。</li>
            <li><strong>不保证司法或官方采信：</strong>我们<strong>不保证</strong>通过 TextFolio 导出的 PDF、CSV、TXT、长图或 ZIP 压缩包一定会被任何法院、法官、移民机构（如 USCIS）、仲裁机构、雇主、人力资源部门或行政机关作为有效证据采信。电子聊天记录的证据效力取决于当地证据规则、审理机构的要求及规范的真实性举证程序（如原始载体核验、证人证言或宣誓声明等）。</li>
            <li><strong>SHA-256 校验码与验证清单的适用范围：</strong>本应用生成的 SHA-256 哈希指纹与校验清单仅在<strong>导出瞬间于你的设备本地计算生成</strong>，仅用于校验导出后的文件是否被后续篡改。它们<strong>不能</strong>独立证明原始聊天内容的来源、完整性或真实性，也无法识别导出前人为进行的任何修改。</li>
            <li><strong>务必保留原始载体与记录：</strong>TextFolio 不会修改原聊天软件内的对话，但若你计划将聊天记录用于诉讼、移民申请、劳动争议或合规审查，你应自行妥善保留原始手机设备、原始聊天软件记录及完整备份，并在提交前咨询执业律师。</li>
          </ol>

          <h2 id="zh-authorized">3. 合法授权与用户责任</h2>
          <p>你声明、保证并同意：</p>
          <ol>
            <li><strong>合法访问权：</strong>你仅导入、复制、存储或导出属于你本人或你已获得合法授权的聊天记录。严禁在未经授权的情况下使用本应用获取他人隐私通信内容。</li>
            <li><strong>严禁伪造或篡改证据：</strong>本应用提供部分纠错与便捷排版工具（如修正 OCR 错别字、指定发件人称谓或隐藏姓名以保护隐私）。你<strong>绝不得</strong>利用任何编辑或排版功能伪造、篡改聊天内容，或将修改后的文本冒充原始真实记录提交于任何司法、金融、职场或官方程序。</li>
            <li><strong>遵守适用法律：</strong>你应自行确保对本应用的使用符合你所在司法辖区的隐私保护、数据合规、通信录屏/录音同意规则、知识产权及证据法要求，并遵守相关第三方聊天平台的条款。</li>
            <li><strong>数据备份责任：</strong>由于聊天存档保存在你的设备本地，若因误删、设备损坏、丢失或卸载应用导致数据丢失，我们无法为你找回。请自行备份重要导出文件。</li>
          </ol>

          <h2 id="zh-accuracy">4. OCR、AI 智能识别与解析准确性声明</h2>
          <p>本应用支持多种导入方式（苹果「快捷指令」、第三方官方导出包、本地 Apple Vision OCR 及可选云端 AI 智能识别）。由于第三方聊天软件格式可能随时变动，且视觉识别（OCR/AI）本质上属于概率计算：</p>
          <ul>
            <li>识别提取的文字、时间戳、发送方归属、引用回复及媒体裁剪区域可能出现遗漏、错字或排版偏差。</li>
            <li><strong>在依赖、分享或正式提交任何导出文件前，你负有独立核对与校对原始聊天的全部责任。</strong></li>
            <li>可选云端 <strong>AI 智能识别</strong> 依赖第三方云基础设施（Cloudflare 与 Google Gemini API）及网络状况，我们不保证其永不中断或特定响应速度。</li>
          </ul>

          <h2 id="zh-trademarks">5. 第三方平台与商标声明</h2>
          <p>TextFolio 为独立开发的工具软件，与 <strong>Apple Inc.</strong>（iMessage、信息、快捷指令）、<strong>WhatsApp LLC / Meta Platforms, Inc.</strong>（WhatsApp、Instagram、Messenger）、<strong>腾讯（Tencent）</strong>（微信 WeChat）、<strong>Telegram FZ-LLC</strong>、<strong>OpenAI</strong>（ChatGPT）、<strong>LY Corporation</strong>（LINE）或其他任何即时通讯及 AI 服务商均<strong>无任何关联、赞助或官方授权关系</strong>。所有第三方名称、标识与商标均归其各自权利人所有，仅用于说明兼容性。</p>
          <p>若上述第三方应用或 iOS 系统更新导致其导出格式、快捷指令动作或界面布局变化，可能会暂时影响或导致部分导入方式不可用。</p>

          <h2 id="zh-billing">6. 应用内购买、自动续费订阅与退款（Apple App Store）</h2>
          <p>TextFolio 可能通过 Apple 应用内购买（In-App Purchase）提供付费功能，包括<strong>自动续费订阅</strong>（如按周/按年订阅）及/或<strong>非消耗型单次买断项目</strong>：</p>
          <ol>
            <li><strong>扣款方式：</strong>确认购买后，费用将直接从你的 Apple 账户扣除。</li>
            <li><strong>自动续费规则：</strong>若你购买自动续费订阅，除非你在当前订阅周期（或免费试用期）结束前至少 <strong>24 小时</strong>关闭自动续费，否则订阅将按当前公布价格自动续期。</li>
            <li><strong>免费试用（如提供）：</strong>若提供免费试用，你在试用期内购买正式订阅时，未使用的试用天数将自动失效；若未在试用结束前至少 24 小时取消，将自动转为付费订阅。</li>
            <li><strong>管理与取消订阅：</strong>你可随时前往 <strong>iOS「设置」&rarr; 点击顶部你的 Apple 账户 &rarr;「订阅」</strong> 管理或取消订阅。<strong>卸载本应用不会自动取消已生效的订阅。</strong></li>
            <li><strong>单次买断项目（如提供）：</strong>非消耗型单次买断权益不会自动续费。</li>
            <li><strong>恢复购买：</strong>登录同一 Apple 账户的设备可通过应用内「恢复购买」按钮恢复已购权益。</li>
            <li><strong>退款政策：</strong>所有交易均由 Apple 处理，开发者无法直接操作退款。如需退款，请前往 Apple 官方页面 <a href="https://reportaproblem.apple.com" target="_blank" rel="noopener">https://reportaproblem.apple.com</a> 提交申请，由 Apple 依据其退款规则审核处理。</li>
            <li><strong>价格调整：</strong>我们可能依据 Apple App Store 规则对后续订阅价格或套餐进行调整，并按要求提前通知。</li>
          </ol>

          <h2 id="zh-license">7. 许可授权与知识产权</h2>
          <p>在你遵守本条款的前提下，我们授予你一项有限的、非独占的、不可转让、可撤销的许可，允许你在你拥有或控制的 Apple 品牌设备上按照 Apple 媒体服务条款使用规则下载并使用 TextFolio。</p>
          <p>除你本人导入的聊天内容外，本应用及其代码、界面设计、PDF 模板、商标及文档的一切知识产权均归 ${SITE.developer} 或其许可方独家所有。除适用法律强制允许的情形外，你不得复制、修改、反向工程、反编译、分发或转售本应用。你对你导入和导出的聊天内容保留完整所有权。</p>

          <h2 id="zh-cloud">8. 云服务合理使用规范</h2>
          <p>使用可选 <strong>AI 智能识别</strong> 功能时，你同意不得：</p>
          <ul>
            <li>滥用、恶意刷量、抓取或试图绕过我们 Cloudflare Worker 后端的鉴权或速率限制；</li>
            <li>上传违法违规内容（包括违法涉未成年人内容或恶意载荷），或试图攻击、探测或干扰服务运行。</li>
          </ul>
          <p>我们保留对异常或滥用流量采取限流、暂停或封禁措施的权利。</p>

          <h2 id="zh-warranty">9. 免责声明</h2>
          <p>在适用法律允许的最大范围内，本应用及相关服务均按 <strong>“现状”（AS IS）</strong> 和 <strong>“现有可用状态”（AS AVAILABLE）</strong> 提供，不附带任何明示、默示或法定的保证，包括但不限于适销性、特定用途适用性、识别准确性、不受干扰或不侵权的默示保证。我们不保证本应用绝对无错误或永久兼容未来所有系统及第三方软件更新。</p>

          <h2 id="zh-liability">10. 责任限制</h2>
          <p>在适用法律允许的最大范围内，${SITE.developer} 及其关联方或供应商在任何情况下均不对因使用或无法使用本应用而导致的任何间接性、附带性、特殊性、惩罚性或后果性损害承担责任，包括但不限于数据丢失、证据灭失、不利诉讼或仲裁结果、利润损失或业务中断，即使此前已被告知可能发生此类损害。</p>
          <p>在适用法律允许的最大范围内，我们就本条款或本应用承担的全部累计赔偿责任不超过以下两者中的较高者：（A）引发索赔事件前十二（12）个月内你实际为本应用或应用内购支付的费用总额；或（B）50 美元（USD $50）。</p>
          <p><em>若你所在司法辖区法律不允许排除特定保证或限制特定责任，则上述限制将在法律允许的最大范围内适用。</em></p>

          <h2 id="zh-indemnity">11. 赔偿责任</h2>
          <p>在适用法律允许的最大范围内，因以下情形引发的任何第三方索赔、损失及合理律师费，你同意为 ${SITE.developer} 抗辩、赔偿并使其免受损害：（a）你未经授权导入、篡改或违法使用聊天记录；（b）你违反本条款、适用法律或侵犯第三方权利（包括隐私权）；或（c）涉及你通过本应用导出文件的任何争议。</p>

          <h2 id="zh-apple">12. Apple App Store 强制披露条款</h2>
          <p>鉴于你通过 Apple App Store 获取本应用，你与 ${SITE.developer} 确认并同意：</p>
          <ol>
            <li>本条款仅在你与 ${SITE.developer} 之间订立，<strong>并非</strong>与 Apple Inc.（“Apple”）订立。${SITE.developer}（而非 Apple）对本应用及其内容承担全部责任。</li>
            <li>Apple 没有任何义务就本应用提供维护或技术支持服务。</li>
            <li>如本应用不符合任何适用保证，你可通知 Apple，由 Apple 向你退还本应用的购买价格（如有）。在适用法律允许的最大范围内，Apple 对本应用不承担其他任何保证责任。</li>
            <li>${SITE.developer}（而非 Apple）负责处理你或任何第三方就本应用提出的索赔（包括产品责任、合规性或消费者保护/隐私索赔）。</li>
            <li>如发生第三方主张本应用侵犯其知识产权的索赔，由 ${SITE.developer}（而非 Apple）全权负责调查、抗辩、和解与履行。</li>
            <li>你保证：（i）你不位于受美国政府禁运或被指定为“支持恐怖主义”的地区；（ii）你未被列入任何美国政府禁止或限制名单。</li>
            <li><strong>第三方受益人：</strong>Apple 及其子公司为本条款的第三方受益人。一旦你接受本条款，Apple 即有权（并视为已接受该权利）作为第三方受益人向你强制执行本条款。</li>
          </ol>

          <h2 id="zh-termination">13. 终止</h2>
          <p>本条款持续有效直至终止。如你违反本条款，本许可自动终止。你可随时停止使用并卸载本应用（请记住需在 iOS「设置」中单独取消自动续费订阅）。第 2、3、5、7、9、10、11、12 及 14 条在终止后继续有效。</p>

          <h2 id="zh-law">14. 适用法律与条款变更</h2>
          <p>除你所在地区强制性消费者保护法另有规定外，本条款受适用法律管辖，且不限制你所在司法辖区的法定消费者权益；与本应用或本条款相关的争议将由具有管辖权的法院或法定机构处理。</p>
          <p>我们可能不定期更新本条款。修订生效后你继续使用本应用，即视为接受更新后的条款。</p>

          <h2 id="zh-contact">15. 联系我们</h2>
          <p>如需技术支持、提出建议或发送法律通知，请联系：</p>
          <ul>
            <li><strong>开发者：</strong>${SITE.developer}</li>
            <li><strong>联系邮箱：</strong><a href="mailto:${SITE.supportEmail}">${SITE.supportEmail}</a></li>
            <li><strong>官方网站：</strong><a href="${SITE.url}">${SITE.url}</a></li>
          </ul>
        </article>
      </div>
    </div>
  `;

  return {
    title: "使用条款（用户协议）| TextFolio",
    description:
      "TextFolio 使用条款：法律与证据免责声明、合法授权、OCR/AI 准确性说明、Apple App Store 订阅与退款规则及强制披露条款。",
    path: "/zh/terms",
    lang: "zh-CN",
    showFooterCta: false,
    body,
  };
}
