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
        <nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="/">Home</a> <span>/</span> <span>Support</span>
        </nav>
        <h1>TextFolio Support</h1>
        <p class="lead">Troubleshooting, subscription help, and direct email support from the developer.</p>
      </div>
    </section>

    <section class="prose">
      <div class="prose-container">
        <div class="grid-2" style="margin-bottom:36px;">
          <div class="card">
            <h3>Email Support</h3>
            <p style="margin-bottom:14px;">Questions about iMessage Shortcuts, WhatsApp exports, PDF formatting, or a bug? Email us directly and include your iOS version.</p>
            <a class="btn btn-primary" href="mailto:${SITE.supportEmail}?subject=TextFolio%20Support">Email ${SITE.supportEmail}</a>
          </div>
          <div class="card">
            <h3>Billing &amp; Subscriptions</h3>
            <p style="margin-bottom:14px;">Subscriptions and refunds are handled exclusively by Apple via your Apple Account.</p>
            <div class="btn-row">
              <a class="btn btn-secondary" href="https://apps.apple.com/account/subscriptions" target="_blank" rel="noopener">Manage Subscriptions</a>
              <a class="btn btn-secondary" href="https://reportaproblem.apple.com" target="_blank" rel="noopener">Apple Refunds</a>
            </div>
          </div>
        </div>

        <div class="callout">
          <strong>Privacy tip:</strong> Please avoid emailing sensitive unredacted personal chats unless necessary to troubleshoot a specific bug. We typically reply within 1–2 business days.
        </div>

        <h2>Common Questions</h2>
        <div class="faq-list" style="margin:18px 0 36px;">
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

        <div class="guide-cta-box">
          <div>
            <h3>Need the latest version of TextFolio?</h3>
            <p>Update on the App Store to get the newest iMessage Shortcut v8 engine and WhatsApp media improvements.</p>
          </div>
          <a class="btn btn-dark" href="${SITE.appStoreUrl}" target="_blank" rel="noopener">
            ${APPLE_SVG}
            <span>Open App Store</span>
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
  const body = `
    <section class="page-hero">
      <div class="prose-container">
        <nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="/">Home</a> <span>/</span> <span>Privacy Policy</span>
        </nav>
        <h1>Privacy Policy</h1>
        <p class="lead">Plain-language overview and full legal disclosures for TextFolio on iOS.</p>
        <div class="article-meta">
          <span>Effective Date: December 9, 2026</span>
          <span>&middot;</span>
          <span>Last Updated: ${SITE.updatedDisplay}</span>
          <span>&middot;</span>
          <span>Developer: ${SITE.developer}</span>
        </div>
      </div>
    </section>

    <article class="prose">
      <div class="prose-container">
        <h2>1. Plain-Language Summary</h2>
        <p>TextFolio is designed with a <strong>local-first</strong> architecture to help you archive, organize, search, and export your own conversations (such as SMS/iMessage, WhatsApp, Instagram, Messenger, Telegram, LINE, KakaoTalk, and screenshots or screen recordings of other chat apps).</p>
        <ul>
          <li><strong>No Account Required:</strong> You do not need to create an account, sign in, or provide your name, email address, or phone number to use TextFolio.</li>
          <li><strong>Stored Locally on Your Device:</strong> Imported chats, attachments, screen recordings, folders, bookmarks, and exported files (PDF, CSV, TXT, ZIP, PNG) stay on your iPhone/iPad inside iOS's encrypted app sandbox.</li>
          <li><strong>100% On-Device Modes Available:</strong> Apple Messages import (via Apple Shortcuts), WhatsApp and Instagram export parsing, Contacts matching, Face ID / Touch ID lock, chat statistics, PDF/ZIP/CSV rendering, and <strong>Offline OCR</strong> (powered by Apple Vision) run <strong>entirely on your device</strong> with no data sent to any server.</li>
          <li><strong>Optional Cloud AI Vision (Explicit Opt-In Only):</strong> Only if you explicitly consent and choose <strong>AI Vision</strong> mode to transcribe chat screenshots or screen recordings are the selected screenshots or locally extracted video keyframes transmitted over HTTPS to our stateless Cloudflare Worker relay and processed by <strong>Google's Gemini API</strong>. We do <strong>not</strong> store your images or chat messages on our servers.</li>
          <li><strong>No Tracking &amp; No Selling of Data:</strong> We do not sell your personal information, do not display third-party ads, and do not track you across other apps or websites.</li>
        </ul>

        <h2>2. Information Processed On-Device (Never Sent to Us)</h2>
        <p>Unless you explicitly enable the optional <strong>AI Vision</strong> extraction mode described in Section 3, the following data is processed strictly on your device and never transmitted to our servers:</p>
        <ol>
          <li><strong>Imported Chat Content &amp; Media:</strong> Messages, timestamps, sender names, reactions, and media attachments that you intentionally import via Apple Shortcuts / App Intents (Apple Messages / SMS / iMessage), iOS Share Sheet or Files picker (WhatsApp <code>.zip</code>/<code>.txt</code>, Instagram/Meta JSON <code>.zip</code>, LINE, KakaoTalk), Photos Library picker (<code>PhotosPicker</code>), or in-app screen recording via Apple ReplayKit.</li>
          <li><strong>Contacts (Optional Local Matching):</strong> If you tap "Match Contacts" and grant Contacts permission, TextFolio queries Apple's on-device <code>Contacts</code> framework solely to match participant display names to phone numbers or email addresses for your local archive and PDF cover pages. Your Contacts database is never uploaded or shared.</li>
          <li><strong>Photos Library (Read &amp; Save):</strong> For reading, we use Apple's privacy-preserving <code>PhotosPicker</code> so TextFolio only receives the specific screenshots or videos you select. For writing, if you export a conversation as a long screenshot image, we request permission to add that image to your Photos Library.</li>
          <li><strong>Biometric Authentication (Face ID / Touch ID / Passcode):</strong> Handled entirely by Apple's <code>LocalAuthentication</code> framework. TextFolio never accesses, collects, or stores biometric templates or your device passcode.</li>
          <li><strong>Local Notifications:</strong> Used solely on-device to notify you when a background import or screen recording finishes, or to coordinate local Apple Shortcuts automations you configure.</li>
          <li><strong>Exports &amp; Sharing:</strong> Generated PDFs, CSV/TXT files, ZIP archives, SHA-256 checksum manifests, and long images remain on your device until you explicitly choose to share, print, or save them via the iOS Share Sheet or AirPrint.</li>
        </ol>

        <h2>3. Optional Cloud Processing: AI Vision Extraction</h2>
        <p>TextFolio offers two visual extraction engines for screenshots and screen recordings:</p>
        <ul>
          <li><strong>Offline OCR (Apple Vision):</strong> Runs 100% on your device; no network connection is required.</li>
          <li><strong>AI Vision (Optional Cloud Processing):</strong> Uses multimodal AI for higher accuracy on complex chat layouts, overlapping scroll frames, replies, and media bounding boxes.</li>
        </ul>
        <h3>3.1 Explicit Consent Required</h3>
        <p>Before any screenshot or video frame leaves your device for <strong>AI Vision</strong>, TextFolio displays an in-app privacy notice asking for your explicit consent. You may decline and use <strong>Offline OCR</strong> instead, or switch back at any time in the import settings.</p>

        <h3>3.2 What Data Is Transmitted</h3>
        <ol>
          <li>For screen recordings, your device first extracts and deduplicates representative keyframes locally (full raw video files are <strong>not</strong> uploaded).</li>
          <li>Selected screenshots or deduplicated JPEG keyframes — along with minimal technical parameters (<code>mode</code>, <code>scrollDirection</code>, optional <code>sourceHint</code>, reference local timestamp, <code>locale</code>, and model quality tier) — are transmitted over encrypted <strong>HTTPS (TLS)</strong> to our relay service hosted on <strong>Cloudflare Workers</strong> (Cloudflare, Inc.).</li>
          <li>Our Cloudflare Worker forwards the batch to the <strong>Google Gemini API</strong> (Google LLC) with <code>store: false</code> (stateless processing) to extract structured JSON message transcripts and media bounding coordinates.</li>
          <li>Cropping of visual media bubbles (photos/stickers) from your frames happens <strong>locally on your device</strong> using the returned coordinates.</li>
        </ol>

        <h3>3.3 Retention &amp; No Training</h3>
        <ul>
          <li><strong>TextFolio / Cloudflare Worker:</strong> Our Worker is stateless and does <strong>not</strong> write your images, chat messages, sender names, or extracted transcripts to any database, bucket, or persistent storage (<code>Cache-Control: no-store</code>).</li>
          <li><strong>Operational Telemetry Logs:</strong> For reliability, abuse prevention, and error diagnostics, our Cloudflare Worker records limited <strong>non-content</strong> operational logs (request ID, timestamp, HTTP status, model name, frame count, extracted message count, detected layout type, processing duration, and standard edge network metadata). These logs do <strong>not</strong> contain your screenshots or message text.</li>
          <li><strong>Google Gemini API (Third-Party AI Processor):</strong> Requests are processed through the paid/commercial Gemini API tier with <code>store: false</code>. Under Google's Gemini API Additional Terms for paid services, Google does not use API inputs or outputs to train its models; however, Google may temporarily retain API traffic as described in its terms solely for abuse monitoring and legal compliance. Review <a href="https://policies.google.com/privacy" target="_blank" rel="noopener">Google's Privacy Policy</a>, <a href="https://ai.google.dev/gemini-api/terms" target="_blank" rel="noopener">Gemini API Terms</a>, and <a href="https://www.cloudflare.com/privacypolicy/" target="_blank" rel="noopener">Cloudflare's Privacy Policy</a>.</li>
        </ul>

        <h2>4. Purchases &amp; Subscriptions</h2>
        <p>All billing, payment processing, renewals, and refunds are handled exclusively by <strong>Apple Inc.</strong> through the App Store (StoreKit). We do not collect, see, or store your credit card number, billing address, or Apple Account credentials.</p>

        <h2>5. Support Communications</h2>
        <p>If you voluntarily email us at <a href="mailto:${SITE.supportEmail}">${SITE.supportEmail}</a> for customer support, we receive your email address and any details you choose to include solely to respond to your inquiry and resolve technical issues. We delete support correspondence upon request or when no longer needed.</p>

        <h2>6. Analytics, Advertising &amp; Tracking</h2>
        <ul>
          <li>TextFolio does <strong>not</strong> integrate third-party advertising networks, data brokers, or cross-app tracking SDKs.</li>
          <li>We do <strong>not</strong> collect IDFA (Identifier for Advertisers) or track you across third-party apps or websites (<code>NSPrivacyTracking = false</code>).</li>
          <li>If you have opted into Apple's device-level "Share With App Developers" setting in iOS, Apple may provide us with anonymized, aggregated crash reports and App Store analytics through App Store Connect.</li>
        </ul>

        <h2>7. Data Security &amp; Your Controls</h2>
        <ul>
          <li><strong>Device Encryption:</strong> Imported transcripts and media files stored in TextFolio's local container and App Group are protected using iOS hardware-backed encryption (<code>FileProtectionType.complete</code>).</li>
          <li><strong>App Lock:</strong> Optional Face ID, Touch ID, Optic ID, or passcode lock with App Switcher privacy blur.</li>
          <li><strong>Full Deletion Control:</strong> Delete any individual chat, clear cached screen recordings under <em>Settings &rarr; Storage</em>, or permanently erase all local data by deleting all chats or uninstalling TextFolio.</li>
        </ul>

        <h2>8. Your Privacy Rights (GDPR, UK GDPR, CCPA/CPRA &amp; Other Regions)</h2>
        <p>Depending on where you live (EEA, UK, Switzerland, California, and other US states), you may have rights to access, correct, delete, port, or restrict processing of your personal data, or withdraw consent. You can exercise access, correction, export, and deletion directly inside TextFolio at any time, withdraw AI Vision consent by switching to Offline OCR, or email <a href="mailto:${SITE.supportEmail}">${SITE.supportEmail}</a> for privacy requests.</p>

        <h2>9. Children's Privacy</h2>
        <p>TextFolio is not directed to children under 13 (or under 16 in the EEA/UK where required by law), and we do not knowingly collect personal information from children.</p>

        <h2>10. Contact Us</h2>
        <ul>
          <li><strong>Developer:</strong> ${SITE.developer}</li>
          <li><strong>Email:</strong> <a href="mailto:${SITE.supportEmail}">${SITE.supportEmail}</a></li>
          <li><strong>Website:</strong> <a href="${SITE.url}">${SITE.url}</a></li>
        </ul>
      </div>
    </article>
  `;

  return {
    title: "Privacy Policy | TextFolio",
    description:
      "TextFolio Privacy Policy: local-first iOS chat exporter with no account required, no tracking, and optional opt-in stateless AI Vision.",
    path: "/privacy",
    body,
  };
}

