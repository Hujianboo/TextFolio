import { SITE, APPLE_SVG, escapeHtml } from "../layout.mjs";

export const GUIDES = [
  {
    slug: "export-imessage-to-pdf-without-computer",
    tag: "iMessage & SMS",
    readTime: "4 min read",
    title: "How to Export iMessage & Text Messages to PDF on iPhone Without a Computer (2026)",
    shortTitle: "Export iMessage to PDF Without a Computer",
    description:
      "Step-by-step guide to exporting an entire iMessage or SMS thread directly to a timestamped PDF on your iPhone with no Mac, PC, or iTunes backup required.",
    lead:
      "You no longer need a Mac, USB cable, or a 100 GB local iPhone backup just to turn an iMessage thread into a readable PDF. Here is how direct on-iPhone export works in 2026, what iOS version it requires, and the honest trade-offs compared to Mac or desktop software.",
    howToSteps: [
      {
        name: "Install TextFolio on your iPhone",
        text: "Download TextFolio from the App Store on an iPhone running iOS 26 or newer for direct Apple Messages export.",
      },
      {
        name: "Add the built-in Apple Shortcut",
        text: "Open TextFolio, tap Add Chat, choose iMessage / Messages, and tap Add Shortcut to install the signed TextFolio shortcut into Apple's Shortcuts app.",
      },
      {
        name: "Choose your conversation and date range",
        text: "Select the contact or group chat you want to export and optionally narrow the date range (for example, the last 30 days, 12 months, or all messages).",
      },
      {
        name: "Import locally in batches",
        text: "Let the shortcut read your Messages thread locally in batches with text, timestamps, reactions, and attachments. Large multi-year threads import safely in 500-message chunks.",
      },
      {
        name: "Preview and export as PDF, CSV, or TXT",
        text: "Confirm sender names, choose Bubble or Legal Transcript PDF layout (US Letter or A4), toggle optional redaction or Bates numbering, and save, share, or print via AirPrint.",
      },
    ],
    faqs: [
      {
        q: "Can I really export iMessage to PDF without a Mac or PC?",
        a: "Yes. On iOS 26 and newer, Apple Shortcuts exposes local Messages actions that allow TextFolio to pull a single conversation straight on your iPhone without plugging into a computer or creating a full iTunes/Finder backup.",
      },
      {
        q: "What if my iPhone is on an older version of iOS (iOS 17–18)?",
        a: "Direct Apple Messages shortcut import requires iOS 26+. On older iOS versions, you can still use TextFolio's scroll-recording or overlapping screenshot import (with on-device Offline OCR or optional AI Vision), or use a computer-based tool like Mac Print-to-PDF or iMazing.",
      },
      {
        q: "Does exporting upload my iMessages to a server?",
        a: "No. Direct Apple Messages import via Shortcuts, PDF layout rendering, smart redaction, and SHA-256 export manifests all run 100% on your iPhone. Nothing is uploaded to a cloud server.",
      },
      {
        q: "Will exporting modify or delete my original text messages?",
        a: "No. TextFolio only reads a copy of your conversation into its local sandbox. Your original Apple Messages app and iCloud history remain completely untouched.",
      },
    ],
    bodyHtml: `
      <div class="callout good">
        <strong>Quick answer:</strong> If your iPhone is running <strong>iOS 26 or newer</strong>, you can export an entire iMessage or SMS conversation directly to PDF on your phone using <strong>TextFolio</strong> + Apple Shortcuts — no Mac, Windows PC, or full device backup required. Your messages stay on-device.
      </div>

      <h2>Why Apple still has no built-in "Export to PDF" button on iPhone</h2>
      <p>
        Apple's Messages app on iPhone still does not include a way to export or print a conversation. For years, people only had three painful options:
      </p>
      <ul>
        <li><strong>Taking dozens or hundreds of screenshots:</strong> Slow, easy to miss messages, cuts off timestamps unless you swipe left on every screen, and impossible to search as text.</li>
        <li><strong>Using a Mac (Messages &rarr; File &rarr; Print &rarr; Save as PDF):</strong> Free, but requires owning a Mac with Messages in iCloud enabled, and you have to manually scroll all the way to the top of the conversation so older texts load before printing (which often freezes on multi-year threads).</li>
        <li><strong>Windows/Mac backup extractors (iMazing, Decipher, TouchCopy):</strong> Reliable for huge full-device archives, but they require a computer, USB cable, and enough free hard drive space to run a full local iPhone backup first.</li>
      </ul>

      <h2>How direct on-iPhone export works (iOS 26+)</h2>
      <p>
        Starting with iOS 26, Apple's Shortcuts app added native actions to read conversations and messages locally on-device. TextFolio pairs a signed Apple Shortcut with a batching engine so you can export one specific conversation — whether it has 30 texts or 10,000+ — directly on your iPhone.
      </p>
      <ol>
        <li><strong>Install TextFolio</strong> from the App Store and tap <strong>Add Chat &rarr; iMessage / Messages</strong>.</li>
        <li><strong>Add the signed TextFolio Shortcut</strong> (one tap inside Apple's native Shortcuts sheet — no manual scripting).</li>
        <li><strong>Pick the exact contact or group chat</strong> and date range you need, so you do not have to back up your entire phone.</li>
        <li><strong>Batch import on-device:</strong> TextFolio pulls text, sender names, exact timestamps, Tapback reactions, and media attachments in safe 500-message batches.</li>
        <li><strong>Preview before you export:</strong> Inspect the conversation inside TextFolio, search or bookmark key messages, then export to <strong>PDF (US Letter or A4)</strong>, <strong>CSV</strong>, <strong>TXT</strong>, <strong>Long PNG</strong>, or print directly via <strong>AirPrint</strong>.</li>
      </ol>

      <div class="callout warn">
        <strong>Honest requirement note:</strong> Direct Apple Messages shortcut import requires <strong>iOS 26 or newer</strong>. If your iPhone is still on iOS 17 or 18, Apple does not expose Messages to Shortcuts; in that case, use TextFolio's WhatsApp/Instagram native importers, on-device screenshot/scroll capture, or a desktop backup tool until you update iOS.
      </div>

      <h2>What gets preserved in the exported PDF?</h2>
      <ul>
        <li><strong>Exact dates &amp; timestamps</strong> on messages (no manual left-swiping required)</li>
        <li><strong>Sender names</strong> and clear incoming/outgoing alignment (or numbered Legal Transcript view)</li>
        <li><strong>Inline photos &amp; media attachments</strong> (including downloading missing iCloud attachments when needed)</li>
        <li><strong>Optional privacy redaction</strong> to mask phone numbers, email addresses, or names locally before sharing</li>
        <li><strong>Optional Bates / exhibit page numbering</strong> and local SHA-256 checksum manifest for file integrity</li>
      </ul>

      <h2>When you should still use a computer instead</h2>
      <p>
        To be straightforward: if you need to archive <em>every</em> conversation across a 10-year iPhone history at once (tens of gigabytes of videos across dozens of contacts), a desktop tool connected over USB to a computer with a large SSD is still faster. If you want to export one or a few specific conversations cleanly from your phone in minutes without touching iTunes backups, TextFolio is built for that exact job.
      </p>
    `,
  },
  {
    slug: "print-text-messages-for-court",
    tag: "Legal & Court",
    readTime: "5 min read",
    title: "How to Print Text Messages for Court: Timestamps, Metadata & Formatting Checklist",
    shortTitle: "Print Text Messages for Court",
    description:
      "Practical checklist for exporting and printing iPhone text messages for small claims, family court, custody, or landlord-tenant disputes with timestamps, sender names, and page numbers.",
    lead:
      "Judges, attorneys, and mediators routinely reject messy piles of cropped phone screenshots. Here is what makes printed text message exhibits readable and organized — and how to produce clean PDFs straight from your iPhone.",
    faqs: [
      {
        q: "Why do courts and lawyers dislike standard iPhone screenshots?",
        a: "Raw screenshots often hide timestamps, show only a nickname instead of the real sender or phone number, cut messages in half across overlapping images, lack page numbers for easy citation during a hearing, and are difficult to review chronologically.",
      },
      {
        q: "Can TextFolio guarantee my exported PDF will be admitted in court?",
        a: "No software can guarantee admissibility. Admissibility depends on your local rules of evidence, jurisdiction, relevance, and proper authentication (such as witness testimony or a sworn declaration). TextFolio is a formatting and export utility, not a law firm or forensic lab — always keep your original device and consult an attorney.",
      },
      {
        q: "What does the SHA-256 checksum in TextFolio prove?",
        a: "TextFolio computes a SHA-256 hash locally at export time so you can later verify that the exported PDF or ZIP file has not been modified after export. It does not independently certify the original carrier record.",
      },
      {
        q: "Should I include every text from the past three years?",
        a: "Usually no. Legal practitioners generally advise filtering to the relevant date range while keeping enough surrounding context so statements are not taken out of context. TextFolio lets you filter by date range or bookmarked messages before exporting.",
      },
    ],
    bodyHtml: `
      <div class="callout warn">
        <strong>Legal disclaimer:</strong> This guide is general formatting information, not legal advice. TextFolio is a self-service export utility — not a law firm, court reporter, or certified digital forensics provider. Always confirm exhibit rules with your attorney or local court clerk and preserve your original device untouched.
      </div>

      <h2>What lawyers and judges actually look for in printed text messages</h2>
      <p>
        Whether you are preparing records for family law / custody, a landlord-tenant deposit dispute, small claims court, or an HR complaint, the goal is making a conversation effortless to verify and reference on the record.
      </p>
      <ul>
        <li><strong>Visible dates and exact timestamps:</strong> Every message block should clearly show the date and time it was sent — not vague relative labels like "Yesterday".</li>
        <li><strong>Unambiguous sender identification:</strong> Display full contact names (and phone numbers or emails on the cover sheet when matched from Contacts) rather than confusing cropped bubbles.</li>
        <li><strong>Continuous chronological order with context:</strong> Avoid cherry-picking single lines. Keep uninterrupted context across the relevant date window.</li>
        <li><strong>Page numbers &amp; exhibit/Bates labels:</strong> When a judge or opposing counsel says "turn to page 14, message #042," numbered transcripts save everyone time.</li>
        <li><strong>Readable attachments:</strong> Inline photos (such as move-out condition photos, receipts, or damaged property) should sit right next to the message that sent them.</li>
      </ul>

      <h2>Step-by-step: creating a court-ready PDF on your iPhone</h2>
      <ol>
        <li><strong>Import the original thread without altering it:</strong> Use TextFolio's direct iMessage/SMS import (iOS 26+) or WhatsApp official <code>.zip</code> export ("Attach Media"). Both run locally on your iPhone.</li>
        <li><strong>Filter to the relevant date range:</strong> Narrow multi-year threads down to the dates that actually matter to your dispute (or bookmark key messages) while keeping full context around them.</li>
        <li><strong>Choose the right PDF layout:</strong>
          <ul>
            <li><em>Bubble Layout:</em> Looks familiar like native iPhone Messages, great for visual readability and photos.</li>
            <li><em>Legal Transcript Layout:</em> Structured, numbered message rows with explicit sender labels, exact timestamps, optional Bates numbering (<code>BATES #0001</code>), and optional <code>CONFIDENTIAL</code> header.</li>
          </ul>
        </li>
        <li><strong>Redact unrelated sensitive data if required:</strong> Use on-device Smart Redaction to black out bank account numbers, SSNs, or unrelated third-party phone numbers before exporting.</li>
        <li><strong>Export US Letter PDF + verification bundle:</strong> Print directly via AirPrint or save the PDF (plus optional ZIP archive with original media files and local SHA-256 manifest) to Files to email to your attorney.</li>
      </ol>

      <h2>Pre-hearing checklist before you submit printed texts</h2>
      <ul>
        <li>Bring your original phone (charged) to the hearing in case the court asks to inspect the live Messages app to authenticate the printout.</li>
        <li>Keep unedited native backups of your device — never delete the original thread after exporting.</li>
        <li>Check whether your local courthouse prefers US Letter black-and-white printouts, color PDFs, or separate copies for the judge and opposing party.</li>
      </ul>
    `,
  },
  {
    slug: "export-whatsapp-chat-to-pdf-iphone",
    tag: "WhatsApp",
    readTime: "4 min read",
    title: "How to Export WhatsApp Chats with Photos & Media to PDF on iPhone",
    shortTitle: "Export WhatsApp Chats to PDF on iPhone",
    description:
      "Turn WhatsApp's built-in Export Chat .zip archive (including photos, stickers, and voice notes) into a clean, readable, printable PDF directly on your iPhone.",
    lead:
      "WhatsApp's built-in Export Chat feature outputs a raw .txt file inside a cluttered .zip folder of loose images. Here is how to turn that official WhatsApp export into a clean, visual PDF with inline photos directly on your iPhone.",
    howToSteps: [
      {
        name: "Open the chat in WhatsApp on iPhone",
        text: "Open WhatsApp, enter the individual or group conversation you want to archive, and tap the contact or group name at the top.",
      },
      {
        name: "Tap Export Chat and choose Attach Media",
        text: "Scroll down to Export Chat. Choose Attach Media if you want photos, stickers, and files embedded in your PDF (or Without Media for text only).",
      },
      {
        name: "Share directly to TextFolio",
        text: "In the iOS Share Sheet, pick TextFolio (or Save to Files and import the .zip inside TextFolio). Everything parses 100% locally on your iPhone.",
      },
      {
        name: "Confirm which sender is you",
        text: "Select your name in the quick sender confirmation step so bubbles align accurately on the right vs. left.",
      },
      {
        name: "Export as PDF, CSV, or print",
        text: "Preview your formatted WhatsApp chat with inline images and timestamps, then export to PDF, CSV, TXT, Long PNG, or print directly.",
      },
    ],
    faqs: [
      {
        q: "Does this require connecting my WhatsApp account or scanning a QR code?",
        a: "No. TextFolio never asks for your WhatsApp login, phone number, or Web QR code. It reads the standard .zip or .txt export file generated by WhatsApp itself, completely locally on your iPhone.",
      },
      {
        q: "Will photos and stickers inside the WhatsApp ZIP show up inline in the PDF?",
        a: "Yes. When you choose 'Attach Media' in WhatsApp's Export Chat dialog, TextFolio unzips the archive locally, matches each photo and sticker attachment to its exact message timestamp, and embeds images inline in your exported PDF.",
      },
      {
        q: "Can I use TextFolio to restore exported chats back into the WhatsApp app on a new phone?",
        a: "No. TextFolio creates readable permanent archives (PDF, CSV, TXT, Long Image, ZIP) for printing, record-keeping, or legal documentation. To transfer chats back inside WhatsApp itself, use WhatsApp's built-in iCloud Backup or Move to iOS.",
      },
      {
        q: "Does it work for WhatsApp group chats too?",
        a: "Yes. Group chats keep every participant's name and timestamp clearly labeled, and you can choose which participant is 'You' or select 'None' for third-party/audit archives.",
      },
    ],
    bodyHtml: `
      <div class="callout good">
        <strong>100% offline &amp; zero login:</strong> Because this method uses WhatsApp's own official <code>Export Chat</code> ZIP file via the iOS Share Sheet, you never log into WhatsApp inside a third-party app and your chats never leave your iPhone.
      </div>

      <h2>Why WhatsApp's built-in export is hard to read or print</h2>
      <p>
        WhatsApp includes an official <strong>Export Chat</strong> button on iPhone, which is great — except the output is a raw plain-text file (<code>_chat.txt</code>) alongside dozens of unformatted image files (<code>00000042-PHOTO-2026-10-14.jpg</code>) stuffed into a ZIP archive. You cannot easily hand a folder of raw text lines and disconnected JPEGs to a lawyer, client, or family member.
      </p>

      <h2>Step-by-step: convert a WhatsApp export ZIP to PDF on iPhone</h2>
      <ol>
        <li>Open <strong>WhatsApp</strong> on your iPhone and open the conversation you want to save.</li>
        <li>Tap the <strong>contact or group name</strong> at the top of the screen.</li>
        <li>Scroll down and tap <strong>Export Chat</strong>.</li>
        <li>Choose <strong>Attach Media</strong> (to keep photos and media inline) or <strong>Without Media</strong> (for text-only exports, which also raises WhatsApp's built-in message cap).</li>
        <li>In the iOS Share Sheet, select <strong>TextFolio</strong> (or tap <em>Save to Files</em> and open the <code>.zip</code> inside TextFolio).</li>
        <li>Pick which participant is <strong>You</strong> so your messages appear on the right side, and optionally filter by date range.</li>
        <li>Tap <strong>Export &rarr; PDF Document</strong> to customize page size (US Letter / A4), Bubble or Legal Transcript layout, and optional privacy redaction.</li>
      </ol>

      <h2>Good to know: WhatsApp's native export limits</h2>
      <ul>
        <li>WhatsApp itself caps a single built-in export at roughly <strong>10,000 recent messages with media</strong> (or ~40,000 messages without media). That limit is enforced by WhatsApp before the ZIP is created.</li>
        <li>WhatsApp exports from Android encrypted databases (<code>.crypt14</code> / <code>.crypt15</code>) cannot be opened directly on iPhone — export using WhatsApp's standard <code>Export Chat</code> menu instead.</li>
        <li>All ZIP decompression, date-format parsing (both US <code>M/d</code> and international <code>d/M</code>), and PDF rendering in TextFolio happen locally on your device.</li>
      </ul>
    `,
  },
  {
    slug: "imazing-touchcopy-alternative-iphone",
    tag: "Comparison",
    readTime: "4 min read",
    title: "Best No-Computer Alternative to iMazing & TouchCopy on iPhone (2026)",
    shortTitle: "iMazing & TouchCopy Alternative (No PC)",
    description:
      "Need to export iPhone text messages to PDF without a Mac, USB cable, or a 100 GB Windows backup? Compare iMazing, TouchCopy, Decipher TextMessage, and TextFolio.",
    lead:
      "Desktop tools like iMazing, TouchCopy, and Decipher TextMessage are well-known for pulling texts off an iPhone — but they all require a computer and a full local device backup. Here is an honest breakdown of when a desktop tool wins and when an on-iPhone app is far faster.",
    faqs: [
      {
        q: "Why do iMazing, TouchCopy, and Decipher require so much free disk space on Windows or Mac?",
        a: "Desktop tools cannot read the live Messages database over USB without first creating a full local iPhone backup (or reading an existing Finder/iTunes backup). If your iPhone has 128 GB or 256 GB of photos and apps, your laptop needs roughly that much free space just to pull one text thread.",
      },
      {
        q: "Can TextFolio replace iMazing completely?",
        a: "For exporting specific iMessage, SMS, WhatsApp, Instagram, Messenger, or Telegram chats to PDF/CSV/TXT right on your iPhone (iOS 26+ for direct Messages import), yes — it skips the computer completely. For full-device system backups, app IPA management, or extracting deleted/corrupted older iOS backups, iMazing on desktop is still the right tool.",
      },
      {
        q: "Does TextFolio work if I only have a Windows PC (or no computer at all)?",
        a: "Yes. Everything happens directly on your iPhone. Once TextFolio creates your PDF, CSV, or ZIP archive, you can email it, save it to iCloud Drive / Google Drive / OneDrive, print via AirPrint, or copy just that small exported file to your Windows PC.",
      },
    ],
    bodyHtml: `
      <h2>The biggest frustration with desktop SMS export tools</h2>
      <p>
        If you search Google for how to export iPhone texts to PDF, almost every top result recommends desktop software like <strong>iMazing</strong>, <strong>TouchCopy</strong>, <strong>Decipher TextMessage</strong>, or <strong>PhoneView</strong>. Those tools are solid — especially if you want to archive an entire phone onto an external hard drive.
      </p>
      <p>
        But for most people who simply need <strong>one or two conversations exported to PDF today</strong>, desktop tools hit three immediate roadblocks:
      </p>
      <ul>
        <li><strong>Full backup disk-space wall:</strong> Windows laptops and MacBooks often don't have 80–200 GB of spare SSD space just to run a full iTunes/Finder backup for one chat.</li>
        <li><strong>Cable, passcodes &amp; slow syncs:</strong> Waiting 45–90 minutes for an encrypted USB backup just to extract 300 text messages.</li>
        <li><strong>Non-technical users &amp; mobile-only households:</strong> Many people — including legal clients asked by their attorney to send texts — only use an iPhone or iPad and don't own a personal laptop.</li>
      </ul>

      <h2>Honest side-by-side comparison</h2>
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Feature</th>
              <th class="col-highlight">TextFolio (iPhone)</th>
              <th>iMazing / TouchCopy / Decipher (Desktop)</th>
              <th>Mac Messages Print</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Computer required?</strong></td>
              <td class="col-highlight"><span class="check-yes">No</span> — runs on iPhone</td>
              <td>Yes (Mac or Windows + USB)</td>
              <td>Yes (Mac only)</td>
            </tr>
            <tr>
              <td><strong>Full phone backup needed?</strong></td>
              <td class="col-highlight"><span class="check-yes">No</span> — single chat only</td>
              <td>Yes (full local device backup)</td>
              <td>No (requires Messages in iCloud)</td>
            </tr>
            <tr>
              <td><strong>iMessage &amp; SMS direct export</strong></td>
              <td class="col-highlight">Yes (requires iOS 26+)</td>
              <td>Yes (works on older iOS too)</td>
              <td>Manual scrolling required</td>
            </tr>
            <tr>
              <td><strong>WhatsApp, Instagram, Messenger, Telegram</strong></td>
              <td class="col-highlight"><span class="check-yes">Yes</span> (native ZIP/JSON + visual)</td>
              <td>Mostly SMS/iMessage &amp; WhatsApp</td>
              <td>iMessage/SMS only</td>
            </tr>
            <tr>
              <td><strong>Smart Privacy Redaction &amp; Bates PDF</strong></td>
              <td class="col-highlight"><span class="check-yes">Built-in</span> on-device</td>
              <td>Varies by tool / tier</td>
              <td>No</td>
            </tr>
            <tr>
              <td><strong>Best for</strong></td>
              <td class="col-highlight">Fast, on-device single or multi-chat PDFs without a PC</td>
              <td>Archiving an entire phone or older iOS versions</td>
              <td>Short chats if you already use a Mac</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>Which one should you pick?</h2>
      <ul>
        <li><strong>Choose a desktop tool (iMazing / Decipher / open-source <code>imessage-exporter</code>)</strong> if your iPhone is running an older OS below iOS 26, or if you want a full multi-gigabyte archive of every contact on your device stored on a computer drive.</li>
        <li><strong>Choose TextFolio on iPhone</strong> if you are on iOS 26+ (or exporting WhatsApp/Instagram/Messenger/Telegram), want zero computer setup, and want a clean, timestamped, printable PDF straight from your phone in minutes.</li>
      </ul>
    `,
  },
  {
    slug: "save-text-messages-before-auto-delete",
    tag: "Family & Storage",
    readTime: "3 min read",
    title: "How to Save Important Text Messages Before Turning On iPhone Auto-Delete",
    shortTitle: "Save Texts Before Turning On Auto-Delete",
    description:
      "iOS does not let you exempt one contact from Keep Messages (30 Days / 1 Year). Learn how to back up cherished conversations with parents, grandparents, or loved ones to PDF before freeing iPhone storage.",
    lead:
      "When iPhone storage fills up, iOS suggests turning on 'Auto Delete Old Conversations' (Keep Messages: 1 Year or 30 Days). The catch: Apple applies that rule globally to every single contact — including messages from parents, grandparents, or loved ones you never want to lose.",
    faqs: [
      {
        q: "Can I exclude one specific contact from iPhone's 'Keep Messages' auto-delete setting?",
        a: "No. As of 2026, iOS still has no per-contact exemption for Settings > Apps > Messages > Keep Messages. Changing it from Forever to 1 Year or 30 Days permanently deletes older messages across every conversation.",
      },
      {
        q: "Will saving a conversation as a PDF keep the photos we sent each other?",
        a: "Yes. TextFolio embeds inline photos and attachments inside your exported PDF and can also package original attachment files into a ZIP archive so you can store them permanently in iCloud Drive, Google Drive, or an external hard drive.",
      },
      {
        q: "Can I print the exported PDF into a physical keepsake?",
        a: "Yes. TextFolio exports standard paginated US Letter or A4 PDFs with clean chat bubbles, dates, and photos ready for home printing (AirPrint) or any local print shop.",
      },
    ],
    bodyHtml: `
      <div class="callout warn">
        <strong>Warning before you flip the switch:</strong> In iPhone <strong>Settings &rarr; Apps &rarr; Messages &rarr; Keep Messages</strong>, switching from <em>Forever</em> to <em>1 Year</em> or <em>30 Days</em> deletes older texts across <strong>all</strong> threads immediately. Apple still does not let you protect or pin one contact from auto-deletion.
      </div>

      <h2>How to safely archive cherished conversations first</h2>
      <p>
        Before reclaiming gigabytes of iPhone storage — or before upgrading phones when you want a permanent copy outside Apple's ecosystem — save the conversations that matter most (family members, children, partners, or a late loved one) into standard, future-proof files you actually own: <strong>PDF</strong> and <strong>ZIP</strong>.
      </p>

      <ol>
        <li><strong>Make sure Messages attachments are downloaded:</strong> Open the cherished conversation in Apple Messages &rarr; tap the contact's name &rarr; scroll to Photos and tap <em>Download Photos from iCloud</em> if prompted.</li>
        <li><strong>Export that specific conversation with TextFolio:</strong> On iOS 26+, import just that person's thread locally on your iPhone using the TextFolio shortcut — preserving years of texts, dates, Tapback reactions, and photos.</li>
        <li><strong>Save in two places (3-2-1 backup):</strong> Export a clean <strong>Color Bubble PDF</strong> (and optionally a <strong>ZIP archive</strong> with original high-res media). Save one copy to iCloud Drive / Files and a second copy to a computer, USB stick, or print a physical binder copy.</li>
        <li><strong>Verify the PDF opens cleanly:</strong> Scroll through the start, middle, and end of your PDF to confirm dates and photos look right.</li>
        <li><strong>Now safely free storage:</strong> Only after your PDF archive is verified should you turn on Auto-Delete or delete large attachment threads in iOS Settings.</li>
      </ol>

      <h2>Why PDF is better than leaving memories locked in iCloud</h2>
      <p>
        Apple IDs get locked, old phones die, and iCloud storage subscriptions lapse. A plain PDF document with embedded photos works on every phone, Mac, Windows PC, and printer for decades — with no proprietary app required to open it later.
      </p>
    `,
  },
];

