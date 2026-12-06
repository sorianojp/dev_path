import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const ROOT = '/Users/jpsoriano/.gemini/antigravity/scratch/openlearn';
const REF_DIR = path.join(ROOT, 'src/content/references');
const OUT_DIR = path.join(ROOT, '.store-artifacts');
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';

fs.mkdirSync(OUT_DIR, { recursive: true });

function esc(s) {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function mdToHtml(md) {
  const body = md.replace(/^---[\s\S]*?---\s*/, '');
  const lines = body.split('\n');
  let html = '';
  let inCode = false;
  let codeBuf = [];
  let inTable = false;
  let tableRows = [];
  let inList = false;

  const inline = (text) => {
    let t = esc(text);
    t = t.replace(/`([^`]+)`/g, '<code>$1</code>');
    t = t.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    t = t.replace(/\*([^*]+)\*/g, '<em>$1</em>');
    return t;
  };

  const flushTable = () => {
    if (!inTable) return;
    html += '<table><thead><tr>';
    (tableRows[0] || []).forEach((c) => (html += `<th>${inline(c)}</th>`));
    html += '</tr></thead><tbody>';
    for (let i = 2; i < tableRows.length; i++) {
      html += '<tr>';
      tableRows[i].forEach((c) => (html += `<td>${inline(c)}</td>`));
      html += '</tr>';
    }
    html += '</tbody></table>';
    inTable = false;
    tableRows = [];
  };

  const flushList = () => {
    if (!inList) return;
    html += '</ul>';
    inList = false;
  };

  for (const line of lines) {
    if (line.trim().startsWith('```')) {
      flushTable();
      flushList();
      if (!inCode) {
        inCode = true;
        codeBuf = [];
      } else {
        html += `<pre><code>${esc(codeBuf.join('\n'))}</code></pre>`;
        inCode = false;
      }
      continue;
    }
    if (inCode) {
      codeBuf.push(line);
      continue;
    }
    if (line.trim().startsWith('|') && line.trim().endsWith('|')) {
      flushList();
      inTable = true;
      tableRows.push(line.trim().slice(1, -1).split('|').map((c) => c.trim()));
      continue;
    } else if (inTable) {
      flushTable();
    }

    if (/^###\s+/.test(line)) {
      flushList();
      html += `<h3>${inline(line.replace(/^###\s+/, ''))}</h3>`;
    } else if (/^##\s+/.test(line)) {
      flushList();
      html += `<h2>${inline(line.replace(/^##\s+/, ''))}</h2>`;
    } else if (/^#\s+/.test(line)) {
      flushList();
      html += `<h1>${inline(line.replace(/^#\s+/, ''))}</h1>`;
    } else if (/^[-*]\s+/.test(line.trim())) {
      if (!inList) {
        html += '<ul>';
        inList = true;
      }
      html += `<li>${inline(line.trim().replace(/^[-*]\s+/, ''))}</li>`;
    } else if (line.trim() === '') {
      flushList();
    } else {
      flushList();
      html += `<p>${inline(line)}</p>`;
    }
  }
  flushTable();
  flushList();
  return html;
}

