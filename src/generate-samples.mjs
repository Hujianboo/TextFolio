import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SAMPLES_DIR = path.join(__dirname, "samples");
const ASSETS_DIR = path.join(__dirname, "assets");
const TMP_DIR = "/tmp/textfolio-sample-gen";
const CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";

fs.mkdirSync(SAMPLES_DIR, { recursive: true });
fs.mkdirSync(TMP_DIR, { recursive: true });

export const SAMPLE_MESSAGES = [
  {
    id: 1,
    day: "Friday, September 18, 2026",
    iso: "2026-09-18T09:30:14-07:00",
    dateShort: "Sep 18, 2026, 9:30 AM",
    timeOnly: "9:30 AM",
    sender: "Alex Rivera",
    side: "out",
    bookmarked: true,
    text: "Hi Hannah, sending my formal 30-day notice for Unit 4B — our move-out date will be Friday, October 30.",
  },
  {
    id: 2,
    day: "Friday, September 18, 2026",
    iso: "2026-09-18T09:44:02-07:00",
    dateShort: "Sep 18, 2026, 9:44 AM",
    timeOnly: "9:44 AM",
    sender: "Hannah Patel",
    handle: "+1 415-555-0194",
    side: "in",
    bookmarked: true,
    text: "Received, Alex! Let's schedule the final walkthrough for October 30 at 10:00 AM. Please leave keys and fobs in the lockbox.",
  },
  {
    id: 3,
    day: "Wednesday, October 14, 2026",
    iso: "2026-10-14T14:19:08-07:00",
    dateShort: "Oct 14, 2026, 2:19 PM",
    timeOnly: "2:19 PM",
    sender: "Alex Rivera",
    side: "out",
    bookmarked: true,
    text: "Sounds good! Here are my details for the deposit refund: checking acct 0049-8821-4821, phone (415) 555-0142.",
    redactedHtml:
      'Sounds good! Here are my details for the deposit refund: checking acct <span class="redacted">0049-8821-4821</span>, phone <span class="redacted">(415) 555-0142</span>.',
  },
  {
    id: 4,
    day: "Friday, October 30, 2026",
    iso: "2026-10-30T09:58:22-07:00",
    dateShort: "Oct 30, 2026, 9:58 AM",
    timeOnly: "9:58 AM",
    sender: "Alex Rivera",
    side: "out",
    bookmarked: true,
    attachment: "IMG_0482_Walkthrough.jpg",
    text: "Unit 4B is empty and professionally cleaned. Both key fobs, mailbox key, and garage opener are inside the lockbox.",
  },
  {
    id: 5,
    day: "Friday, October 30, 2026",
    iso: "2026-10-30T11:42:05-07:00",
    dateShort: "Oct 30, 2026, 11:42 AM",
    timeOnly: "11:42 AM",
    sender: "Hannah Patel",
    handle: "+1 415-555-0194",
    side: "in",
    bookmarked: true,
    text: "Just finished the inspection — everything is spotless with zero deductions. Initiating the full $2,400 deposit refund today.",
  },
  {
    id: 6,
    day: "Friday, October 30, 2026",
    iso: "2026-10-30T11:46:44-07:00",
    dateShort: "Oct 30, 2026, 11:46 AM",
    timeOnly: "11:46 AM",
    sender: "Alex Rivera",
    side: "out",
    text: "Thank you so much, Hannah! Should I also confirm our forwarding mailing address for the itemized statement?",
  },
  {
    id: 7,
    day: "Friday, October 30, 2026",
    iso: "2026-10-30T12:03:18-07:00",
    dateShort: "Oct 30, 2026, 12:03 PM",
    timeOnly: "12:03 PM",
    sender: "Hannah Patel",
    handle: "+1 415-555-0194",
    side: "in",
    text: "Yes please — we email the PDF receipt automatically and mail a paper copy within 5 business days.",
  },
  {
    id: 8,
    day: "Monday, November 2, 2026",
    iso: "2026-11-02T09:14:27-08:00",
    dateShort: "Nov 2, 2026, 9:14 AM",
    timeOnly: "9:14 AM",
    sender: "Alex Rivera",
    side: "out",
    text: "Forwarded our new address to the leasing portal just now. Also closed out the PG&E electric account effective Oct 30.",
  },
  {
    id: 9,
    day: "Monday, November 2, 2026",
    iso: "2026-11-02T10:02:51-08:00",
    dateShort: "Nov 2, 2026, 10:02 AM",
    timeOnly: "10:02 AM",
    sender: "Hannah Patel",
    handle: "+1 415-555-0194",
    side: "in",
    text: "Got it, utility transfer confirmed on our side as well. Accounting queued the ACH batch for tomorrow morning.",
  },
  {
    id: 10,
    day: "Tuesday, November 3, 2026",
    iso: "2026-11-03T10:15:09-08:00",
    dateShort: "Nov 3, 2026, 10:15 AM",
    timeOnly: "10:15 AM",
    sender: "Hannah Patel",
    handle: "+1 415-555-0194",
    side: "in",
    bookmarked: true,
    text: "Hi Alex, the $2,400 ACH deposit transfer cleared this morning (Ref #ACH-90418). Please confirm once it posts.",
  },
  {
    id: 11,
    day: "Tuesday, November 3, 2026",
    iso: "2026-11-03T10:28:30-08:00",
    dateShort: "Nov 3, 2026, 10:28 AM",
    timeOnly: "10:28 AM",
    sender: "Alex Rivera",
    side: "out",
    bookmarked: true,
    text: "Confirmed — I see the full $2,400 deposit in my checking account. Thanks again for making the move-out so smooth!",
  },
  {
    id: 12,
    day: "Tuesday, November 3, 2026",
    iso: "2026-11-03T10:31:12-08:00",
    dateShort: "Nov 3, 2026, 10:31 AM",
    timeOnly: "10:31 AM",
    sender: "Hannah Patel",
    handle: "+1 415-555-0194",
    side: "in",
    text: "Anytime, Alex! Wishing you all the best in your new place.",
  },
];

