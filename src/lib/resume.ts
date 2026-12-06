export interface ResumeCertificate {
  courseTitle: string;
  score: number;
  certId: string;
  issuedAt: string;
}

export interface ResumeData {
  fullName: string;
  email: string;
  profileUrl?: string;
  completedTracks: string[];
  completedLessonsCount: number;
  solvedChallengesCount: number;
  certificates: ResumeCertificate[];
}

function esc(val: string): string {
  return val
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function printProDeveloperResume(data: ResumeData): void {
  const win = window.open('', '_blank', 'width=900,height=1050');
  if (!win) {
    alert('Please allow pop-ups to generate your printable ATS Developer Resume PDF.');
    return;
  }

  const skillsHtml = data.completedTracks.length
    ? data.completedTracks.map((t) => `<span class="tag">${esc(t)}</span>`).join('')
    : '<span class="muted">Complete tracks on DevPath to populate verified skills.</span>';

  const certsHtml = data.certificates.length
    ? data.certificates
        .map(
          (c) => `
          <div class="row">
            <div>
              <strong>${esc(c.courseTitle)}</strong>
              <div class="sub">DevPath Verified Certification · Exam Score: ${c.score}% · ID: ${esc(c.certId)}</div>
              <div class="link">https://devpath.jpsoriano.dev/verify?id=${esc(c.certId)}</div>
            </div>
            <div class="date">${esc(c.issuedAt)}</div>
          </div>`
        )
        .join('')
    : '<p class="muted">Pass any track Final Exam (80%+) on DevPath to list verified credentials here.</p>';

  const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <title>${esc(data.fullName)} - Software Engineering Resume</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; padding: 36px 44px; font-family: Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; color: #0f172a; line-height: 1.5; background: #fff; }
    .top { border-bottom: 2px solid #0f172a; padding-bottom: 14px; margin-bottom: 22px; display: flex; justify-content: space-between; align-items: flex-end; gap: 16px; }
    h1 { margin: 0; font-size: 28px; font-weight: 800; letter-spacing: -0.02em; }
    .contact { font-size: 13px; color: #475569; margin-top: 4px; }
    .badge { font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.08em; color: #2563eb; border: 1.5px solid #2563eb; border-radius: 999px; padding: 4px 10px; white-space: nowrap; }
    h2 { font-size: 13px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.1em; color: #2563eb; border-bottom: 1px solid #e2e8f0; padding-bottom: 6px; margin: 22px 0 12px; }
    .summary { font-size: 14px; color: #334155; margin: 0; }
    .tags { display: flex; flex-wrap: wrap; gap: 8px; }
    .tag { font-size: 12px; font-weight: 600; background: #f1f5f9; border: 1px solid #cbd5e1; color: #0f172a; padding: 4px 10px; border-radius: 6px; }
    .row { display: flex; justify-content: space-between; align-items: flex-start; gap: 16px; padding: 10px 0; border-bottom: 1px solid #f1f5f9; }
    .row:last-child { border-bottom: none; }
    .sub { font-size: 13px; color: #475569; margin-top: 2px; }
    .link { font-size: 12px; color: #2563eb; font-family: ui-monospace, SFMono-Regular, Menlo, monospace; margin-top: 2px; }
    .date { font-size: 12px; font-weight: 600; color: #64748b; white-space: nowrap; }
    .metrics { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; margin-top: 8px; }
    .metric { border: 1px solid #e2e8f0; border-radius: 10px; padding: 12px 14px; }
    .metric b { display: block; font-size: 20px; color: #0f172a; }
    .metric span { font-size: 12px; color: #64748b; }
    .muted { font-size: 13px; color: #64748b; }
    .no-print { margin-top: 28px; padding-top: 16px; border-top: 1px dashed #cbd5e1; display: flex; gap: 10px; }
    .btn { background: #2563eb; color: #fff; border: 0; padding: 10px 18px; border-radius: 10px; font-size: 13px; font-weight: 700; cursor: pointer; }
    @media print { .no-print { display: none; } body { padding: 20px 28px; } }
  </style>
</head>
<body>
  <div class="top">
    <div>
      <h1>${esc(data.fullName)}</h1>
      <div class="contact">
        ${esc(data.email)}${data.profileUrl ? ` · ${esc(data.profileUrl)}` : ''}
      </div>
    </div>
    <div class="badge">DevPath Pro Verified</div>
  </div>

  <h2>Technical Summary</h2>
  <p class="summary">
    Software engineering learner and builder with ${data.completedLessonsCount} completed interactive lessons,
    ${data.solvedChallengesCount} auto-graded coding challenges solved, and ${data.certificates.length}
    publicly verifiable technical certifications on DevPath.
  </p>

  <div class="metrics">
    <div class="metric"><b>${data.completedLessonsCount}</b><span>Interactive Lessons Completed</span></div>
    <div class="metric"><b>${data.solvedChallengesCount}</b><span>Auto-Graded Challenges Solved</span></div>
    <div class="metric"><b>${data.certificates.length}</b><span>Verified Certifications</span></div>
  </div>

  <h2>Verified Technical Tracks &amp; Skills</h2>
  <div class="tags">${skillsHtml}</div>

  <h2>Verified Certifications</h2>
  ${certsHtml}

  <div class="no-print">
    <button class="btn" onclick="window.print()">Print / Save as PDF</button>
  </div>
</body>
</html>`;

  win.document.open();
  win.document.write(html);
  win.document.close();
}