function getTitle(md, fallback) {
  const m = md.match(/^title:\s*["']?(.+?)["']?\s*$/m);
  return m ? m[1] : fallback;
}

function makePublicationCss(runningTitle) {
  return `
:root {
  --text: #111827;
  --text-secondary: #4b5563;
  --text-muted: #6b7280;
  --accent: #2563eb;
  --accent-dark: #1d4ed8;
  --border: #e5e7eb;
  --bg-subtle: #f8fafc;
  --bg-highlight: #eff6ff;
}

@page {
  size: A4 portrait;
  margin: 22mm 18mm 22mm 18mm;

  @top-left {
    content: "DEVPATH  ·  OFFICIAL EDITION";
    font-family: 'SF Mono', ui-monospace, Menlo, monospace;
    font-size: 7.5pt;
    font-weight: 600;
    letter-spacing: 0.08em;
    color: #9ca3af;
    white-space: nowrap;
    vertical-align: bottom;
    border-bottom: 0.5pt solid #e5e7eb;
    padding-bottom: 6pt;
    margin-bottom: 6pt;
  }
  @top-right {
    content: "${runningTitle}";
    font-family: -apple-system, BlinkMacSystemFont, 'Inter', sans-serif;
    font-size: 8pt;
    font-weight: 500;
    color: #6b7280;
    white-space: nowrap;
    vertical-align: bottom;
    border-bottom: 0.5pt solid #e5e7eb;
    padding-bottom: 6pt;
    margin-bottom: 6pt;
  }
  @bottom-left {
    content: "devpath.jpsoriano.dev  ·  Personal License";
    font-family: 'SF Mono', ui-monospace, Menlo, monospace;
    font-size: 7.5pt;
    color: #9ca3af;
    white-space: nowrap;
    vertical-align: top;
    border-top: 0.5pt solid #e5e7eb;
    padding-top: 6pt;
  }
  @bottom-right {
    content: "Page " counter(page) " of " counter(pages);
    font-family: 'SF Mono', ui-monospace, Menlo, monospace;
    font-size: 8pt;
    font-weight: 600;
    color: #4b5563;
    white-space: nowrap;
    vertical-align: top;
    border-top: 0.5pt solid #e5e7eb;
    padding-top: 6pt;
  }
}

@page :first {
  margin: 0;
  @top-left { content: none; border: none; }
  @top-right { content: none; border: none; }
  @bottom-left { content: none; border: none; }
  @bottom-right { content: none; border: none; }
}

* { box-sizing: border-box; }
body {
  margin: 0;
  font-family: -apple-system, BlinkMacSystemFont, 'Inter', 'Helvetica Neue', Arial, sans-serif;
  color: var(--text);
  font-size: 10pt;
  line-height: 1.52;
  -webkit-print-color-adjust: exact;
  print-color-adjust: exact;
}

/* Full-Bleed Architectural A4 Cover */
.cover {
  width: 210mm;
  height: 297mm;
  padding: 24mm 20mm;
  background: #09090b;
  color: #ffffff;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  page-break-after: always;
  position: relative;
  overflow: hidden;
}
.cover-glow {
  position: absolute;
  top: -40mm;
  right: -30mm;
  width: 150mm;
  height: 150mm;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(37, 99, 235, 0.35) 0%, rgba(37, 99, 235, 0) 70%);
}
.cover-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  position: relative;
  z-index: 2;
}
.brand {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-size: 16pt;
  font-weight: 800;
  letter-spacing: -0.03em;
}
.brand-mark {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 34px;
  height: 34px;
  border-radius: 9px;
  background: rgba(37, 99, 235, 0.18);
  border: 1px solid rgba(96, 165, 250, 0.4);
  font-family: 'SF Mono', ui-monospace, monospace;
  font-size: 11pt;
  color: #60a5fa;
}
.edition-pill {
  font-family: 'SF Mono', ui-monospace, monospace;
  font-size: 8.5pt;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: #93c5fd;
  background: rgba(37, 99, 235, 0.15);
  border: 1px solid rgba(96, 165, 250, 0.3);
  padding: 5px 12px;
  border-radius: 999px;
}
.cover-mid {
  position: relative;
  z-index: 2;
}
.cover-kicker {
  font-family: 'SF Mono', ui-monospace, monospace;
  font-size: 9.5pt;
  font-weight: 600;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: #60a5fa;
  margin-bottom: 14px;
}
.cover h1 {
  font-size: 38pt;
  font-weight: 800;
  line-height: 1.06;
  letter-spacing: -0.04em;
  color: #ffffff;
  margin: 0 0 18px;
  border: none;
  padding: 0;
}
.cover h1 span { color: #60a5fa; }
.cover-desc {
  font-size: 12.5pt;
  line-height: 1.55;
  color: #a1a1aa;
  max-width: 145mm;
  margin: 0 0 28px;
}
.cover-metrics {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
  max-width: 155mm;
}
.metric-card {
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 12px;
  padding: 14px 16px;
}
.metric-val {
  font-size: 18pt;
  font-weight: 800;
  color: #ffffff;
  letter-spacing: -0.03em;
}
.metric-lbl {
  margin-top: 3px;
  font-family: 'SF Mono', ui-monospace, monospace;
  font-size: 7.5pt;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: #9ca3af;
}
.cover-bottom {
  position: relative;
  z-index: 2;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-top: 1px solid rgba(255, 255, 255, 0.14);
  padding-top: 14px;
  font-family: 'SF Mono', ui-monospace, monospace;
  font-size: 8.5pt;
  color: #71717a;
}

/* Table of Contents */
.toc { page-break-after: always; }
.toc-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 6px 18px;
  margin-top: 14px;
}
.toc-item {
  font-size: 9.5pt;
  padding: 6px 4px;
  border-bottom: 1px solid var(--border);
  display: flex;
  justify-content: space-between;
  gap: 8px;
}
.toc-track {
  font-family: 'SF Mono', ui-monospace, monospace;
  font-size: 7.5pt;
  color: var(--text-muted);
  white-space: nowrap;
}

/* Content Sections */
.section { page-break-before: always; }
.section:first-of-type { page-break-before: auto; }
.track-kicker {
  font-family: 'SF Mono', ui-monospace, monospace;
  font-size: 8pt;
  font-weight: 700;
  letter-spacing: 0.1em;
  color: var(--accent);
  text-transform: uppercase;
  margin-bottom: 4px;
}
h1 {
  font-size: 19pt;
  font-weight: 800;
  letter-spacing: -0.03em;
  color: var(--text);
  margin: 0 0 12px;
  padding-bottom: 6px;
  border-bottom: 2px solid var(--text);
  break-after: avoid;
}
h2 {
  font-size: 13pt;
  font-weight: 700;
  color: var(--accent-dark);
  margin: 16px 0 6px;
  padding-bottom: 3px;
  border-bottom: 1px solid var(--border);
  break-after: avoid;
}
h3 {
  font-size: 10.5pt;
  font-weight: 700;
  color: var(--text);
  margin: 11px 0 4px;
  break-after: avoid;
}
p { margin: 0 0 8px; }
ul, ol { margin: 0 0 10px 18px; padding: 0; }
li { margin-bottom: 3.5px; }

/* Code Blocks */
code {
  font-family: 'SF Mono', ui-monospace, Menlo, Consolas, monospace;
  font-size: 8.5pt;
  background: #f1f5f9;
  color: #0f172a;
  padding: 1px 4px;
  border-radius: 3px;
  border: 0.5pt solid #e2e8f0;
}
pre {
  background: #0f172a;
  color: #f8fafc;
  padding: 10px 13px;
  border-radius: 7px;
  margin: 8px 0 12px;
  font-family: 'SF Mono', ui-monospace, Menlo, Consolas, monospace;
  font-size: 8.5pt;
  line-height: 1.48;
  white-space: pre-wrap;
  word-break: break-word;
  break-inside: avoid;
}
pre code { background: transparent; border: none; padding: 0; color: inherit; font-size: inherit; }

/* Tables */
table {
  width: 100%;
  border-collapse: collapse;
  margin: 10px 0 14px;
  font-size: 9pt;
  break-inside: avoid;
}
th {
  background: var(--bg-subtle);
  color: var(--text);
  text-align: left;
  padding: 6px 8px;
  border-top: 1.5pt solid var(--text);
  border-bottom: 1pt solid var(--border);
  font-weight: 700;
}
td {
  padding: 5.5px 8px;
  border-bottom: 0.5pt solid var(--border);
  vertical-align: top;
}
tbody tr:nth-child(even) td { background: #fafafa; }

/* Callouts & Q&A Cards */
.callout {
  background: var(--bg-highlight);
  border-left: 3.5pt solid var(--accent);
  padding: 10px 14px;
  margin: 12px 0;
  border-radius: 0 6px 6px 0;
  font-size: 9.5pt;
  break-inside: avoid;
}
.callout strong { color: var(--accent-dark); }
.qa-card {
  border: 1px solid var(--border);
  border-radius: 8px;
  padding: 10px 13px;
  margin-bottom: 10px;
  background: #ffffff;
  break-inside: avoid;
}
.qa-q {
  font-size: 10pt;
  font-weight: 700;
  color: var(--text);
  margin-bottom: 4px;
}
.qa-num {
  display: inline-block;
  font-family: 'SF Mono', ui-monospace, monospace;
  font-size: 8pt;
  font-weight: 700;
  color: var(--accent);
  background: var(--bg-highlight);
  padding: 1px 6px;
  border-radius: 4px;
  margin-right: 6px;
}
.qa-a {
  font-size: 9.5pt;
  color: var(--text-secondary);
  margin: 0;
}
`;
}

// 1. Build 30-Track Developer Cheat-Sheet Bundle PDF (A4 + Header/Footer/Page X of Y)
const tracks = fs
  .readdirSync(REF_DIR)
  .filter((d) => fs.statSync(path.join(REF_DIR, d)).isDirectory())
  .sort();

const sections = [];
for (const dir of tracks) {
  const files = fs
    .readdirSync(path.join(REF_DIR, dir))
    .filter((f) => f.endsWith('.md') || f.endsWith('.mdx'))
    .sort();
  for (const f of files) {
    const raw = fs.readFileSync(path.join(REF_DIR, dir, f), 'utf8');
    sections.push({
      track: dir.toUpperCase(),
      title: getTitle(raw, dir),
      html: mdToHtml(raw),
    });
  }
}

const cheatHtml = `<!doctype html><html><head><meta charset="utf-8"><style>${makePublicationCss('34-Track Developer Cheat-Sheet Bundle')}</style></head><body>
<div class="cover">
  <div class="cover-glow"></div>
  <div class="cover-top">
    <div class="brand"><span class="brand-mark">DP</span><span>DevPath<span style="color:#60a5fa">.</span></span></div>
    <div class="edition-pill">2026 A4 PRINT EDITION</div>
  </div>
  <div class="cover-mid">
    <div class="cover-kicker">OFFLINE ENGINEERING REFERENCE</div>
    <h1>${tracks.length}-Track Developer<br/><span>Cheat-Sheet Bundle</span></h1>
    <p class="cover-desc">Print-ready A4 syntax tables, architecture patterns, CLI commands, and idioms across Frontend, Backend, Python, AI, SQL, Rust, Go, Mobile, Docker, Git, Linux, and Cybersecurity.</p>
    <div class="cover-metrics">
      <div class="metric-card"><div class="metric-val">${tracks.length}</div><div class="metric-lbl">Engineering Tracks</div></div>
      <div class="metric-card"><div class="metric-val">${sections.length}</div><div class="metric-lbl">Reference Guides</div></div>
      <div class="metric-card"><div class="metric-val">A4</div><div class="metric-lbl">Print-Ready PDF</div></div>
    </div>
  </div>
  <div class="cover-bottom">
    <span>devpath.jpsoriano.dev</span>
    <span>Personal Lifetime License</span>
  </div>
</div>

<div class="toc">
  <div class="track-kicker">TABLE OF CONTENTS</div>
  <h1>Included Reference Guides (${sections.length})</h1>
  <div class="callout">
    <strong>How to use this bundle:</strong> Keep this PDF open offline during coding sessions, or print individual tracks on A4 paper as desk references. Every track starts cleanly on its own page.
  </div>
  <div class="toc-grid">
    ${sections
      .map(
        (s, i) =>
          `<div class="toc-item"><span><strong>${String(i + 1).padStart(2, '0')}.</strong> ${esc(s.title)}</span><span class="toc-track">${esc(s.track)}</span></div>`
      )
      .join('')}
  </div>
</div>

${sections
  .map(
    (s, i) =>
      `<div class="section"><div class="track-kicker">GUIDE ${String(i + 1).padStart(2, '0')} · ${esc(s.track)}</div><h1>${esc(s.title)}</h1>${s.html}</div>`
  )
  .join('')}
</body></html>`;

const cheatHtmlPath = path.join(OUT_DIR, 'cheatsheet-bundle.html');
const cheatPdfPath = path.join(OUT_DIR, 'devpath-30-track-cheatsheet-bundle.pdf');
fs.writeFileSync(cheatHtmlPath, cheatHtml, 'utf8');
execFileSync(CHROME, [
  '--headless',
  '--disable-gpu',
  '--no-pdf-header-footer',
  `--print-to-pdf=${cheatPdfPath}`,
  `file://${cheatHtmlPath}`,
]);
console.log('Built', cheatPdfPath, (fs.statSync(cheatPdfPath).size / 1024).toFixed(1), 'KB');

// 2. Build 6-Digit Tech Interview & Resume Kit (A4 PDF + A4 HTML Resume + Markdown)
const kitDir = path.join(OUT_DIR, 'interview-kit');
fs.mkdirSync(kitDir, { recursive: true });

const interviewGuideHtml = `<!doctype html><html><head><meta charset="utf-8"><style>${makePublicationCss('6-Digit Tech Interview & Career Playbook')}</style></head><body>
<div class="cover">
  <div class="cover-glow"></div>
  <div class="cover-top">
    <div class="brand"><span class="brand-mark">DP</span><span>DevPath<span style="color:#60a5fa">.</span></span></div>
    <div class="edition-pill">CAREER KIT · 2026 A4</div>
  </div>
  <div class="cover-mid">
    <div class="cover-kicker">TECHNICAL INTERVIEW &amp; OFFER PLAYBOOK</div>
    <h1>6-Digit Tech Interview<br/><span>&amp; Career Playbook</span></h1>
    <p class="cover-desc">Senior-level answers to the highest-frequency Frontend, Backend, SQL, DSA, System Design, and Behavioral interview questions, plus remote job &amp; salary negotiation scripts.</p>
    <div class="cover-metrics">
      <div class="metric-card"><div class="metric-val">5</div><div class="metric-lbl">Interview Pillars</div></div>
      <div class="metric-card"><div class="metric-val">A4</div><div class="metric-lbl">Print-Ready Guide</div></div>
      <div class="metric-card"><div class="metric-val">4 Files</div><div class="metric-lbl">Templates Included</div></div>
    </div>
  </div>
  <div class="cover-bottom">
    <span>devpath.jpsoriano.dev</span>
    <span>Personal Lifetime License</span>
  </div>
</div>

<div class="section">
  <div class="track-kicker">PART 01 · FRONTEND &amp; JAVASCRIPT</div>
  <h1>Frontend, TypeScript &amp; React Q&amp;As</h1>

  <div class="qa-card">
    <div class="qa-q"><span class="qa-num">Q01</span>Explain the JavaScript Event Loop (Call Stack, Microtasks, Macrotasks).</div>
    <p class="qa-a">Synchronous frames execute first on the call stack. Once empty, the engine drains the entire <strong>Microtask Queue</strong> (<code>Promise.then</code>, <code>queueMicrotask</code>) before running a single <strong>Macrotask</strong> (<code>setTimeout</code>, I/O, UI events) or repainting.</p>
  </div>

  <div class="qa-card">
    <div class="qa-q"><span class="qa-num">Q02</span>Why does React require stable keys in lists instead of array indices?</div>
    <p class="qa-a">Keys let React's reconciliation engine preserve component identity across renders. Array indices break local input/component state and trigger unnecessary DOM tears whenever items are inserted, sorted, or removed.</p>
  </div>

  <div class="qa-card">
    <div class="qa-q"><span class="qa-num">Q03</span>When should you actually use <code>useMemo</code> and <code>useCallback</code>?</div>
    <p class="qa-a">Only when profiling reveals an expensive calculation or when passing stable references to <code>React.memo</code> children or <code>useEffect</code> dependency arrays. Blanket memoization hurts readability and adds memory overhead.</p>
  </div>

  <div class="qa-card">
    <div class="qa-q"><span class="qa-num">Q04</span>Compare CSR, SSR, and SSG for production web apps.</div>
    <p class="qa-a"><strong>CSR</strong> renders client-side (best for authenticated dashboards); <strong>SSG</strong> pre-builds static HTML at deploy time (fastest TTFB &amp; SEO); <strong>SSR</strong> renders fresh HTML per request for dynamic, personalized pages.</p>
  </div>

  <div class="qa-card">
    <div class="qa-q"><span class="qa-num">Q05</span>What are the Core Web Vitals and their green thresholds?</div>
    <p class="qa-a"><strong>LCP</strong> (Largest Contentful Paint &lt; 2.5s) measures loading; <strong>INP</strong> (Interaction to Next Paint &lt; 200ms) measures interactivity; <strong>CLS</strong> (Cumulative Layout Shift &lt; 0.1) measures visual stability.</p>
  </div>

  <div class="qa-card">
    <div class="qa-q"><span class="qa-num">Q06</span>How do you prevent XSS and CSRF in modern web apps?</div>
    <p class="qa-a">Prevent <strong>XSS</strong> with strict output escaping, avoiding raw <code>dangerouslySetInnerHTML</code>, and enforcing Content-Security-Policy (CSP). Prevent <strong>CSRF</strong> with <code>SameSite=Lax/Strict</code> cookies, CSRF tokens, or stateless <code>Authorization: Bearer</code> headers.</p>
  </div>
</div>

<div class="section">
  <div class="track-kicker">PART 02 · BACKEND, APIs &amp; SQL</div>
  <h1>Backend Architecture &amp; Database Q&amp;As</h1>

  <div class="qa-card">
    <div class="qa-q"><span class="qa-num">Q07</span>How do B-Tree indexes speed up queries, and what is the trade-off?</div>
    <p class="qa-a">B-Tree indexes keep sorted pointers to table rows, turning <code>O(N)</code> sequential scans into <code>O(log N)</code> lookups. Trade-off: slower <code>INSERT/UPDATE/DELETE</code> writes and additional storage overhead.</p>
  </div>

  <div class="qa-card">
    <div class="qa-q"><span class="qa-num">Q08</span>Explain the N+1 query problem and how to fix it.</div>
    <p class="qa-a">Loading 100 parent rows in 1 query and then firing 100 individual child queries inside a loop. Fix with SQL <code>JOIN</code>, batched <code>WHERE parent_id IN (...)</code>, or ORM eager loading (<code>with()</code> in Laravel, <code>include</code> in Prisma).</p>
  </div>

  <div class="qa-card">
    <div class="qa-q"><span class="qa-num">Q09</span>How do you make a payment webhook handler 100% idempotent?</div>
    <p class="qa-a">Verify the HMAC signature on the raw byte body first, persist the provider's unique <code>event_id</code> or <code>payment_id</code> with a <code>UNIQUE</code> constraint inside a DB transaction, and return <code>200 OK</code> on duplicate deliveries without double-crediting.</p>
  </div>

  <div class="qa-card">
    <div class="qa-q"><span class="qa-num">Q10</span>Explain ACID properties and how to prevent double-spend race conditions.</div>
    <p class="qa-a"><strong>Atomicity, Consistency, Isolation, Durability.</strong> Prevent double-spending by wrapping balance updates in a transaction using <code>SELECT ... FOR UPDATE</code> row locking or optimistic concurrency (<code>WHERE version = ?</code>).</p>
  </div>

  <div class="qa-card">
    <div class="qa-q"><span class="qa-num">Q11</span>REST vs GraphQL vs tRPC: how do you choose?</div>
    <p class="qa-a"><strong>REST</strong> for public APIs, HTTP caching, and simplicity; <strong>GraphQL</strong> for complex client-driven graphs across multiple teams; <strong>tRPC</strong> for full-stack TypeScript monorepos wanting zero-codegen type safety.</p>
  </div>
</div>

<div class="section">
  <div class="track-kicker">PART 03 · DATA STRUCTURES &amp; BIG-O CHEAT TABLE</div>
  <h1>Algorithmic Complexity &amp; Pattern Recognition</h1>
  <table>
    <thead><tr><th>Structure / Pattern</th><th>Lookup</th><th>Insert / Delete</th><th>When to Reach For It</th></tr></thead>
    <tbody>
      <tr><td><strong>Hash Map / Set</strong></td><td><code>O(1)</code> avg</td><td><code>O(1)</code> avg</td><td>Frequency counts, Two-Sum, deduplication, caching</td></tr>
      <tr><td><strong>Binary Search</strong></td><td><code>O(log N)</code></td><td>N/A</td><td>Sorted arrays, monotonic search space ("min capacity")</td></tr>
      <tr><td><strong>Sliding Window</strong></td><td><code>O(N)</code></td><td><code>O(1)</code> step</td><td>Longest/shortest contiguous subarray or substring</td></tr>
      <tr><td><strong>Min / Max Heap</strong></td><td><code>O(1)</code> peek</td><td><code>O(log N)</code></td><td>Top-K elements, merge K sorted lists, task scheduling</td></tr>
      <tr><td><strong>BFS / DFS</strong></td><td><code>O(V + E)</code></td><td><code>O(V)</code> space</td><td>Shortest unweighted path (BFS), trees &amp; backtracking (DFS)</td></tr>
    </tbody>
  </table>

  <div class="callout">
    <strong>Interview Rule:</strong> Always state the brute-force complexity first (30 seconds), identify the repeated work, then present the optimal data structure before writing a single line of code.
  </div>
</div>

<div class="section">
  <div class="track-kicker">PART 04 · SYSTEM DESIGN BLUEPRINT</div>
  <h1>45-Minute System Design Framework</h1>
  <ul>
    <li><strong>Minutes 0-5 (Clarify Scope):</strong> Core user flows, DAU/QPS estimates, read-to-write ratio, p95 latency &amp; availability targets.</li>
    <li><strong>Minutes 5-15 (High-Level Architecture):</strong> Client -> CDN -> Load Balancer -> Stateless API -> Redis Cache -> Primary DB + Read Replicas -> Async Queue.</li>
    <li><strong>Minutes 15-35 (Deep Dive):</strong> Partitioning/sharding key, cache invalidation (cache-aside + TTL), sliding-window rate limiting, idempotent retries, and failure modes.</li>
    <li><strong>Minutes 35-45 (Trade-Offs):</strong> Observability (structured logs, p95 metrics, traces), cost vs reliability, and concrete scaling bottlenecks.</li>
  </ul>

  <h2>High-Signal Architecture Choices</h2>
  <table>
    <thead><tr><th>Bottleneck</th><th>Production Pattern</th><th>Trade-Off to Mention</th></tr></thead>
    <tbody>
      <tr><td>Read-heavy spikes</td><td>CDN + Redis cache-aside + DB read replicas</td><td>Eventual consistency &amp; cache stampede protection</td></tr>
      <tr><td>Slow background tasks</td><td>Message queue (SQS / BullMQ / RabbitMQ) + workers</td><td>At-least-once delivery requires idempotent consumers</td></tr>
      <tr><td>Large media uploads</td><td>Direct S3/R2 presigned upload URLs from browser</td><td>Zero API server memory or bandwidth pressure</td></tr>
      <tr><td>API abuse</td><td>Token-bucket / sliding-window limiter in Redis</td><td>Single-digit ms Redis RTT vs inaccurate local counters</td></tr>
    </tbody>
  </table>
</div>

<div class="section">
  <div class="track-kicker">PART 05 · BEHAVIORAL &amp; 6-DIGIT NEGOTIATION</div>
  <h1>STAR Stories &amp; Offer Negotiation Scripts</h1>
  <h2>The STAR Story Ratio</h2>
  <ul>
    <li><strong>Situation (10%):</strong> 1 sentence setting the business context.</li>
    <li><strong>Task (10%):</strong> The specific metric, outage, or deadline you owned.</li>
    <li><strong>Action (60%):</strong> Technical trade-offs <em>you</em> made (always say "I", never hide behind "we").</li>
    <li><strong>Result (20%):</strong> Hard numbers (e.g., "Reduced checkout p95 latency from 1.2s to 180ms and lifted completion by 14%").</li>
  </ul>

  <h2>6-Digit Salary Negotiation Script (Email / Call)</h2>
  <pre><code>Subject: Re: Offer for [Role Title]

Hi [Recruiter / Hiring Manager],

Thank you so much for the offer. I really enjoyed meeting the team and I'm excited
about what you're building.

Based on the scope of this role and my track record shipping production full-stack
systems end-to-end, I was targeting a base compensation closer to [TARGET + 12%].
Is there flexibility to bridge that gap so I can sign right away?

Best,
[Your Name]</code></pre>

  <div class="callout">
    <strong>Pro Tip:</strong> Pair this kit with your verified DevPath certificates (<code>devpath.jpsoriano.dev/verify</code>) in your LinkedIn Licenses &amp; Certifications section and your ATS resume.
  </div>
</div>
</body></html>`;

const guideHtmlPath = path.join(OUT_DIR, 'interview-guide.html');
const guidePdfPath = path.join(kitDir, '01-DevPath-Interview-Prep-Guide.pdf');
fs.writeFileSync(guideHtmlPath, interviewGuideHtml, 'utf8');
execFileSync(CHROME, [
  '--headless',
  '--disable-gpu',
  '--no-pdf-header-footer',
  `--print-to-pdf=${guidePdfPath}`,
  `file://${guideHtmlPath}`,
]);

const resumeHtml = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<title>ATS Software Engineer Resume (A4) - DevPath Template</title>
<style>
  @page { size: A4 portrait; margin: 15mm 16mm; }
  body { font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; color: #111827; max-width: 210mm; margin: 20px auto; padding: 0 16px; font-size: 10pt; line-height: 1.48; }
  h1 { font-size: 20pt; margin: 0; letter-spacing: -0.02em; }
  .contact { font-size: 9pt; color: #4b5563; margin-top: 4px; }
  h2 { font-size: 9.5pt; text-transform: uppercase; letter-spacing: 0.08em; border-bottom: 1.5pt solid #111827; padding-bottom: 3px; margin: 14px 0 7px; }
  .row { display: flex; justify-content: space-between; align-items: baseline; font-weight: 700; margin-top: 7px; }
  .sub { font-size: 9pt; color: #4b5563; font-style: italic; margin-bottom: 3px; }
  ul { margin: 4px 0 8px 18px; padding: 0; }
  li { margin-bottom: 3px; }
  @media print { body { margin: 0; padding: 0; max-width: none; } }
</style>
</head>
<body>
  <h1>YOUR FULL NAME</h1>
  <div class="contact">Manila, Philippines (Open to Remote) · you@email.com · github.com/yourhandle · linkedin.com/in/yourhandle · yourportfolio.dev</div>

  <h2>Technical Skills</h2>
  <p><strong>Languages:</strong> TypeScript, JavaScript, Python, SQL, PHP, HTML/CSS<br/>
  <strong>Frameworks &amp; Tools:</strong> React, Next.js, Node.js, Laravel, Tailwind CSS, PostgreSQL, Docker, Git, Linux</p>

  <h2>Featured Projects</h2>
  <div class="row"><span>Project Name (Full-Stack Web App)</span><span>2026 · Live Demo | GitHub</span></div>
  <ul>
    <li>Engineered a full-stack application using React, TypeScript, and PostgreSQL serving 500+ active users with sub-150ms API response times.</li>
    <li>Implemented secure authentication, automated payment webhooks, and responsive UI components scoring 95+ on Lighthouse.</li>
  </ul>

  <div class="row"><span>Developer Automation Tool</span><span>2026 · GitHub</span></div>
  <ul>
    <li>Built an automated CLI and API pipeline in Python that reduced manual workflow time by 70% with full regression test coverage.</li>
  </ul>

  <h2>Experience</h2>
  <div class="row"><span>Software Engineer / Freelance Developer</span><span>2025 - Present</span></div>
  <div class="sub">Remote</div>
  <ul>
    <li>Delivered production web apps end-to-end: architecture, database design, CI/CD deployment, and performance optimization.</li>
    <li>Partnered directly with founders and product teams to ship revenue-generating features ahead of schedule.</li>
  </ul>

  <h2>Certifications &amp; Education</h2>
  <ul>
    <li><strong>Verified Full-Stack Web &amp; Python Certificates</strong> (DevPath · devpath.jpsoriano.dev/verify)</li>
    <li><strong>B.S. in Computer Science / Information Technology</strong> (Your University · Year)</li>
  </ul>
</body>
</html>`;
fs.writeFileSync(path.join(kitDir, '02-ATS-Tech-Resume-Template.html'), resumeHtml, 'utf8');

const resumeMd = `# YOUR FULL NAME
Manila, Philippines (Remote-Ready) | you@email.com | github.com/yourhandle | linkedin.com/in/yourhandle

## Technical Skills
- **Languages:** TypeScript, JavaScript, Python, SQL, PHP
- **Frameworks:** React, Next.js, Node.js, Laravel, Tailwind CSS
- **Infrastructure:** PostgreSQL, Docker, Linux, Git, CI/CD

## Featured Projects
### Project Name (Live URL | GitHub)
- Built a full-stack web application with React, TypeScript, and PostgreSQL achieving <150ms API response times.
- Implemented secure auth, REST APIs, and automated testing.

## Certifications
- Verified Software Engineering Certificates (DevPath, add your public verify URL)
`;
fs.writeFileSync(path.join(kitDir, '03-ATS-Tech-Resume-Template.md'), resumeMd, 'utf8');

const checklistMd = `# LinkedIn & Portfolio 6-Digit Checklist (DevPath)

1. **Headline Formula:** \`Software Engineer | Full-Stack (React, TypeScript, Python, SQL) | Building Fast Web & AI Products\`
2. **Add Verified Certificates:** Go to LinkedIn -> Licenses & Certifications -> Add your DevPath Certificate ID & public \`devpath.jpsoriano.dev/verify?id=...\` link.
3. **Pin 3 Real Projects on GitHub:** Each README must have (a) 1-sentence value prop, (b) live demo link, (c) screenshot/GIF, and (d) architecture overview.
4. **Cold-Outreach DM to Founders/Hiring Managers:**
   > "Hi [Name], saw you're hiring a [Role] at [Company]. I recently built [Relevant Project] using [Their Stack] and noticed [1 specific idea for their product]. Happy to send a 2-min walkthrough if useful!"
`;
fs.writeFileSync(path.join(kitDir, '04-LinkedIn-And-Portfolio-Checklist.md'), checklistMd, 'utf8');

const kitZipPath = path.join(OUT_DIR, 'devpath-tech-interview-resume-kit.zip');
if (fs.existsSync(kitZipPath)) fs.unlinkSync(kitZipPath);
execFileSync('zip', ['-rq', kitZipPath, '.'], { cwd: kitDir });
console.log('Built', kitZipPath, (fs.statSync(kitZipPath).size / 1024).toFixed(1), 'KB');