const demoPhotoB64 = fs
  .readFileSync(path.join(ASSETS_DIR, "demo-photo.jpg"))
  .toString("base64");
const demoPhotoUri = `data:image/jpeg;base64,${demoPhotoB64}`;

function esc(s) {
  return String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

// 1. Plain Text (.txt) — matches ExportService.renderPlainText
function buildPlainText() {
  const lines = [
    "Hannah Patel — Unit 4B Move-Out",
    `${SAMPLE_MESSAGES.length} messages · Exported Dec 18, 2026, 2:30 PM`,
    "—".repeat(40),
    "",
  ];
  for (const m of SAMPLE_MESSAGES) {
    const body = m.attachment ? `${m.text} [Attachment: ${m.attachment}]` : m.text;
    lines.push(`[${m.dateShort}] ${m.sender}: ${body}`);
  }
  return lines.join("\n") + "\n";
}

// 2. Spreadsheet (.csv) — matches ExportService.renderCSV (with UTF-8 BOM for Excel)
function buildCSV() {
  const rows = ["Timestamp,Contact,Message,Attachment"];
  for (const m of SAMPLE_MESSAGES) {
    const cols = [m.iso, m.sender, m.text, m.attachment || ""].map(
      (f) => `"${String(f).replaceAll('"', '""')}"`
    );
    rows.push(cols.join(","));
  }
  return "\uFEFF" + rows.join("\r\n") + "\r\n";
}

// Shared US Letter print CSS (exact 612pt x 792pt = 8.5in x 11in)
const BASE_PDF_CSS = `
  @page { size: letter; margin: 0; }
  * { box-sizing: border-box; }
  html, body {
    margin: 0;
    padding: 0;
    background: #ffffff;
    font-family: -apple-system, BlinkMacSystemFont, "SF Pro Text", "SF Pro Display", "Helvetica Neue", Arial, sans-serif;
    color: #141414;
    -webkit-font-smoothing: antialiased;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
  .page {
    position: relative;
    width: 612pt;
    height: 792pt;
    padding: 44pt 44pt 54pt;
    background: #ffffff;
    page-break-after: always;
    overflow: hidden;
  }
  .page:last-child { page-break-after: auto; }
  .doc-header {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    padding-bottom: 10pt;
    margin-bottom: 14pt;
    border-bottom: 0.6pt solid #dbdbdb;
  }
  .doc-header p {
    margin: 0 0 2pt;
    font-size: 9.5pt;
    line-height: 13pt;
    font-weight: 600;
    color: #383838;
  }
  .doc-header .gen {
    margin: 2pt 0 0;
    font-size: 8.5pt;
    font-weight: 400;
    color: #6b6b6b;
  }
  .doc-header .brand {
    color: #0070e3;
    font-weight: 500;
  }
  .conf-stamp {
    font-size: 8.5pt;
    font-weight: 700;
    letter-spacing: 0.06em;
    color: #d92929;
  }
  .running-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding-bottom: 7pt;
    margin-bottom: 14pt;
    border-bottom: 0.6pt solid #e4e4e7;
    font-size: 8.5pt;
    color: #6b6b6b;
  }
  .running-header strong {
    color: #383838;
    font-weight: 600;
  }
  .day-sep {
    display: flex;
    align-items: center;
    gap: 10pt;
    margin: 12pt 0 10pt;
    font-size: 8pt;
    font-weight: 600;
    letter-spacing: 0.04em;
    color: #71717a;
    text-transform: uppercase;
  }
  .day-sep::before, .day-sep::after {
    content: "";
    flex: 1;
    height: 0.5pt;
    background: #e4e4e7;
  }
  .doc-footer {
    position: absolute;
    left: 44pt;
    right: 44pt;
    bottom: 24pt;
    display: grid;
    grid-template-columns: 1fr auto 1fr;
    align-items: center;
    font-size: 8.5pt;
    color: #6b6b6b;
    padding-top: 8pt;
    border-top: 0.5pt solid #ececef;
  }
  .doc-footer .f-left {
    font-family: ui-monospace, "SF Mono", Menlo, monospace;
    font-size: 8pt;
    color: #8e8e93;
  }
  .doc-footer .f-center {
    text-align: center;
  }
  .doc-footer .f-right {
    text-align: right;
    font-family: ui-monospace, "SF Mono", Menlo, monospace;
    font-size: 8.5pt;
    font-weight: 700;
    color: #242426;
  }
  .doc-footer .f-right.muted {
    font-weight: 400;
    font-size: 8pt;
    color: #8e8e93;
  }
`;

// 3. Chat Bubbles PDF HTML (Strict chronological order, Page 1 includes inline photo, Page 2 completes refund)
function buildBubblesHtml() {
  const page1Msgs = SAMPLE_MESSAGES.slice(0, 5);
  const page2Msgs = SAMPLE_MESSAGES.slice(5);

  function renderBubbleList(msgs) {
    let lastDay = "";
    return msgs
      .map((m) => {
        let out = "";
        if (m.day !== lastDay) {
          lastDay = m.day;
          out += `<div class="day-sep">${esc(m.day)}</div>`;
        }
        const photoHtml = m.attachment
          ? `<div class="photo-wrap"><img src="${demoPhotoUri}" alt="Unit 4B Walkthrough"><span class="photo-cap">${esc(m.attachment)}</span></div>`
          : "";
        out += `
          <div class="b-row ${m.side}">
            <div class="b-meta"><b>${esc(m.sender)}</b> &middot; ${esc(m.dateShort)}</div>
            ${photoHtml}
            <div class="b-bubble">${esc(m.text)}</div>
          </div>`;
        return out;
      })
      .join("\n");
  }

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>TextFolio Sample — Chat Bubbles PDF</title>
<style>
  ${BASE_PDF_CSS}
  .b-row {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    margin-bottom: 10pt;
  }
  .b-row.out { align-items: flex-end; }
  .b-meta {
    font-size: 8pt;
    color: #71717a;
    margin-bottom: 3pt;
  }
  .b-meta b {
    color: #3f3f46;
    font-weight: 600;
  }
  .b-bubble {
    max-width: 72%;
    padding: 8pt 12pt;
    border-radius: 13pt;
    font-size: 10.5pt;
    line-height: 15pt;
    background: #e9e9eb;
    color: #141414;
  }
  .b-row.out .b-bubble {
    background: #0070e3;
    color: #ffffff;
    border-bottom-right-radius: 4pt;
  }
  .b-row.in .b-bubble {
    border-bottom-left-radius: 4pt;
  }
  .photo-wrap {
    margin-bottom: 5pt;
    border-radius: 10pt;
    overflow: hidden;
    border: 0.5pt solid #e4e4e7;
    background: #fafafa;
    max-width: 248pt;
  }
  .photo-wrap img {
    display: block;
    width: 248pt;
    height: 155pt;
    object-fit: cover;
  }
  .photo-cap {
    display: block;
    padding: 4pt 8pt;
    font-family: ui-monospace, "SF Mono", Menlo, monospace;
    font-size: 7.5pt;
    color: #71717a;
  }
</style>
</head>
<body>
  <section class="page">
    <header class="doc-header">
      <div>
        <p>Exported messages from: Alex Rivera</p>
        <p>Conversation with Hannah Patel (+1 415-555-0194)</p>
        <p class="gen">PDF generated on December 18, 2026 using <span class="brand">TextFolio</span> &middot; 12 messages &middot; US Letter</p>
      </div>
    </header>
    ${renderBubbleList(page1Msgs)}
    <footer class="doc-footer">
      <span class="f-left">iMessage / Messages</span>
      <span class="f-center">Page 1 of 2</span>
      <span class="f-right muted">TF-8F4AC91E</span>
    </footer>
  </section>

  <section class="page">
    <header class="running-header">
      <strong>Hannah Patel — Unit 4B Move-Out</strong>
      <span>Exported via TextFolio</span>
    </header>
    ${renderBubbleList(page2Msgs)}
    <footer class="doc-footer">
      <span class="f-left">SHA-256 Verified Export</span>
      <span class="f-center">Page 2 of 2</span>
      <span class="f-right muted">TF-8F4AC91E</span>
    </footer>
  </section>
</body>
</html>`;
}

// 4. Numbered Legal Transcript PDF HTML — matches ExportService.swift 4-column courtroom layout!
function buildTranscriptHtml() {
  const page1Msgs = SAMPLE_MESSAGES.slice(0, 7);
  const page2Msgs = SAMPLE_MESSAGES.slice(7);

  function renderRows(msgs) {
    let lastDay = "";
    return msgs
      .map((m) => {
        let out = "";
        if (m.day !== lastDay) {
          lastDay = m.day;
          out += `<div class="day-sep">${esc(m.day)}</div>`;
        }
        const star = m.bookmarked ? '<span class="star">&#9733;</span> ' : "";
        const subHandle = m.handle ? `<div class="tr-handle">${esc(m.handle)}</div>` : "";
        const bodyHtml = m.redactedHtml || esc(m.text);
        const attHtml = m.attachment
          ? `<div class="tr-att"><img src="${demoPhotoUri}" alt="${esc(m.attachment)}"><div><strong>Attachment:</strong> ${esc(m.attachment)}<br><span>Captured Oct 30, 2026 &middot; 9:58 AM</span></div></div>`
          : "";
        out += `
          <div class="tr-row">
            <div class="tr-idx">${m.id}</div>
            <div class="tr-time">${esc(m.timeOnly)}</div>
            <div class="tr-sender">${star}${esc(m.sender)}${subHandle}</div>
            <div class="tr-body">${bodyHtml}${attHtml}</div>
          </div>`;
        return out;
      })
      .join("\n");
  }

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>TextFolio Sample — Numbered Legal Transcript PDF</title>
<style>
  ${BASE_PDF_CSS}
  .meta-box {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 8pt;
    padding: 9pt 11pt;
    margin-bottom: 12pt;
    border-radius: 5pt;
    background: #f8f9fa;
    border: 0.6pt solid #e4e4e7;
    font-size: 8pt;
  }
  .meta-box span {
    display: block;
    font-size: 7pt;
    text-transform: uppercase;
    letter-spacing: 0.04em;
    color: #71717a;
    margin-bottom: 2pt;
  }
  .meta-box strong {
    color: #141414;
    font-weight: 600;
  }
  .col-head {
    display: grid;
    grid-template-columns: 24pt 54pt 104pt 1fr;
    gap: 10pt;
    padding: 5pt 0;
    border-bottom: 0.8pt solid #d4d4d8;
    font-size: 7.5pt;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.04em;
    color: #71717a;
  }
  .col-head .c-idx { text-align: right; }
  .tr-row {
    display: grid;
    grid-template-columns: 24pt 54pt 104pt 1fr;
    gap: 10pt;
    padding: 7.5pt 0;
    border-bottom: 0.4pt solid #f0f0f3;
    align-items: start;
  }
  .tr-idx {
    text-align: right;
    font-family: ui-monospace, "SF Mono", Menlo, monospace;
    font-size: 8.5pt;
    color: #8e8e93;
    padding-top: 1pt;
  }
  .tr-time {
    font-family: ui-monospace, "SF Mono", Menlo, monospace;
    font-size: 8.2pt;
    color: #6b6b6b;
    padding-top: 1pt;
    white-space: nowrap;
  }
  .tr-sender {
    font-size: 9pt;
    font-weight: 600;
    color: #141414;
    line-height: 12.5pt;
  }
  .tr-handle {
    font-size: 7.2pt;
    font-weight: 400;
    color: #71717a;
    margin-top: 1.5pt;
  }
  .star { color: #0070e3; }
  .tr-body {
    font-size: 9.5pt;
    line-height: 14pt;
    color: #141414;
  }
  .redacted {
    display: inline-block;
    background: #141414;
    color: #141414;
    border-radius: 2pt;
    padding: 0 3pt;
    line-height: 12pt;
  }
  .tr-att {
    margin-top: 6pt;
    display: flex;
    align-items: center;
    gap: 8pt;
    padding: 6pt;
    border-radius: 5pt;
    background: #fafafa;
    border: 0.5pt solid #e4e4e7;
    font-size: 8pt;
    color: #52525b;
  }
  .tr-att img {
    width: 72pt;
    height: 48pt;
    object-fit: cover;
    border-radius: 3pt;
  }
  .tr-att strong { color: #141414; }
  .tr-att span { font-size: 7.2pt; color: #71717a; }
  .verify-box {
    margin-top: 18pt;
    padding: 10pt 12pt;
    border-radius: 6pt;
    background: #f4fbf6;
    border: 0.6pt solid #bbf7d0;
    font-size: 8pt;
    line-height: 13pt;
    color: #166534;
  }
  .verify-box code {
    font-family: ui-monospace, "SF Mono", Menlo, monospace;
    font-size: 7.5pt;
  }
</style>
</head>
<body>
  <section class="page">
    <header class="doc-header">
      <div>
        <p>Exported messages from: Alex Rivera</p>
        <p>Conversation with Hannah Patel (+1 415-555-0194)</p>
        <p class="gen">PDF generated on December 18, 2026 using <span class="brand">TextFolio</span> &middot; Legal Transcript &middot; Smart Redaction Applied</p>
      </div>
      <span class="conf-stamp">CONFIDENTIAL</span>
    </header>

    <div class="meta-box">
      <div><span>Source</span><strong>iMessage / SMS</strong></div>
      <div><span>Date Range</span><strong>Sep 18 – Nov 3, 2026</strong></div>
      <div><span>Total Entries</span><strong>12 messages (7 &#9733;)</strong></div>
      <div><span>Redacted Spans</span><strong>2 (Acct &amp; Phone)</strong></div>
    </div>

    <div class="col-head">
      <div class="c-idx">#</div>
      <div>Time</div>
      <div>Sender</div>
      <div>Message &amp; Attachments</div>
    </div>

    ${renderRows(page1Msgs)}

    <footer class="doc-footer">
      <span class="f-left">TF-8F4AC91E</span>
      <span class="f-center">Page 1 of 2</span>
      <span class="f-right">BATES #0001</span>
    </footer>
  </section>

  <section class="page">
    <header class="running-header">
      <strong>Hannah Patel — Legal Transcript (Unit 4B Move-Out)</strong>
      <span class="conf-stamp">CONFIDENTIAL</span>
    </header>

    <div class="col-head">
      <div class="c-idx">#</div>
      <div>Time</div>
      <div>Sender</div>
      <div>Message &amp; Attachments</div>
    </div>

    ${renderRows(page2Msgs)}

    <div class="verify-box">
      <strong>Local Export Integrity Manifest (On-Device SHA-256)</strong><br>
      Digest: <code>8f4a9d21c6b0e57a14f83d92ab07e6c459210b3a4f78d912c0e3a51b9d72c91e</code><br>
      Note: Computed locally on iPhone at export time to detect post-export file modification. Preserve original device records for formal legal authentication.
    </div>

    <footer class="doc-footer">
      <span class="f-left">TF-8F4AC91E</span>
      <span class="f-center">Page 2 of 2</span>
      <span class="f-right">BATES #0002</span>
    </footer>
  </section>
</body>
</html>`;
}

// Write .txt & .csv samples
fs.writeFileSync(path.join(SAMPLES_DIR, "textfolio-sample-messages.txt"), buildPlainText(), "utf8");
fs.writeFileSync(path.join(SAMPLES_DIR, "textfolio-sample-messages.csv"), buildCSV(), "utf8");

// Write temporary HTML & compile real US Letter PDFs + Retina page previews
const bubblesHtmlPath = path.join(TMP_DIR, "bubbles.html");
const transcriptHtmlPath = path.join(TMP_DIR, "transcript.html");
fs.writeFileSync(bubblesHtmlPath, buildBubblesHtml(), "utf8");
fs.writeFileSync(transcriptHtmlPath, buildTranscriptHtml(), "utf8");

const bubblesPdf = path.join(SAMPLES_DIR, "textfolio-sample-chat-bubbles.pdf");
const transcriptPdf = path.join(SAMPLES_DIR, "textfolio-sample-legal-transcript.pdf");

function htmlToPdf(htmlFile, outPdf) {
  execFileSync(
    CHROME,
    [
      "--headless=new",
      "--disable-gpu",
      "--no-pdf-header-footer",
      `--print-to-pdf=${outPdf}`,
      `file://${htmlFile}`,
    ],
    { stdio: "pipe" }
  );
}

htmlToPdf(bubblesHtmlPath, bubblesPdf);
htmlToPdf(transcriptHtmlPath, transcriptPdf);

// Rasterize exact 2-page PDFs cleanly at 1224x1584 (2x Letter) using Chrome screenshot + ffmpeg crop
function renderPagePreviews(htmlFile, prefix) {
  // 612pt = 816px at 96dpi; 2 pages stacked vertically = 816 x 2112px
  const fullPng = path.join(TMP_DIR, `${prefix}-2p.png`);
  execFileSync(
    CHROME,
    [
      "--headless=new",
      "--disable-gpu",
      "--hide-scrollbars",
      "--force-device-scale-factor=2",
      "--window-size=816,2112",
      `--screenshot=${fullPng}`,
      `file://${htmlFile}`,
    ],
    { stdio: "pipe" }
  );
  // At 2x scale: each page is 1632 x 2112 px -> resize to crisp 960px wide JPEG
  execFileSync(
    "ffmpeg",
    [
      "-y",
      "-loglevel",
      "error",
      "-i",
      fullPng,
      "-vf",
      "crop=1632:2112:0:0,scale=960:-1",
      "-q:v",
      "3",
      path.join(ASSETS_DIR, `${prefix}-p1.jpg`),
    ],
    { stdio: "pipe" }
  );
  execFileSync(
    "ffmpeg",
    [
      "-y",
      "-loglevel",
      "error",
      "-i",
      fullPng,
      "-vf",
      "crop=1632:2112:0:2112,scale=960:-1",
      "-q:v",
      "3",
      path.join(ASSETS_DIR, `${prefix}-p2.jpg`),
    ],
    { stdio: "pipe" }
  );
}

renderPagePreviews(bubblesHtmlPath, "sample-bubbles");
renderPagePreviews(transcriptHtmlPath, "sample-transcript");

console.log("Generated real samples in", SAMPLES_DIR);
console.log("Generated preview pages in", ASSETS_DIR);