export function getTermsPage() {
  const body = `
    <section class="page-hero">
      <div class="prose-container">
        <nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="/">Home</a> <span>/</span> <span>Terms of Use</span>
        </nav>
        <h1>Terms of Use</h1>
        <p class="lead">Terms governing your use of the TextFolio iOS application and related services.</p>
        <div class="article-meta">
          <span>Effective Date: December 9, 2026</span>
          <span>&middot;</span>
          <span>Last Updated: ${SITE.updatedDisplay}</span>
          <span>&middot;</span>
          <span>Developer: ${SITE.developer}</span>
        </div>
      </div>
    </section>

    <article class="prose">
      <div class="prose-container">
        <p>By downloading, installing, accessing, or using the <strong>TextFolio</strong> iOS application or any related services (collectively, the "App"), you agree to be bound by these Terms of Use ("Terms") and our <a href="/privacy">Privacy Policy</a>. If you do not agree to these Terms, do not use the App.</p>

        <h2>1. Nature of the Service</h2>
        <p>TextFolio is a self-service software utility that allows you to import, organize, search, annotate, analyze, and export copies of chat conversations (for example, into PDF, CSV, TXT, PNG long-image, print, or ZIP archive formats) from your own device.</p>

        <h2>2. Important Legal &amp; Evidentiary Disclaimer</h2>
        <div class="callout warn">
          <strong>Please read carefully:</strong> TextFolio is a formatting and archive utility — not a law firm, court reporter, e-discovery vendor, certified digital forensics examiner, or notary public.
        </div>
        <ol>
          <li><strong>Not Legal Advice:</strong> Nothing in the App, its templates, watermarks (e.g., <code>CONFIDENTIAL</code>), Bates/exhibit numbering, or website documentation constitutes legal advice.</li>
          <li><strong>No Guarantee of Admissibility:</strong> We make <strong>no guarantee</strong> that any PDF, CSV, TXT, screenshot, or ZIP archive exported from TextFolio will be accepted or admitted as evidence by any court, judge, immigration authority (such as USCIS), arbitrator, employer, HR department, or government agency. Evidentiary admissibility depends on local rules of evidence, jurisdiction, and proper authentication.</li>
          <li><strong>Scope of SHA-256 Checksums &amp; Verification Manifests:</strong> Any SHA-256 cryptographic hash or verification manifest generated by TextFolio is computed <strong>locally on your device at the time of export</strong> solely to help detect whether an exported file was modified <em>after</em> export. Checksums and manifests do <strong>not</strong> independently certify the origin, completeness, or truthfulness of underlying messages, nor do they detect manual edits made before export.</li>
          <li><strong>Preserve Original Records:</strong> TextFolio does not alter your original messaging apps, but you are solely responsible for preserving original devices, native backups, and unmodified source threads if you intend to rely on messages in legal, immigration, or compliance matters. Always consult a qualified attorney before submitting exported documents in legal proceedings.</li>
        </ol>

        <h2>3. Authorized Use &amp; User Responsibilities</h2>
        <ol>
          <li><strong>Lawful Access:</strong> You will only import, copy, store, or export conversations that belong to you or that you are legally authorized to access and export.</li>
          <li><strong>No Forgery or Misrepresentation:</strong> TextFolio includes convenience tools (such as fixing OCR typos, assigning sender labels, or anonymizing names for privacy). You must <strong>never</strong> use editing or formatting features to fabricate, falsify, alter, or misrepresent communications as genuine records in any legal, financial, workplace, or official proceeding.</li>
          <li><strong>Compliance with Laws:</strong> You are solely responsible for complying with all applicable privacy, data protection, recording-consent, copyright, and evidentiary laws in your jurisdiction.</li>
          <li><strong>Data Backup Responsibility:</strong> Because TextFolio stores archives locally on your device, we cannot recover conversations lost due to accidental deletion, device damage, loss, or app uninstallation.</li>
        </ol>

        <h2>4. OCR, AI Vision &amp; Parsing Accuracy</h2>
        <p>Because third-party messaging formats change frequently and visual recognition (OCR/AI) is probabilistic, extracted text, timestamps, sender attributions, quotes, reactions, and cropped media may contain omissions or discrepancies. <strong>You are solely responsible for reviewing and verifying</strong> every imported and exported transcript against the original conversation before relying on, sharing, or submitting it.</p>

        <h2>5. Third-Party Platforms &amp; Trademarks</h2>
        <p>TextFolio is an independent software utility and is <strong>not</strong> affiliated with, sponsored by, endorsed by, or officially connected to Apple Inc. (iMessage, Messages, Shortcuts), WhatsApp LLC / Meta Platforms, Inc. (WhatsApp, Instagram, Messenger), Tencent Holdings Ltd. (WeChat), Telegram FZ-LLC, OpenAI (ChatGPT), LY Corporation (LINE), or any other messaging or AI service provider. All third-party product names and trademarks belong to their respective owners.</p>

        <h2>6. Purchases, Subscriptions &amp; Billing (Apple App Store)</h2>
        <ol>
          <li><strong>Payment:</strong> Charged to your Apple Account upon confirmation of purchase.</li>
          <li><strong>Auto-Renewal:</strong> Auto-renewable subscriptions (such as weekly or annual plans) renew automatically unless canceled at least <strong>24 hours before</strong> the end of the current billing period.</li>
          <li><strong>Free Trials:</strong> Where offered, unused trial portions are forfeited upon purchase and convert automatically unless canceled at least 24 hours before the trial ends.</li>
          <li><strong>Managing &amp; Canceling:</strong> Manage or cancel anytime in <strong>iOS Settings &rarr; [Your Name] &rarr; Subscriptions</strong>. Deleting the App does not cancel an active subscription.</li>
          <li><strong>Restore Purchases:</strong> Eligible purchases can be restored on devices signed into the same Apple Account via "Restore Purchases" in the App.</li>
          <li><strong>Refunds:</strong> All payments are processed by Apple. Submit refund requests directly to Apple at <a href="https://reportaproblem.apple.com" target="_blank" rel="noopener">reportaproblem.apple.com</a>.</li>
        </ol>

        <h2>7. License &amp; Intellectual Property</h2>
        <p>We grant you a limited, non-exclusive, non-transferable, revocable license to use TextFolio on Apple-branded devices you own or control in accordance with Apple Media Services Terms and Conditions. All rights in the App belong to ${SITE.developer}. You retain full ownership of all conversations and content you import into or export from TextFolio.</p>

        <h2>8. Disclaimer of Warranties &amp; Limitation of Liability</h2>
        <p>THE APP AND RELATED SERVICES ARE PROVIDED "AS IS" AND "AS AVAILABLE," WITHOUT WARRANTIES OF ANY KIND, EXPRESS OR IMPLIED. TO THE MAXIMUM EXTENT PERMITTED BY APPLICABLE LAW, ${SITE.developer.toUpperCase()} SHALL NOT BE LIABLE FOR INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES, LOSS OF DATA, LOSS OF EVIDENCE, OR ADVERSE LEGAL OUTCOMES. TOTAL AGGREGATE LIABILITY SHALL NOT EXCEED THE GREATER OF THE AMOUNT YOU ACTUALLY PAID FOR THE APP IN THE PRECEDING 12 MONTHS OR USD $50.</p>

        <h2>9. Apple App Store Terms (Mandatory Disclosures)</h2>
        <p>These Terms are concluded between you and ${SITE.developer} only, and not with Apple Inc. ("Apple"). Apple has no obligation to furnish maintenance or support services for the App. Apple and Apple's subsidiaries are third-party beneficiaries of these Terms and will have the right to enforce these Terms against you as a third-party beneficiary.</p>

        <h2>10. Contact Us</h2>
        <ul>
          <li><strong>Developer:</strong> ${SITE.developer}</li>
          <li><strong>Email:</strong> <a href="mailto:${SITE.supportEmail}">${SITE.supportEmail}</a></li>
          <li><strong>Website:</strong> <a href="${SITE.url}">${SITE.url}</a></li>
        </ul>
      </div>
    </article>
  `;

  return {
    title: "Terms of Use | TextFolio",
    description:
      "TextFolio Terms of Use: legal/evidentiary disclaimer, authorized use, Apple App Store subscription terms, and trademark notices.",
    path: "/terms",
    body,
  };
}