export function renderGuidePage(guide) {
  const canonical = `${SITE.url}/guides/${guide.slug}`;
  const related = GUIDES.filter((g) => g.slug !== guide.slug).slice(0, 4);

  const schemas = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: guide.title,
      description: guide.description,
      url: canonical,
      datePublished: SITE.updatedIso,
      dateModified: SITE.updatedIso,
      image: `${SITE.url}/assets/og-image.jpg`,
      author: {
        "@type": "Organization",
        name: SITE.name,
        url: SITE.url,
      },
      publisher: {
        "@type": "Organization",
        name: SITE.developer,
        url: SITE.url,
        logo: {
          "@type": "ImageObject",
          url: `${SITE.url}/assets/icon-512.png`,
        },
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE.url}/` },
        { "@type": "ListItem", position: 2, name: "Guides", item: `${SITE.url}/guides` },
        { "@type": "ListItem", position: 3, name: guide.shortTitle, item: canonical },
      ],
    },
  ];

  if (guide.howToSteps?.length) {
    schemas.push({
      "@context": "https://schema.org",
      "@type": "HowTo",
      name: guide.title,
      description: guide.description,
      step: guide.howToSteps.map((s, idx) => ({
        "@type": "HowToStep",
        position: idx + 1,
        name: s.name,
        text: s.text,
      })),
    });
  }

  if (guide.faqs?.length) {
    schemas.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: guide.faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: f.a,
        },
      })),
    });
  }

  const faqHtml = guide.faqs?.length
    ? `
      <h2>Frequently Asked Questions</h2>
      <div class="faq-list" style="margin:18px 0 0;">
        ${guide.faqs
          .map(
            (f) => `
          <details class="faq-item">
            <summary>${escapeHtml(f.q)}</summary>
            <p>${escapeHtml(f.a)}</p>
          </details>`
          )
          .join("")}
      </div>`
    : "";

  const relatedHtml = related
    .map(
      (r) => `
      <a class="card card-link" href="/guides/${r.slug}">
        <span class="guide-tag">${escapeHtml(r.tag)}</span>
        <h3 style="font-size:16.5px;">${escapeHtml(r.shortTitle)}</h3>
        <p style="font-size:14px;">${escapeHtml(r.description)}</p>
      </a>`
    )
    .join("");

  const body = `
    <section class="page-hero">
      <div class="prose-container">
        <div class="page-hero-top">
          <nav class="breadcrumb" aria-label="Breadcrumb">
            <a href="/">Home</a> <span>/</span>
            <a href="/guides">Guides</a> <span>/</span>
            <span>${escapeHtml(guide.tag)}</span>
          </nav>
        </div>
        <span class="guide-tag">${escapeHtml(guide.tag)}</span>
        <h1>${escapeHtml(guide.title)}</h1>
        <p class="lead">${escapeHtml(guide.lead)}</p>
        <div class="article-meta">
          <span class="meta-pill">Updated ${SITE.updatedDisplay}</span>
          <span class="meta-pill">${escapeHtml(guide.readTime)}</span>
          <span class="meta-pill">By TextFolio Team</span>
        </div>
      </div>
    </section>

    <article class="prose">
      <div class="prose-container">
        ${guide.bodyHtml}

        <div class="guide-cta-box">
          <div>
            <h3>Try TextFolio on your iPhone</h3>
            <p>Import and preview your chats for free — on-device, no account required. Unlock unlimited PDF, CSV, TXT, ZIP &amp; AirPrint export when you&rsquo;re ready.</p>
          </div>
          <a class="btn btn-primary" href="${SITE.appStoreUrl}" target="_blank" rel="noopener">
            ${APPLE_SVG}
            <span>Download for iPhone</span>
          </a>
        </div>

        ${faqHtml}

        <div class="related-guides">
          <h2>More Text Export Guides</h2>
          <div class="grid-2" style="margin-top:16px;">
            ${relatedHtml}
          </div>
        </div>
      </div>
    </article>
  `;

  return {
    title: `${guide.title} | TextFolio`,
    description: guide.description,
    path: `/guides/${guide.slug}`,
    navActive: "guides",
    ogType: "article",
    schemas,
    body,
  };
}
