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
  // Strip YAML frontmatter
  const body = md.replace(/^---[\s\S]*?---\s*/, '');
  const lines = body.split('\n');
  let html = '';
  let inCode = false;
  let codeBuf = [];
  let inTable = false;
  let tableRows = [];
  let inList = false;

  const flushTable = () => {
    if (!inTable) return;
    html += '<table><thead><tr>';
    const header = tableRows[0] || [];
    header.forEach((c) => (html += `<th>${inline(c)}</th>`));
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

  function inline(text) {
    let t = esc(text);
    t = t.replace(/`([^`]+)`/g, '<code>$1</code>');
    t = t.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    t = t.replace(/\*([^*]+)\*/g, '<em>$1</em>');
    return t;
  }

  for (const raw of lines) {
    const line = raw;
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
      const cells = line.trim().slice(1, -1).split('|').map((c) => c.trim());
      tableRows.push(cells);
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

// 1. Build 30-Track Developer Cheat-Sheet Bundle PDF
const tracks = fs.readdirSync(REF_DIR).filter((d) => fs.statSync(path.join(REF_DIR, d)).isDirectory()).sort();
const sections = [];
for (const dir of tracks) {
  const files = fs.readdirSync(path.join(REF_DIR, dir)).filter((f) => f.endsWith('.md') || f.endsWith('.mdx')).sort();
  for (const f of files) {
    const raw = fs.readFileSync(path.join(REF_DIR, dir, f), 'utf8');
    sections.push({
      track: dir.toUpperCase(),
      title: getTitle(raw, dir),
      html: mdToHtml(raw),
    });
  }
}

const pdfCss = `
@page { size: A4; margin: 18mm 16mm; }
body { font-family: -apple-system, BlinkMacSystemFont, 'Inter', 'Segoe UI', sans-serif; color: #09090b; font-size: 11px; line-height: 1.5; margin: 0; }
.cover { page-break-after: always; display: flex; flex-direction: column; justify-content: center; min-height: 245mm; padding: 10mm; border: 1px solid #e4e4e7; border-radius: 14px; background: #fafaf9; }
.badge { display: inline-block; font-family: ui-monospace, SFMono-Regular, monospace; font-size: 10px; font-weight: 700; letter-spacing: 0.12em; color: #2563eb; background: #eff6ff; border: 1px solid #bfdbfe; padding: 4px 10px; border-radius: 999px; margin-bottom: 18px; width: fit-content; }
.cover h1 { font-size: 36px; line-height: 1.08; letter-spacing: -0.04em; margin: 0 0 14px; }
.cover p { font-size: 14px; color: #52525b; max-width: 460px; margin: 0 0 24px; }
.toc { page-break-after: always; }
.toc-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 6px 16px; margin-top: 12px; }
.toc-item { font-size: 10.5px; padding: 5px 8px; border-bottom: 1px solid #e4e4e7; display: flex; justify-content: space-between; }
.section { page-break-before: always; }
.track-kicker { font-family: ui-monospace, monospace; font-size: 9.5px; font-weight: 700; letter-spacing: 0.1em; color: #2563eb; text-transform: uppercase; }
h1 { font-size: 20px; letter-spacing: -0.03em; margin: 4px 0 10px; border-bottom: 2px solid #09090b; padding-bottom: 5px; }
h2 { font-size: 13.5px; margin: 14px 0 6px; color: #18181b; }
h3 { font-size: 11.5px; margin: 10px 0 4px; color: #2563eb; }
pre { background: #18181b; color: #f4f4f5; padding: 9px 11px; border-radius: 8px; overflow-x: auto; font-family: ui-monospace, SFMono-Regular, monospace; font-size: 9.5px; line-height: 1.45; white-space: pre-wrap; word-break: break-word; }
code { font-family: ui-monospace, SFMono-Regular, monospace; background: #f4f4f5; padding: 1px 4px; border-radius: 4px; font-size: 9.5px; }
pre code { background: transparent; padding: 0; color: inherit; }
table { width: 100%; border-collapse: collapse; margin: 8px 0 12px; font-size: 10px; }
th { background: #f4f4f5; text-align: left; padding: 5px 7px; border: 1px solid #e4e4e7; font-weight: 700; }
td { padding: 5px 7px; border: 1px solid #e4e4e7; vertical-align: top; }
ul { margin: 4px 0 8px 16px; padding: 0; }
li { margin-bottom: 3px; }
.footer-note { margin-top: 28px; font-family: ui-monospace, monospace; font-size: 10px; color: #71717a; }
`;

const cheatHtml = `<!doctype html><html><head><meta charset="utf-8"><style>${pdfCss}</style></head><body>
<div class="cover">
  <div class="badge">DEVPATH OFFICIAL EDITION · 2026</div>
  <h1>30-Track Developer<br/>Cheat-Sheet Bundle</h1>
  <p>Print-ready, offline engineering references covering Frontend, Backend, Python, AI, SQL, Rust, Go, Mobile, Docker, Git, Linux, System Design, and Cybersecurity.</p>
  <div class="footer-note">devpath.jpsoriano.dev · Personal License · ${sections.length} Reference Guides Included</div>
</div>
<div class="toc">
  <div class="track-kicker">TABLE OF CONTENTS</div>
  <h1>Included Reference Sheets (${sections.length})</h1>
  <div class="toc-grid">
    ${sections.map((s, i) => `<div class="toc-item"><span><strong>${String(i + 1).padStart(2, '0')}.</strong> ${esc(s.title)}</span><span style="color:#71717a">${esc(s.track)}</span></div>`).join('')}
  </div>
</div>
${sections.map((s) => `<div class="section"><div class="track-kicker">${esc(s.track)} · DEVPATH REFERENCE</div><h1>${esc(s.title)}</h1>${s.html}</div>`).join('')}
</body></html>`;

const cheatHtmlPath = path.join(OUT_DIR, 'cheatsheet-bundle.html');
const cheatPdfPath = path.join(OUT_DIR, 'devpath-30-track-cheatsheet-bundle.pdf');
fs.writeFileSync(cheatHtmlPath, cheatHtml, 'utf8');
execFileSync(CHROME, ['--headless', '--disable-gpu', '--no-pdf-header-footer', `--print-to-pdf=${cheatPdfPath}`, `file://${cheatHtmlPath}`]);
console.log('Built', cheatPdfPath, (fs.statSync(cheatPdfPath).size / 1024).toFixed(1), 'KB');

// 2. Build Tech Resume + Interview Prep Kit (ZIP)
const kitDir = path.join(OUT_DIR, 'interview-kit');
fs.mkdirSync(kitDir, { recursive: true });

const interviewGuideHtml = `<!doctype html><html><head><meta charset="utf-8"><style>${pdfCss}</style></head><body>
<div class="cover">
  <div class="badge">DEVPATH CAREER KIT · 2026</div>
  <h1>6-Digit Tech Interview<br/>&amp; Career Playbook</h1>
  <p>High-signal technical interview Q&amp;As across Frontend, Backend, SQL, System Design, and Behavioral rounds, plus remote job &amp; salary negotiation scripts.</p>
  <div class="footer-note">devpath.jpsoriano.dev · Personal License</div>
</div>

<div class="section">
  <div class="track-kicker">PART 1 · FRONTEND &amp; JAVASCRIPT</div>
  <h1>Top Frontend &amp; React Interview Q&amp;As</h1>
  <h3>1. Explain the JavaScript Event Loop (Call Stack, Microtasks, Macrotasks).</h3>
  <p>Synchronous code runs first on the call stack. Once empty, all queued <strong>microtasks</strong> (<code>Promise.then</code>, <code>queueMicrotask</code>) drain completely before the browser executes a single <strong>macrotask</strong> (<code>setTimeout</code>, DOM events) or paints the frame.</p>
  <h3>2. Why does React use keys in lists, and why avoid array index as a key?</h3>
  <p>Keys let React's reconciliation algorithm match elements across renders. Using array indices breaks component state and causes unnecessary DOM mutations when items are inserted, reordered, or deleted.</p>
  <h3>3. When should you actually use <code>useMemo</code> / <code>useCallback</code>?</h3>
  <p>Only when profiling shows an expensive computation or when passing stable references to <code>React.memo</code> children or <code>useEffect</code> dependencies. Overusing them adds memory and comparison overhead.</p>
  <h3>4. What is the difference between SSR, SSG, and CSR?</h3>
  <p><strong>CSR</strong> renders in the browser via JS; <strong>SSG</strong> pre-renders HTML at build time (fastest TTFB, great for SEO); <strong>SSR</strong> renders HTML per request on the server for dynamic, personalized content.</p>
  <h3>5. Explain Core Web Vitals (LCP, INP, CLS).</h3>
  <p><strong>LCP</strong> (Largest Contentful Paint &lt; 2.5s) measures loading; <strong>INP</strong> (Interaction to Next Paint &lt; 200ms) measures responsiveness; <strong>CLS</strong> (Cumulative Layout Shift &lt; 0.1) measures visual stability.</p>
</div>

<div class="section">
  <div class="track-kicker">PART 2 · BACKEND, APIs &amp; SQL</div>
  <h1>Top Backend &amp; Database Interview Q&amp;As</h1>
  <h3>1. How do database indexes work, and what is the trade-off?</h3>
  <p>B-Tree indexes keep sorted pointers to rows so reads drop from <code>O(N)</code> full scans to <code>O(log N)</code>. Trade-off: slower writes (<code>INSERT/UPDATE/DELETE</code> must maintain the tree) and extra disk space.</p>
  <h3>2. Explain the N+1 query problem and how to fix it.</h3>
  <p>Fetching 100 parents in 1 query, then running 100 separate queries for each parent's children. Fix with <code>JOIN</code>, <code>WHERE id IN (...)</code>, or ORM eager loading (<code>with()</code> in Laravel / <code>include</code> in Prisma).</p>
  <h3>3. REST vs GraphQL vs tRPC: when to pick each?</h3>
  <p><strong>REST</strong> for public APIs and HTTP caching; <strong>GraphQL</strong> for complex client-driven graphs across many teams; <strong>tRPC</strong> for full-stack TypeScript monorepos wanting zero-codegen end-to-end types.</p>
  <h3>4. How do you make a payment webhook idempotent?</h3>
  <p>Verify the cryptographic HMAC signature on raw bytes first, store the provider's unique event/payment ID with a <code>UNIQUE</code> constraint, and wrap the DB update in a transaction so retries never double-credit.</p>
  <h3>5. Explain ACID transactions and isolation levels.</h3>
  <p><strong>Atomicity</strong> (all or nothing), <strong>Consistency</strong> (valid state), <strong>Isolation</strong> (concurrent txns don't corrupt each other), <strong>Durability</strong> (survives crashes). Default in PostgreSQL is <code>READ COMMITTED</code>; use <code>SELECT ... FOR UPDATE</code> for inventory or balance updates.</p>
</div>

<div class="section">
  <div class="track-kicker">PART 3 · SYSTEM DESIGN &amp; ARCHITECTURE</div>
  <h1>System Design Framework (45-Minute Blueprint)</h1>
  <ul>
    <li><strong>Minutes 0-5 (Clarify):</strong> Functional requirements, DAU/QPS estimates, read-vs-write ratio, latency SLOs.</li>
    <li><strong>Minutes 5-15 (High-Level Design):</strong> Client -> CDN -> Load Balancer -> Stateless API -> Cache (Redis) -> Primary DB + Read Replicas -> Async Queue.</li>
    <li><strong>Minutes 15-35 (Deep Dive):</strong> Bottlenecks, sharding/partitioning key, rate limiting (token bucket), caching invalidation (cache-aside + TTL), failure modes.</li>
    <li><strong>Minutes 35-45 (Trade-offs):</strong> Observability (logs, metrics, traces), cost vs reliability, and concrete next steps.</li>
  </ul>
  <h2>Common High-Signal Building Blocks</h2>
  <table>
    <thead><tr><th>Problem</th><th>Go-To Solution</th><th>Key Trade-Off</th></tr></thead>
    <tbody>
      <tr><td>Heavy read traffic</td><td>CDN + Redis cache-aside + DB read replicas</td><td>Eventual consistency / cache invalidation</td></tr>
      <tr><td>Slow background jobs</td><td>Message queue (SQS / RabbitMQ / BullMQ) + workers</td><td>At-least-once delivery requires idempotent consumers</td></tr>
      <tr><td>API abuse / spikes</td><td>Sliding-window rate limiter in Redis</td><td>Shared Redis latency vs local in-memory drift</td></tr>
      <tr><td>File uploads</td><td>Direct S3/R2 presigned URLs from browser</td><td>Zero API server bandwidth bottleneck</td></tr>
    </tbody>
  </table>
</div>

<div class="section">
  <div class="track-kicker">PART 4 · BEHAVIORAL &amp; 6-DIGIT NEGOTIATION</div>
  <h1>STAR Stories &amp; Salary Negotiation Scripts</h1>
  <h2>The STAR Formula</h2>
  <ul>
    <li><strong>Situation (10%):</strong> One sentence of context.</li>
    <li><strong>Task (10%):</strong> The specific metric or problem you owned.</li>
    <li><strong>Action (60%):</strong> Concrete engineering decisions YOU made (use "I", not "we").</li>
    <li><strong>Result (20%):</strong> Quantified outcome (e.g., "Cut checkout p95 latency from 1.2s to 180ms").</li>
  </ul>
  <h2>Salary Negotiation Script (Email / Call)</h2>
  <pre><code>"Thank you so much for the offer — I'm really excited about the team and the roadmap.
Based on the scope of this role and my track record shipping production full-stack
systems, I was targeting a base closer to [TARGET + 12%]. Is there flexibility to
bridge the gap so I can sign right away?"</code></pre>
</div>
</body></html>`;

const guideHtmlPath = path.join(OUT_DIR, 'interview-guide.html');
const guidePdfPath = path.join(kitDir, '01-DevPath-Interview-Prep-Guide.pdf');
fs.writeFileSync(guideHtmlPath, interviewGuideHtml, 'utf8');
execFileSync(CHROME, ['--headless', '--disable-gpu', '--no-pdf-header-footer', `--print-to-pdf=${guidePdfPath}`, `file://${guideHtmlPath}`]);

const resumeHtml = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<title>ATS Software Engineer Resume — DevPath Template</title>
<style>
  @page { size: letter; margin: 14mm 15mm; }
  body { font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; color: #111827; max-width: 780px; margin: 24px auto; padding: 0 16px; font-size: 13px; line-height: 1.45; }
  h1 { font-size: 24px; margin: 0; letter-spacing: -0.02em; }
  .contact { font-size: 12px; color: #4b5563; margin-top: 4px; }
  h2 { font-size: 12px; text-transform: uppercase; letter-spacing: 0.08em; border-bottom: 1.5px solid #111827; padding-bottom: 3px; margin: 16px 0 8px; }
  .row { display: flex; justify-content: space-between; align-items: baseline; font-weight: 700; margin-top: 8px; }
  .sub { font-size: 12px; color: #4b5563; font-style: italic; margin-bottom: 4px; }
  ul { margin: 4px 0 8px 18px; padding: 0; }
  li { margin-bottom: 3px; }
  @media print { body { margin: 0; padding: 0; } }
</style>
</head>
<body>
  <h1>YOUR FULL NAME</h1>
  <div class="contact">Manila, Philippines (Open to Remote) · you@email.com · github.com/yourhandle · linkedin.com/in/yourhandle · yourportfolio.dev</div>

  <h2>Technical Skills</h2>
  <p><strong>Languages:</strong> TypeScript, JavaScript, Python, SQL, PHP, HTML/CSS<br/>
  <strong>Frameworks &amp; Tools:</strong> React, Next.js, Node.js, Laravel, Tailwind CSS, PostgreSQL, Docker, Git, Linux</p>

  <h2>Featured Projects</h2>
  <div class="row"><span>Project Name — Full-Stack Web App</span><span>2026 · Live Demo | GitHub</span></div>
  <ul>
    <li>Engineered a full-stack application using React, TypeScript, and PostgreSQL serving 500+ active users with sub-150ms API response times.</li>
    <li>Implemented secure authentication, automated payment webhooks, and responsive UI components with 95+ Lighthouse performance.</li>
  </ul>

  <div class="row"><span>Developer Tool / Automation Project</span><span>2026 · GitHub</span></div>
  <ul>
    <li>Built an automated CLI / API pipeline in Python that reduced manual workflow time by 70% and added automated regression tests.</li>
  </ul>

  <h2>Experience</h2>
  <div class="row"><span>Software Engineer / Freelance Developer — Client or Company</span><span>2025 – Present</span></div>
  <div class="sub">Remote</div>
  <ul>
    <li>Delivered production web apps end-to-end (architecture, database design, CI/CD deployment, and performance optimization).</li>
    <li>Collaborated directly with stakeholders to translate business goals into shipped features ahead of schedule.</li>
  </ul>

  <h2>Certifications &amp; Education</h2>
  <ul>
    <li><strong>Verified Full-Stack Web &amp; Python Certificates</strong> — DevPath (devpath.jpsoriano.dev/verify)</li>
    <li><strong>B.S. in Computer Science / Information Technology</strong> — Your University (Year)</li>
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
- Verified Software Engineering Certificates — DevPath (add your public verify URL!)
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
