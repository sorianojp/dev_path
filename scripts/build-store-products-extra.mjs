import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const ROOT = '/Users/jpsoriano/.gemini/antigravity/scratch/openlearn';
const OUT_DIR = path.join(ROOT, '.store-artifacts');
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';

fs.mkdirSync(OUT_DIR, { recursive: true });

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
    font-size: 7.5pt; font-weight: 600; letter-spacing: 0.08em; color: #9ca3af;
    white-space: nowrap; vertical-align: bottom;
    border-bottom: 0.5pt solid #e5e7eb; padding-bottom: 6pt; margin-bottom: 6pt;
  }
  @top-right {
    content: "${runningTitle}";
    font-family: -apple-system, BlinkMacSystemFont, 'Inter', sans-serif;
    font-size: 8pt; font-weight: 500; color: #6b7280;
    white-space: nowrap; vertical-align: bottom;
    border-bottom: 0.5pt solid #e5e7eb; padding-bottom: 6pt; margin-bottom: 6pt;
  }
  @bottom-left {
    content: "devpath.jpsoriano.dev  ·  Personal License";
    font-family: 'SF Mono', ui-monospace, Menlo, monospace;
    font-size: 7.5pt; color: #9ca3af;
    white-space: nowrap; vertical-align: top;
    border-top: 0.5pt solid #e5e7eb; padding-top: 6pt;
  }
  @bottom-right {
    content: "Page " counter(page) " of " counter(pages);
    font-family: 'SF Mono', ui-monospace, Menlo, monospace;
    font-size: 8pt; font-weight: 600; color: #4b5563;
    white-space: nowrap; vertical-align: top;
    border-top: 0.5pt solid #e5e7eb; padding-top: 6pt;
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
  color: var(--text); font-size: 10pt; line-height: 1.52;
  -webkit-print-color-adjust: exact; print-color-adjust: exact;
}
.cover {
  width: 210mm; height: 297mm; padding: 24mm 20mm; background: #09090b; color: #ffffff;
  display: flex; flex-direction: column; justify-content: space-between;
  page-break-after: always; position: relative; overflow: hidden;
}
.cover-glow {
  position: absolute; top: -40mm; right: -30mm; width: 150mm; height: 150mm; border-radius: 50%;
  background: radial-gradient(circle, rgba(37, 99, 235, 0.35) 0%, rgba(37, 99, 235, 0) 70%);
}
.cover-top, .cover-mid, .cover-bottom { position: relative; z-index: 2; }
.cover-top { display: flex; align-items: center; justify-content: space-between; }
.brand { display: inline-flex; align-items: center; gap: 10px; font-size: 16pt; font-weight: 800; letter-spacing: -0.03em; }
.brand-mark {
  display: inline-flex; align-items: center; justify-content: center; width: 34px; height: 34px;
  border-radius: 9px; background: rgba(37, 99, 235, 0.18); border: 1px solid rgba(96, 165, 250, 0.4);
  font-family: 'SF Mono', ui-monospace, monospace; font-size: 11pt; color: #60a5fa;
}
.edition-pill {
  font-family: 'SF Mono', ui-monospace, monospace; font-size: 8.5pt; font-weight: 600;
  letter-spacing: 0.12em; text-transform: uppercase; color: #93c5fd;
  background: rgba(37, 99, 235, 0.15); border: 1px solid rgba(96, 165, 250, 0.3);
  padding: 5px 12px; border-radius: 999px;
}
.cover-kicker {
  font-family: 'SF Mono', ui-monospace, monospace; font-size: 9.5pt; font-weight: 600;
  letter-spacing: 0.14em; text-transform: uppercase; color: #60a5fa; margin-bottom: 14px;
}
.cover h1 { font-size: 36pt; font-weight: 800; line-height: 1.06; letter-spacing: -0.04em; color: #ffffff; margin: 0 0 18px; border: none; padding: 0; }
.cover h1 span { color: #60a5fa; }
.cover-desc { font-size: 12pt; line-height: 1.55; color: #a1a1aa; max-width: 145mm; margin: 0 0 28px; }
.cover-metrics { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; max-width: 155mm; }
.metric-card { background: rgba(255, 255, 255, 0.04); border: 1px solid rgba(255, 255, 255, 0.12); border-radius: 12px; padding: 14px 16px; }
.metric-val { font-size: 18pt; font-weight: 800; color: #ffffff; letter-spacing: -0.03em; }
.metric-lbl { margin-top: 3px; font-family: 'SF Mono', ui-monospace, monospace; font-size: 7.5pt; text-transform: uppercase; letter-spacing: 0.08em; color: #9ca3af; }
.cover-bottom { display: flex; align-items: center; justify-content: space-between; border-top: 1px solid rgba(255, 255, 255, 0.14); padding-top: 14px; font-family: 'SF Mono', ui-monospace, monospace; font-size: 8.5pt; color: #71717a; }
.section { page-break-before: always; }
.section:first-of-type { page-break-before: auto; }
.track-kicker { font-family: 'SF Mono', ui-monospace, monospace; font-size: 8pt; font-weight: 700; letter-spacing: 0.1em; color: var(--accent); text-transform: uppercase; margin-bottom: 4px; }
h1 { font-size: 19pt; font-weight: 800; letter-spacing: -0.03em; color: var(--text); margin: 0 0 12px; padding-bottom: 6px; border-bottom: 2px solid var(--text); break-after: avoid; }
h2 { font-size: 13pt; font-weight: 700; color: var(--accent-dark); margin: 16px 0 6px; padding-bottom: 3px; border-bottom: 1px solid var(--border); break-after: avoid; }
p { margin: 0 0 8px; }
ul, ol { margin: 0 0 10px 18px; padding: 0; }
li { margin-bottom: 4px; }
code { font-family: 'SF Mono', ui-monospace, Menlo, monospace; font-size: 8.5pt; background: #f1f5f9; color: #0f172a; padding: 1px 4px; border-radius: 3px; border: 0.5pt solid #e2e8f0; }
pre { background: #0f172a; color: #f8fafc; padding: 10px 13px; border-radius: 7px; margin: 8px 0 12px; font-family: 'SF Mono', ui-monospace, Menlo, monospace; font-size: 8.5pt; line-height: 1.48; white-space: pre-wrap; word-break: break-word; break-inside: avoid; }
pre code { background: transparent; border: none; padding: 0; color: inherit; font-size: inherit; }
table { width: 100%; border-collapse: collapse; margin: 10px 0 14px; font-size: 9pt; break-inside: avoid; }
th { background: var(--bg-subtle); color: var(--text); text-align: left; padding: 6px 8px; border-top: 1.5pt solid var(--text); border-bottom: 1pt solid var(--border); font-weight: 700; }
td { padding: 5.5px 8px; border-bottom: 0.5pt solid var(--border); vertical-align: top; }
tbody tr:nth-child(even) td { background: #fafafa; }
.callout { background: var(--bg-highlight); border-left: 3.5pt solid var(--accent); padding: 10px 14px; margin: 12px 0; border-radius: 0 6px 6px 0; font-size: 9.5pt; break-inside: avoid; }
.card { border: 1px solid var(--border); border-radius: 8px; padding: 10px 13px; margin-bottom: 10px; background: #ffffff; break-inside: avoid; }
.card-title { font-size: 10pt; font-weight: 700; color: var(--text); margin-bottom: 4px; }
.badge { display: inline-block; font-family: 'SF Mono', ui-monospace, monospace; font-size: 8pt; font-weight: 700; color: var(--accent); background: var(--bg-highlight); padding: 1px 6px; border-radius: 4px; margin-right: 6px; }
`;
}

function htmlToPdf(htmlStr, tmpName, pdfOutPath) {
  const htmlPath = path.join(OUT_DIR, tmpName);
  fs.writeFileSync(htmlPath, htmlStr, 'utf8');
  execFileSync(CHROME, [
    '--headless',
    '--disable-gpu',
    '--no-pdf-header-footer',
    `--print-to-pdf=${pdfOutPath}`,
    `file://${htmlPath}`,
  ]);
}

function zipDir(dir, zipPath) {
  if (fs.existsSync(zipPath)) fs.unlinkSync(zipPath);
  execFileSync('zip', ['-rq', zipPath, '.'], { cwd: dir });
  console.log('Built', zipPath, (fs.statSync(zipPath).size / 1024).toFixed(1), 'KB');
}

// ============================================================
// PRODUCT 4: Minimalist Dev Portfolio Template (₱199)
// ============================================================
const p4Dir = path.join(OUT_DIR, 'portfolio-template');
fs.mkdirSync(p4Dir, { recursive: true });

const portfolioIndex = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Your Name — Software Engineer</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@500;700&family=Plus+Jakarta+Sans:wght@400;600;700;800&display=swap" rel="stylesheet" />
  <style>
    :root { --bg:#fafaf9; --card:#ffffff; --text:#09090b; --muted:#52525b; --border:#e4e4e7; --accent:#2563eb; --accent-soft:#eff6ff; }
    [data-theme="dark"] { --bg:#09090b; --card:#111114; --text:#fafafa; --muted:#a1a1aa; --border:#27272a; --accent:#3b82f6; --accent-soft:rgba(59,130,246,0.14); }
    * { box-sizing:border-box; }
    body { margin:0; font-family:'Plus Jakarta Sans',system-ui,sans-serif; background:var(--bg); color:var(--text); line-height:1.6; }
    .wrap { max-width:960px; margin:0 auto; padding:0 24px; }
    header { position:sticky; top:0; backdrop-filter:blur(12px); border-bottom:1px solid var(--border); background:color-mix(in srgb,var(--bg) 82%,transparent); }
    .nav { height:68px; display:flex; align-items:center; justify-content:space-between; }
    .brand { display:inline-flex; align-items:center; gap:10px; font-weight:800; text-decoration:none; color:var(--text); }
    .mark { width:32px; height:32px; border-radius:9px; display:grid; place-items:center; font-family:'JetBrains Mono',monospace; font-size:12px; color:var(--accent); background:var(--accent-soft); border:1px solid color-mix(in srgb,var(--accent) 30%,transparent); }
    .links { display:flex; align-items:center; gap:20px; font-size:14px; }
    .links a { color:var(--muted); text-decoration:none; font-weight:600; }
    .links a:hover { color:var(--text); }
    .btn { display:inline-flex; align-items:center; gap:8px; padding:10px 18px; border-radius:10px; font-weight:700; font-size:14px; text-decoration:none; cursor:pointer; border:1px solid var(--border); background:var(--card); color:var(--text); }
    .btn.primary { background:var(--accent); color:#fff; border-color:var(--accent); }
    .hero { padding:64px 0 48px; display:flex; align-items:center; justify-content:space-between; gap:40px; flex-wrap:wrap-reverse; }
    .hero-copy { flex:1 1 480px; min-width:0; }
    .avatar-wrap { position:relative; flex-shrink:0; width:172px; height:172px; }
    .avatar { width:172px; height:172px; border-radius:999px; object-fit:cover; display:block; border:4px solid var(--card); box-shadow:0 0 0 1px var(--border), 0 18px 40px rgba(0,0,0,0.10); }
    .avatar-dot { position:absolute; right:10px; bottom:10px; width:22px; height:22px; border-radius:999px; background:#10b981; border:3.5px solid var(--bg); box-shadow:0 2px 8px rgba(16,185,129,0.45); }
    .kicker { font-family:'JetBrains Mono',monospace; font-size:12px; font-weight:700; color:var(--accent); letter-spacing:0.1em; text-transform:uppercase; }
    h1 { font-size:clamp(32px,5vw,52px); line-height:1.08; letter-spacing:-0.04em; margin:14px 0; }
    .lead { font-size:17px; color:var(--muted); max-width:620px; }
    .actions { margin-top:24px; display:flex; flex-wrap:wrap; gap:12px; }
    section { padding:40px 0; border-top:1px solid var(--border); }
    h2 { font-size:22px; letter-spacing:-0.03em; margin:0 0 18px; }
    .grid { display:grid; grid-template-columns:repeat(auto-fit,minmax(270px,1fr)); gap:16px; }
    .card { background:var(--card); border:1px solid var(--border); border-radius:14px; padding:20px; }
    .card h3 { margin:0 0 6px; font-size:16px; }
    .card p { margin:0 0 12px; font-size:14px; color:var(--muted); }
    .tags { display:flex; flex-wrap:wrap; gap:6px; }
    .tag { font-family:'JetBrains Mono',monospace; font-size:11px; padding:3px 8px; border-radius:6px; background:var(--accent-soft); color:var(--accent); }
    footer { padding:36px 0; border-top:1px solid var(--border); font-size:13px; color:var(--muted); display:flex; justify-content:space-between; flex-wrap:wrap; gap:12px; }
  </style>
</head>
<body>
  <header>
    <div class="wrap nav">
      <a class="brand" href="#"><span class="mark">YN</span>YourName<span style="color:var(--accent)">.</span></a>
      <div class="links">
        <a href="#projects">Projects</a>
        <a href="#certificates">Certificates</a>
        <a href="#contact">Contact</a>
        <button class="btn" onclick="document.documentElement.dataset.theme=document.documentElement.dataset.theme==='dark'?'light':'dark'">Theme</button>
      </div>
    </div>
  </header>

  <main class="wrap">
    <div class="hero">
      <div class="hero-copy">
        <div class="kicker">Software Engineer · Open to Remote Roles</div>
        <h1>Building fast, reliable web &amp; AI software.</h1>
        <p class="lead">Full-stack developer specializing in TypeScript, React, Python, and SQL. Focused on clean architecture, sub-200ms APIs, and shipping products users love.</p>
        <div class="actions">
          <a class="btn primary" href="mailto:you@email.com">Hire / Contact Me</a>
          <a class="btn" href="https://github.com/yourhandle" target="_blank">GitHub</a>
          <a class="btn" href="https://linkedin.com/in/yourhandle" target="_blank">LinkedIn</a>
        </div>
      </div>
      <!-- Replace avatar.jpg with your own square headshot -->
      <div class="avatar-wrap">
        <img class="avatar" src="avatar.jpg" alt="Your Name portrait" width="172" height="172" />
        <span class="avatar-dot" title="Open to remote roles"></span>
      </div>
    </div>

    <section id="projects">
      <h2>Featured Projects</h2>
      <div class="grid">
        <article class="card">
          <h3>SaaS Analytics Dashboard</h3>
          <p>Full-stack app with role-based auth, real-time charts, and PostgreSQL queries serving 500+ users.</p>
          <div class="tags"><span class="tag">TypeScript</span><span class="tag">React</span><span class="tag">PostgreSQL</span></div>
        </article>
        <article class="card">
          <h3>AI Document Summarizer</h3>
          <p>Python FastAPI pipeline with streaming SSE responses, structured JSON extraction, and eval tests.</p>
          <div class="tags"><span class="tag">Python</span><span class="tag">FastAPI</span><span class="tag">LLMs</span></div>
        </article>
        <article class="card">
          <h3>Automated Billing API</h3>
          <p>Idempotent webhook handler with HMAC signature verification and zero-downtime SQLite backups.</p>
          <div class="tags"><span class="tag">Node.js</span><span class="tag">Webhooks</span><span class="tag">Docker</span></div>
        </article>
      </div>
    </section>

    <section id="certificates">
      <h2>Verified DevPath Certificates</h2>
      <div class="grid">
        <article class="card">
          <h3>Full-Stack Web Engineering</h3>
          <p>Verified exam credential · ID: DP-XXXX-XXXXXX</p>
          <a class="btn" href="https://devpath.jpsoriano.dev/verify" target="_blank">Verify Credential</a>
        </article>
        <article class="card">
          <h3>Python &amp; AI Engineering</h3>
          <p>Verified exam credential · ID: DP-XXXX-XXXXXX</p>
          <a class="btn" href="https://devpath.jpsoriano.dev/verify" target="_blank">Verify Credential</a>
        </article>
      </div>
    </section>

    <section id="contact">
      <h2>Let's Work Together</h2>
      <p class="lead">Available for full-time remote engineering roles and select freelance builds. Email me at <strong>you@email.com</strong>.</p>
    </section>
  </main>

  <footer class="wrap">
    <span>© 2026 Your Name</span>
    <span>Built with DevPath Minimalist Portfolio Template</span>
  </footer>
</body>
</html>`;
fs.writeFileSync(path.join(p4Dir, 'index.html'), portfolioIndex, 'utf8');
fs.copyFileSync(path.join(ROOT, 'scripts/assets/portfolio-avatar.jpg'), path.join(p4Dir, 'avatar.jpg'));

const deployPdfHtml = `<!doctype html><html><head><meta charset="utf-8"><style>${makePublicationCss('Minimalist Dev Portfolio Deploy Guide')}</style></head><body>
<div class="cover">
  <div class="cover-glow"></div>
  <div class="cover-top">
    <div class="brand"><span class="brand-mark">DP</span><span>DevPath<span style="color:#60a5fa">.</span></span></div>
    <div class="edition-pill">PORTFOLIO TEMPLATE · A4</div>
  </div>
  <div class="cover-mid">
    <div class="cover-kicker">SHIP YOUR PORTFOLIO TODAY</div>
    <h1>Minimalist Dev<br/><span>Portfolio Guide</span></h1>
    <p class="cover-desc">Customize your zero-dependency architectural developer portfolio and deploy it free with custom HTTPS on GitHub Pages, Cloudflare Pages, or Vercel in under 5 minutes.</p>
    <div class="cover-metrics">
      <div class="metric-card"><div class="metric-val">5 Min</div><div class="metric-lbl">Deploy Time</div></div>
      <div class="metric-card"><div class="metric-val">$0/mo</div><div class="metric-lbl">Free Hosting</div></div>
      <div class="metric-card"><div class="metric-val">100</div><div class="metric-lbl">Lighthouse Ready</div></div>
    </div>
  </div>
  <div class="cover-bottom"><span>devpath.jpsoriano.dev</span><span>Personal Lifetime License</span></div>
</div>
<div class="section">
  <div class="track-kicker">QUICKSTART · STEP BY STEP</div>
  <h1>Customize &amp; Deploy in 5 Minutes</h1>
  <h2>1. Customize <code>index.html</code></h2>
  <ul>
    <li>Replace <code>YourName</code>, initials <code>YN</code>, email, GitHub, and LinkedIn URLs.</li>
    <li>Replace <code>avatar.jpg</code> with your own square portrait photo (keep the same filename).</li>
    <li>Swap the 3 project cards with your real GitHub repos and live demos.</li>
    <li>Paste your real DevPath Certificate IDs and <code>https://devpath.jpsoriano.dev/verify?id=...</code> links in the Certificates section.</li>
  </ul>
  <h2>2. Deploy Free on Cloudflare Pages (Fastest)</h2>
  <ol>
    <li>Go to <strong>dash.cloudflare.com</strong> -> Workers &amp; Pages -> Create -> Pages -> Direct Upload.</li>
    <li>Drag the folder containing <code>index.html</code> and click <strong>Deploy site</strong>.</li>
    <li>Your portfolio is live worldwide with free SSL in 15 seconds.</li>
  </ol>
  <h2>3. Or Deploy Free on GitHub Pages</h2>
  <pre><code>git init
git add index.html
git commit -m "Launch developer portfolio"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_USERNAME.github.io.git
git push -u origin main</code></pre>
  <div class="callout"><strong>Pro Tip:</strong> Add your live portfolio URL to the top of your ATS resume, your GitHub bio, and your LinkedIn Featured section.</div>
</div>
</body></html>`;
htmlToPdf(deployPdfHtml, 'p4-deploy.html', path.join(p4Dir, '01-Deploy-Guide-5-Minutes.pdf'));
zipDir(p4Dir, path.join(OUT_DIR, 'devpath-minimalist-portfolio-template.zip'));

// ============================================================
// PRODUCT 5: AI Coding Workflow & AGENTS.md Vault (₱149)
// ============================================================
const p5Dir = path.join(OUT_DIR, 'ai-coding-vault');
const p5TplDir = path.join(p5Dir, 'templates');
fs.mkdirSync(p5TplDir, { recursive: true });

fs.writeFileSync(path.join(p5TplDir, 'AGENTS-fullstack-web.md'), `# Full-Stack Web Engineering Rules (AGENTS.md)
- Always run \`npm run build\` and typecheck before marking a task complete.
- Never commit \`.env\`, API keys, or secrets.
- Prefer small, pure functions and explicit TypeScript interfaces over \`any\`.
- Validate all external inputs at API boundaries; never trust client-supplied prices or roles.
- Keep UI components accessible (semantic HTML, keyboard focus, proper labels).
`, 'utf8');

fs.writeFileSync(path.join(p5TplDir, 'AGENTS-laravel-php.md'), `# Laravel / PHP Engineering Rules (AGENTS.md)
- Use FormRequest classes for validation and Eloquent eager loading (\`with()\`) to prevent N+1 queries.
- Never run \`migrate:fresh\` on staging or production databases.
- Always run \`php artisan test\` before finishing changes.
- Keep controllers thin; move domain logic into dedicated Service or Action classes.
`, 'utf8');

fs.writeFileSync(path.join(p5TplDir, 'AGENTS-python-ai.md'), `# Python & AI Engineering Rules (AGENTS.md)
- Pin dependencies and use virtual environments (\`uv\` or \`venv\`).
- Use Pydantic models for structured LLM outputs and API payloads.
- Always enforce auth and tenant checks in server code, never inside system prompts.
- Add pytest unit tests for every bug fix and edge case.
`, 'utf8');

fs.writeFileSync(path.join(p5TplDir, 'AGENTS-flutter-mobile.md'), `# Flutter & Dart Engineering Rules (AGENTS.md)
- Run \`dart analyze\` and \`flutter test\` before finishing a feature.
- Separate UI widgets, state management, and data repositories cleanly.
- Use \`const\` constructors wherever possible and dispose controllers in \`dispose()\`.
`, 'utf8');

const aiVaultHtml = `<!doctype html><html><head><meta charset="utf-8"><style>${makePublicationCss('AI Coding Workflow & AGENTS.md Vault')}</style></head><body>
<div class="cover">
  <div class="cover-glow"></div>
  <div class="cover-top">
    <div class="brand"><span class="brand-mark">DP</span><span>DevPath<span style="color:#60a5fa">.</span></span></div>
    <div class="edition-pill">AI WORKFLOW VAULT · A4</div>
  </div>
  <div class="cover-mid">
    <div class="cover-kicker">SHIP 3X FASTER WITHOUT SPAGHETTI CODE</div>
    <h1>AI Coding Prompts<br/><span>&amp; AGENTS.md Vault</span></h1>
    <p class="cover-desc">Battle-tested engineering prompts and drop-in AGENTS.md / CLAUDE.md rule files for Claude, Gemini, Cursor, and Antigravity across Web, Laravel, Python, and Flutter.</p>
    <div class="cover-metrics">
      <div class="metric-card"><div class="metric-val">4</div><div class="metric-lbl">AGENTS.md Files</div></div>
      <div class="metric-card"><div class="metric-val">6</div><div class="metric-lbl">Core Workflows</div></div>
      <div class="metric-card"><div class="metric-val">A4</div><div class="metric-lbl">Print-Ready PDF</div></div>
    </div>
  </div>
  <div class="cover-bottom"><span>devpath.jpsoriano.dev</span><span>Personal Lifetime License</span></div>
</div>

<div class="section">
  <div class="track-kicker">WORKFLOW 01 · ARCHITECTURE &amp; PLANNING</div>
  <h1>High-Leverage Engineering Prompts</h1>

  <div class="card">
    <div class="card-title"><span class="badge">P01</span>Spec-First Feature Blueprint</div>
    <pre><code>Before editing any files, read the relevant modules and propose a minimal plan:
1. Exact files to touch and why.
2. Data model / API contract changes.
3. Edge cases and failure modes.
4. Verification commands to prove it works.
Wait for my approval before writing code.</code></pre>
  </div>

  <div class="card">
    <div class="card-title"><span class="badge">P02</span>Root-Cause Debugging (No Guessing)</div>
    <pre><code>Reproduce the bug first and identify the exact root cause with line numbers.
Do NOT apply speculative band-aids. Explain WHY it fails, apply the smallest clean
fix, and add a regression test that fails before the fix and passes after.</code></pre>
  </div>

  <div class="card">
    <div class="card-title"><span class="badge">P03</span>SQL &amp; Query Performance Audit</div>
    <pre><code>Audit these queries and schema for:
1. Missing composite indexes and full table scans.
2. N+1 query loops inside handlers.
3. Unbounded SELECTs missing LIMIT / pagination.
Return exact CREATE INDEX statements and expected read/write trade-offs.</code></pre>
  </div>
</div>

<div class="section">
  <div class="track-kicker">WORKFLOW 02 · SECURITY, REVIEW &amp; REFACTORING</div>
  <h1>Production Guardrail Prompts</h1>

  <div class="card">
    <div class="card-title"><span class="badge">P04</span>Pre-Deploy Security Review</div>
    <pre><code>Review my git diff like a senior security engineer. Check for:
- Broken auth / IDOR (missing ownership checks)
- SQL injection, XSS, CSRF, or SSRF
- Exposed secrets, tokens, or verbose stack traces
- Non-idempotent payment or webhook handlers
Report only real exploitable findings with exact file:line fixes.</code></pre>
  </div>

  <div class="card">
    <div class="card-title"><span class="badge">P05</span>Zero-Behavior-Change Refactor</div>
    <pre><code>Refactor this module for clarity without changing any external API or behavior.
Keep diffs surgical. Run the full test suite before and after and report results.</code></pre>
  </div>

  <div class="callout">
    <strong>Included Templates:</strong> Drop the matching file from <code>/templates/</code> into your repository root as <code>AGENTS.md</code> or <code>CLAUDE.md</code> so every AI coding session follows your exact standards automatically.
  </div>
</div>
</body></html>`;
htmlToPdf(aiVaultHtml, 'p5-ai-vault.html', path.join(p5Dir, '01-DevPath-AI-Engineering-Playbook.pdf'));
zipDir(p5Dir, path.join(OUT_DIR, 'devpath-ai-coding-prompt-vault.zip'));

// ============================================================
// PRODUCT 6: Remote & Freelance Dev Starter Kit (₱249)
// ============================================================
const p6Dir = path.join(OUT_DIR, 'remote-freelance-kit');
fs.mkdirSync(p6Dir, { recursive: true });

const freelancePdfHtml = `<!doctype html><html><head><meta charset="utf-8"><style>${makePublicationCss('Remote & Freelance Dev Starter Kit')}</style></head><body>
<div class="cover">
  <div class="cover-glow"></div>
  <div class="cover-top">
    <div class="brand"><span class="brand-mark">DP</span><span>DevPath<span style="color:#60a5fa">.</span></span></div>
    <div class="edition-pill">REMOTE &amp; FREELANCE · A4</div>
  </div>
  <div class="cover-mid">
    <div class="cover-kicker">FROM LOCAL TO GLOBAL USD INCOME</div>
    <h1>Remote &amp; Freelance<br/><span>Dev Starter Kit</span></h1>
    <p class="cover-desc">Practical pricing tiers, client acquisition playbooks, winning proposal frameworks, milestone contracts, and A4 print-ready USD/PHP invoices built for Filipino and global developers.</p>
    <div class="cover-metrics">
      <div class="metric-card"><div class="metric-val">USD</div><div class="metric-lbl">Global Rate Guide</div></div>
      <div class="metric-card"><div class="metric-val">4 Files</div><div class="metric-lbl">Ready Templates</div></div>
      <div class="metric-card"><div class="metric-val">A4</div><div class="metric-lbl">Invoice + Guide</div></div>
    </div>
  </div>
  <div class="cover-bottom"><span>devpath.jpsoriano.dev</span><span>Personal Lifetime License</span></div>
</div>

<div class="section">
  <div class="track-kicker">PART 01 · PRICING &amp; POSITIONING</div>
  <h1>Global Remote &amp; Freelance Rate Benchmarks</h1>
  <table>
    <thead><tr><th>Tier</th><th>Hourly (USD)</th><th>Fixed Project</th><th>Monthly Retainer</th></tr></thead>
    <tbody>
      <tr><td><strong>Junior / First Clients</strong></td><td>$15 - $25 / hr</td><td>$300 - $800</td><td>$1,200 - $1,800 / mo</td></tr>
      <tr><td><strong>Mid-Level Full-Stack</strong></td><td>$30 - $50 / hr</td><td>$1,200 - $3,500</td><td>$2,500 - $4,000 / mo</td></tr>
      <tr><td><strong>Senior / AI &amp; Systems</strong></td><td>$60 - $100+ / hr</td><td>$4,000 - $12,000+</td><td>$5,000 - $8,000+ / mo</td></tr>
    </tbody>
  </table>
  <div class="callout">
    <strong>Golden Payment Rule:</strong> Never start coding without a <strong>50% upfront deposit</strong> (or funded milestone) and written scope boundaries. Deliver final production credentials/source upon final 50% settlement.
  </div>
  <h2>5 Discovery Questions That Close Clients</h2>
  <ol>
    <li>What business goal or bottleneck should this project solve in the next 90 days?</li>
    <li>Who are the exact users, and what does "done" look like for v1?</li>
    <li>Do you have existing designs, APIs, or hosting, or should I handle end-to-end?</li>
    <li>What is your target launch date and budget range so I can scope the highest-ROI v1?</li>
    <li>Who will approve milestones weekly so we keep momentum fast?</li>
  </ol>
</div>
</body></html>`;
htmlToPdf(freelancePdfHtml, 'p6-freelance.html', path.join(p6Dir, '01-Remote-Freelance-Playbook.pdf'));

const invoiceHtml = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<title>Freelance Developer Invoice (A4) - DevPath Template</title>
<style>
  @page { size: A4 portrait; margin: 18mm; }
  body { font-family: -apple-system, BlinkMacSystemFont, 'Inter', sans-serif; color: #111827; max-width: 210mm; margin: 20px auto; padding: 0 16px; font-size: 10pt; line-height: 1.5; }
  .top { display: flex; justify-content: space-between; align-items: flex-start; border-bottom: 2px solid #111827; padding-bottom: 14px; }
  h1 { margin: 0; font-size: 22pt; letter-spacing: -0.03em; }
  .mono { font-family: ui-monospace, monospace; font-size: 9pt; color: #4b5563; }
  .cols { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin: 20px 0; }
  table { width: 100%; border-collapse: collapse; margin: 16px 0; }
  th { text-align: left; background: #f8fafc; padding: 8px; border-bottom: 2px solid #111827; font-size: 9pt; text-transform: uppercase; }
  td { padding: 8px; border-bottom: 1px solid #e5e7eb; }
  .right { text-align: right; }
  .total { font-size: 14pt; font-weight: 800; color: #2563eb; }
  .box { margin-top: 24px; padding: 12px 14px; background: #f8fafc; border: 1px solid #e5e7eb; border-radius: 8px; font-size: 9pt; }
  @media print { body { margin: 0; padding: 0; } }
</style>
</head>
<body>
  <div class="top">
    <div><h1>INVOICE</h1><div class="mono">INV-2026-001 · Issued: YYYY-MM-DD</div></div>
    <div class="right"><strong>YOUR FULL NAME</strong><br/><span class="mono">Software Engineering Services<br/>you@email.com · yourportfolio.dev</span></div>
  </div>
  <div class="cols">
    <div><strong>Bill To:</strong><br/>Client Name / Company<br/>client@company.com</div>
    <div class="right"><strong>Payment Due:</strong> Upon Receipt (Net 7)<br/><strong>Currency:</strong> USD / PHP</div>
  </div>
  <table>
    <thead><tr><th>Deliverable / Milestone</th><th class="right">Qty</th><th class="right">Rate</th><th class="right">Amount</th></tr></thead>
    <tbody>
      <tr><td>Milestone 1: Architecture, UI &amp; Database Setup (50% Deposit)</td><td class="right">1</td><td class="right">$750.00</td><td class="right">$750.00</td></tr>
      <tr><td>Milestone 2: API Integration, Testing &amp; Production Deploy</td><td class="right">1</td><td class="right">$750.00</td><td class="right">$750.00</td></tr>
      <tr><td colspan="3" class="right"><strong>Total Due</strong></td><td class="right total">$1,500.00</td></tr>
    </tbody>
  </table>
  <div class="box">
    <strong>Payment Details:</strong> Wise / Local Bank Transfer / GCash / PayPal — Account Name: YOUR NAME · Account #: XXXX-XXXX-XXXX. Thank you for your business!
  </div>
</body>
</html>`;
fs.writeFileSync(path.join(p6Dir, '02-Freelance-Invoice-Template-A4.html'), invoiceHtml, 'utf8');

fs.writeFileSync(path.join(p6Dir, '03-Client-Proposal-Template.md'), `# Project Proposal: [Project Name]
Prepared for **[Client Name]** by **[Your Name]**

## 1. Goal
Build and launch [Core Product/Feature] to help [Client] achieve [Measurable Outcome] within [X Weeks].

## 2. Scope & Deliverables
- Responsive frontend UI + dark/light styling
- Backend API + database schema + authentication
- Production deployment, SSL, and 14 days post-launch bug support

## 3. Timeline & Investment
- **Week 1:** Architecture, UI prototype, core data flow
- **Week 2:** Full feature build, testing, and production deploy
- **Total Fixed Investment:** $[Amount] (50% deposit to start, 50% on final delivery)
`, 'utf8');

fs.writeFileSync(path.join(p6Dir, '04-Freelance-Service-Agreement.md'), `# Simple Freelance Software Agreement (Template)
*Note: Informational template, not legal advice.*

1. **Scope:** Contractor agrees to deliver the items listed in the attached Proposal. Requests outside scope are quoted separately.
2. **Payment:** 50% non-refundable deposit before work begins; 50% upon staging approval prior to final production transfer.
3. **IP Ownership:** Upon full payment, all custom code written for this project transfers to the Client.
4. **Revisions:** Includes up to 2 rounds of reasonable feedback per milestone.
`, 'utf8');

zipDir(p6Dir, path.join(OUT_DIR, 'devpath-remote-freelance-starter-kit.zip'));
