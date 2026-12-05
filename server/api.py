#!/usr/bin/env python3
"""
DevPath lightweight API server (Python 3 stdlib + SQLite, ~15 MB RAM).
Provides:
  - GET  /api/health
  - POST /api/run                 (live compiler proxy for C, C++, Java 21, C# .NET 8, TS, Node, Bash)
  - POST /api/auth/register       (learner account creation with PBKDF2-HMAC-SHA256)
  - POST /api/auth/login          (learner login returning bearer token + synced progress)
  - GET  /api/progress            (fetch cloud-synced progress)
  - PUT  /api/progress            (save cloud-synced progress)
  - POST /api/certificates        (register a public verifiable certificate)
  - GET  /api/certificates/<id>   (verify a certificate by ID)
"""

from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from datetime import datetime, timedelta, timezone
from urllib.parse import parse_qs, quote, urlparse
import hashlib
import hmac
import html as html_lib
import json
import os
import re
import secrets
import sqlite3
import subprocess
import threading
import time
import urllib.error
import urllib.request

PORT = int(os.environ.get("DEVPATH_PORT", os.environ.get("SKILLFORGE_PORT", "8787")))
DB_PATH = os.environ.get("DEVPATH_DB", os.environ.get("SKILLFORGE_DB", "/var/lib/devpath/devpath.db"))
WEB_ROOT = os.environ.get("DEVPATH_WEB_ROOT", "/var/www/devpath")
ADMIN_KEY = os.environ.get("DEVPATH_ADMIN_KEY", "")
LS_WEBHOOK_SECRET = os.environ.get("LEMONSQUEEZY_WEBHOOK_SECRET", "")
LS_CERT_URL = os.environ.get("LEMONSQUEEZY_CERT_URL", "")
LS_MONTHLY_URL = os.environ.get("LEMONSQUEEZY_MONTHLY_URL", "")
LS_YEARLY_URL = os.environ.get("LEMONSQUEEZY_YEARLY_URL", "")
LS_LIFETIME_URL = os.environ.get("LEMONSQUEEZY_LIFETIME_URL", "")
GCASH_NUMBER = os.environ.get("DEVPATH_GCASH_NUMBER", "")
GCASH_NAME = os.environ.get("DEVPATH_GCASH_NAME", "JP Soriano")
GCASH_QR_URL = os.environ.get("DEVPATH_GCASH_QR_URL", "")
MAYA_NUMBER = os.environ.get("DEVPATH_MAYA_NUMBER", "")
MAYA_QR_URL = os.environ.get("DEVPATH_MAYA_QR_URL", "")
WANDBOX_URL = "https://wandbox.org/api/compile.json"
TZ_UTC8 = timezone(timedelta(hours=8))


def render_certificate_og_svg(
    cert_id: str,
    learner_name: str,
    course_title: str,
    score: int,
    issued_at: str,
) -> str:
    safe_name = html_lib.escape((learner_name or "DevPath Scholar").strip()[:60])
    safe_course = html_lib.escape((course_title or "Software Engineering").strip()[:64])
    safe_date = html_lib.escape((issued_at or "").strip()[:32])
    safe_id = html_lib.escape(cert_id.strip()[:40])
    name_size = 52 if len(safe_name) <= 24 else (42 if len(safe_name) <= 34 else 34)
    course_size = 34 if len(safe_course) <= 34 else 28

    return f'''<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#f8fafc" />
      <stop offset="100%" stop-color="#eff6ff" />
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#bg)" />
  <rect x="28" y="28" width="1144" height="574" rx="22" fill="#ffffff" stroke="#2563eb" stroke-width="6" />
  <rect x="44" y="44" width="1112" height="542" rx="14" fill="none" stroke="#e2e8f0" stroke-width="2" />

  <rect x="562" y="68" width="76" height="76" rx="18" fill="#2563eb" />
  <text x="600" y="119" text-anchor="middle" fill="#ffffff" font-family="Liberation Sans, DejaVu Sans, sans-serif" font-size="34" font-weight="bold">DP</text>

  <text x="600" y="182" text-anchor="middle" fill="#2563eb" font-family="Liberation Sans, DejaVu Sans, sans-serif" font-size="16" font-weight="bold" letter-spacing="4">DEVPATH · CERTIFICATE OF COMPLETION</text>

  <text x="600" y="232" text-anchor="middle" fill="#475569" font-family="Liberation Sans, DejaVu Sans, sans-serif" font-size="20">This certifies that</text>

  <text x="600" y="298" text-anchor="middle" fill="#0f172a" font-family="Liberation Sans, DejaVu Sans, sans-serif" font-size="{name_size}" font-weight="bold">{safe_name}</text>
  <line x1="260" y1="320" x2="940" y2="320" stroke="#cbd5e1" stroke-width="2" />

  <text x="600" y="366" text-anchor="middle" fill="#475569" font-family="Liberation Sans, DejaVu Sans, sans-serif" font-size="20">has successfully passed the final exam with a score of {int(score)}% for</text>

  <text x="600" y="420" text-anchor="middle" fill="#2563eb" font-family="Liberation Sans, DejaVu Sans, sans-serif" font-size="{course_size}" font-weight="bold">{safe_course}</text>

  <text x="210" y="514" text-anchor="middle" fill="#0f172a" font-family="Liberation Sans, DejaVu Sans, sans-serif" font-size="18" font-weight="bold">{safe_date}</text>
  <line x1="110" y1="528" x2="310" y2="528" stroke="#94a3b8" stroke-width="1.5" />
  <text x="210" y="552" text-anchor="middle" fill="#64748b" font-family="Liberation Sans, DejaVu Sans, sans-serif" font-size="14">Date Issued</text>

  <text x="600" y="514" text-anchor="middle" fill="#0f172a" font-family="DejaVu Sans Mono, monospace" font-size="16" font-weight="bold">{safe_id}</text>
  <line x1="470" y1="528" x2="730" y2="528" stroke="#94a3b8" stroke-width="1.5" />
  <text x="600" y="552" text-anchor="middle" fill="#64748b" font-family="Liberation Sans, DejaVu Sans, sans-serif" font-size="14">Verified Certificate ID</text>

  <text x="990" y="514" text-anchor="middle" fill="#0f172a" font-family="Liberation Sans, DejaVu Sans, sans-serif" font-size="18" font-weight="bold">devpath.mycampus.ph</text>
  <line x1="875" y1="528" x2="1105" y2="528" stroke="#94a3b8" stroke-width="1.5" />
  <text x="990" y="552" text-anchor="middle" fill="#64748b" font-family="Liberation Sans, DejaVu Sans, sans-serif" font-size="14">Verified Credential</text>
</svg>'''


def render_certificate_og_png(
    cert_id: str,
    learner_name: str,
    course_title: str,
    score: int,
    issued_at: str,
) -> bytes:
    svg_data = render_certificate_og_svg(cert_id, learner_name, course_title, score, issued_at).encode("utf-8")
    proc = subprocess.run(
        ["rsvg-convert", "-w", "1200", "-h", "630", "-f", "png"],
        input=svg_data,
        stdout=subprocess.PIPE,
        stderr=subprocess.PIPE,
        timeout=10,
        check=True,
    )
    return proc.stdout


def inject_certificate_og_html(
    raw_html: str,
    cert_id: str,
    learner_name: str,
    course_title: str,
    score: int,
    issued_at: str,
) -> str:
    safe_title = html_lib.escape(f"{learner_name} | {course_title} Certificate | DevPath", quote=True)
    safe_desc = html_lib.escape(
        f"Verified DevPath certificate earned by {learner_name} for completing {course_title} ({int(score)}%, issued {issued_at}).",
        quote=True,
    )
    safe_alt = html_lib.escape(f"DevPath Certificate of Completion for {learner_name} in {course_title}", quote=True)
    cert_url = f"https://devpath.mycampus.ph/verify?id={quote(cert_id, safe='')}"
    og_img = f"https://devpath.mycampus.ph/api/certificates/{quote(cert_id, safe='')}/og.png"

    out = re.sub(r"<title>[^<]*</title>", f"<title>{safe_title}</title>", raw_html, count=1)
    replacements = [
        (r'<meta\s+name="description"\s+content="[^"]*"\s*/?>', f'<meta name="description" content="{safe_desc}" />'),
        (r'<meta\s+property="og:title"\s+content="[^"]*"\s*/?>', f'<meta property="og:title" content="{safe_title}" />'),
        (r'<meta\s+property="og:description"\s+content="[^"]*"\s*/?>', f'<meta property="og:description" content="{safe_desc}" />'),
        (r'<meta\s+property="og:url"\s+content="[^"]*"\s*/?>', f'<meta property="og:url" content="{cert_url}" />'),
        (r'<meta\s+property="og:image"\s+content="[^"]*"\s*/?>', f'<meta property="og:image" content="{og_img}" />'),
        (r'<meta\s+property="og:image:alt"\s+content="[^"]*"\s*/?>', f'<meta property="og:image:alt" content="{safe_alt}" />'),
        (r'<meta\s+name="twitter:title"\s+content="[^"]*"\s*/?>', f'<meta name="twitter:title" content="{safe_title}" />'),
        (r'<meta\s+name="twitter:description"\s+content="[^"]*"\s*/?>', f'<meta name="twitter:description" content="{safe_desc}" />'),
        (r'<meta\s+name="twitter:image"\s+content="[^"]*"\s*/?>', f'<meta name="twitter:image" content="{og_img}" />'),
    ]
    for pattern, repl in replacements:
        out = re.sub(pattern, repl, out, count=1)
    return out


def format_utc8_str(ts_str: str) -> str:
    """Convert legacy 'YYYY-MM-DD HH:MM UTC' strings to UTC+8 on read."""
    if ts_str and ts_str.endswith(" UTC"):
        try:
            dt = datetime.strptime(ts_str, "%Y-%m-%d %H:%M UTC").replace(tzinfo=timezone.utc)
            return dt.astimezone(TZ_UTC8).strftime("%Y-%m-%d %H:%M UTC+8")
        except Exception:
            return ts_str
    return ts_str

COMPILERS = {
    "c": {"compiler": "gcc-13.2.0-c", "options": "warning,c11"},
    "cpp": {"compiler": "gcc-13.2.0", "options": "warning,c++20"},
    "java": {"compiler": "openjdk-jdk-21+35", "options": ""},
    "csharp": {"compiler": "mono-6.12.0.199", "options": ""},
    "ts": {"compiler": "typescript-5.6.2", "options": ""},
    "node": {"compiler": "nodejs-20.17.0", "options": ""},
    "bash": {"compiler": "bash", "options": ""},
    "go": {"compiler": "go-1.22.8", "options": ""},
    "rust": {"compiler": "rust-1.85.1", "options": ""},
}

RATE_LOCK = threading.Lock()
RATE_BUCKETS: dict[str, list[float]] = {}
DB_LOCK = threading.Lock()


def init_db() -> None:
    os.makedirs(os.path.dirname(DB_PATH), exist_ok=True)
    with sqlite3.connect(DB_PATH) as conn:
        conn.executescript(
            """
            CREATE TABLE IF NOT EXISTS users (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                email TEXT UNIQUE NOT NULL,
                name TEXT NOT NULL,
                password_hash TEXT NOT NULL,
                salt TEXT NOT NULL,
                token TEXT UNIQUE NOT NULL,
                progress_json TEXT NOT NULL DEFAULT '{}',
                updated_at INTEGER NOT NULL
            );

            CREATE TABLE IF NOT EXISTS certificates (
                cert_id TEXT PRIMARY KEY,
                learner_name TEXT NOT NULL,
                course_slug TEXT NOT NULL,
                course_title TEXT NOT NULL,
                score INTEGER NOT NULL,
                total INTEGER NOT NULL,
                issued_at TEXT NOT NULL
            );

            CREATE TABLE IF NOT EXISTS page_events (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                event_type TEXT NOT NULL,
                path TEXT NOT NULL,
                course_slug TEXT NOT NULL DEFAULT '',
                meta TEXT NOT NULL DEFAULT '',
                day TEXT NOT NULL,
                created_at INTEGER NOT NULL
            );
            CREATE INDEX IF NOT EXISTS idx_events_type_day ON page_events(event_type, day);
            CREATE INDEX IF NOT EXISTS idx_events_course ON page_events(course_slug);

            CREATE TABLE IF NOT EXISTS feedback (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                kind TEXT NOT NULL,
                message TEXT NOT NULL,
                page_path TEXT NOT NULL DEFAULT '',
                contact TEXT NOT NULL DEFAULT '',
                created_at TEXT NOT NULL
            );
            """
        )
        # Safe additive migrations for public learner profiles & DevPath Pro billing
        for col_sql in [
            "ALTER TABLE users ADD COLUMN handle TEXT",
            "ALTER TABLE users ADD COLUMN bio TEXT NOT NULL DEFAULT ''",
            "ALTER TABLE users ADD COLUMN is_public INTEGER NOT NULL DEFAULT 0",
            "ALTER TABLE users ADD COLUMN plan TEXT NOT NULL DEFAULT 'free'",
            "ALTER TABLE users ADD COLUMN plan_status TEXT NOT NULL DEFAULT ''",
            "ALTER TABLE users ADD COLUMN ls_customer_id TEXT NOT NULL DEFAULT ''",
            "ALTER TABLE users ADD COLUMN ls_subscription_id TEXT NOT NULL DEFAULT ''",
            "ALTER TABLE users ADD COLUMN plan_renews_at TEXT NOT NULL DEFAULT ''",
            "ALTER TABLE certificates ADD COLUMN is_paid INTEGER NOT NULL DEFAULT 0",
            "ALTER TABLE certificates ADD COLUMN ls_order_id TEXT NOT NULL DEFAULT ''",
        ]:
            try:
                conn.execute(col_sql)
            except sqlite3.OperationalError:
                pass
        conn.execute(
            """
            CREATE TABLE IF NOT EXISTS pending_pro_grants (
                email TEXT PRIMARY KEY,
                plan_status TEXT NOT NULL DEFAULT 'active',
                ls_customer_id TEXT NOT NULL DEFAULT '',
                ls_subscription_id TEXT NOT NULL DEFAULT '',
                plan_renews_at TEXT NOT NULL DEFAULT '',
                created_at TEXT NOT NULL
            )
            """
        )
        conn.execute(
            """
            CREATE TABLE IF NOT EXISTS cert_payments (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                cert_id TEXT NOT NULL,
                learner_name TEXT NOT NULL,
                course_title TEXT NOT NULL,
                email TEXT NOT NULL DEFAULT '',
                method TEXT NOT NULL DEFAULT 'gcash',
                reference_no TEXT NOT NULL,
                amount_php INTEGER NOT NULL DEFAULT 49,
                status TEXT NOT NULL DEFAULT 'pending',
                created_at TEXT NOT NULL
            )
            """
        )
        conn.execute("CREATE INDEX IF NOT EXISTS idx_cert_payments_cert_id ON cert_payments(cert_id)")
        conn.execute(
            "CREATE UNIQUE INDEX IF NOT EXISTS idx_users_handle ON users(handle) WHERE handle IS NOT NULL AND handle != ''"
        )
        conn.commit()


def log_event(event_type: str, path: str, course_slug: str = "", meta: str = "") -> None:
    day = datetime.now(TZ_UTC8).strftime("%Y-%m-%d")
    try:
        with DB_LOCK, sqlite3.connect(DB_PATH) as conn:
            conn.execute(
                "INSERT INTO page_events (event_type, path, course_slug, meta, day, created_at) VALUES (?, ?, ?, ?, ?, ?)",
                (event_type[:24], path[:200], course_slug[:80], meta[:80], day, int(time.time())),
            )
            conn.commit()
    except Exception:
        pass


def get_admin_stats() -> dict:
    today = datetime.now(TZ_UTC8).strftime("%Y-%m-%d")
    days = [
        (datetime.now(TZ_UTC8) - timedelta(days=i)).strftime("%Y-%m-%d")
        for i in range(13, -1, -1)
    ]
    with DB_LOCK, sqlite3.connect(DB_PATH) as conn:
        total_views = conn.execute(
            "SELECT COUNT(*) FROM page_events WHERE event_type = 'view'"
        ).fetchone()[0]
        today_views = conn.execute(
            "SELECT COUNT(*) FROM page_events WHERE event_type = 'view' AND day = ?",
            (today,),
        ).fetchone()[0]
        total_runs = conn.execute(
            "SELECT COUNT(*) FROM page_events WHERE event_type = 'run'"
        ).fetchone()[0]
        total_users = conn.execute("SELECT COUNT(*) FROM users").fetchone()[0]
        total_certs = conn.execute("SELECT COUNT(*) FROM certificates").fetchone()[0]
        avg_score_row = conn.execute("SELECT ROUND(AVG(score), 1) FROM certificates").fetchone()
        avg_exam_score = float(avg_score_row[0]) if avg_score_row and avg_score_row[0] is not None else 0.0

        day_rows = dict(
            conn.execute(
                "SELECT day, COUNT(*) FROM page_events WHERE event_type = 'view' AND day >= ? GROUP BY day",
                (days[0],),
            ).fetchall()
        )
        views_by_day = [{"day": d, "views": int(day_rows.get(d, 0))} for d in days]

        top_courses = [
            {"courseSlug": r[0], "views": int(r[1])}
            for r in conn.execute(
                "SELECT course_slug, COUNT(*) AS c FROM page_events WHERE event_type = 'view' AND course_slug != '' GROUP BY course_slug ORDER BY c DESC LIMIT 10"
            ).fetchall()
        ]
        top_pages = [
            {"path": r[0], "views": int(r[1])}
            for r in conn.execute(
                "SELECT path, COUNT(*) AS c FROM page_events WHERE event_type = 'view' GROUP BY path ORDER BY c DESC LIMIT 10"
            ).fetchall()
        ]
        runner_breakdown = [
            {"language": r[0], "runs": int(r[1])}
            for r in conn.execute(
                "SELECT meta, COUNT(*) AS c FROM page_events WHERE event_type = 'run' AND meta != '' GROUP BY meta ORDER BY c DESC LIMIT 10"
            ).fetchall()
        ]
        recent_certs = [
            {
                "certId": r[0],
                "learnerName": r[1],
                "courseSlug": r[2],
                "courseTitle": r[3],
                "score": r[4],
                "issuedAt": r[5],
            }
            for r in conn.execute(
                "SELECT cert_id, learner_name, course_slug, course_title, score, issued_at FROM certificates ORDER BY rowid DESC LIMIT 500"
            ).fetchall()
        ]
        recent_feedback = [
            {
                "id": r[0],
                "kind": r[1],
                "message": r[2],
                "pagePath": r[3],
                "contact": r[4],
                "createdAt": format_utc8_str(r[5]),
            }
            for r in conn.execute(
                "SELECT id, kind, message, page_path, contact, created_at FROM feedback ORDER BY id DESC LIMIT 200"
            ).fetchall()
        ]
        accounts = []
        total_pro_users = 0
        for r in conn.execute(
            "SELECT id, name, email, handle, is_public, progress_json, updated_at, plan FROM users ORDER BY id DESC LIMIT 500"
        ).fetchall():
            try:
                prog = json.loads(r[5] or "{}")
            except Exception:
                prog = {}
            exams = prog.get("exams") or {}
            certs = sum(
                1
                for rec in exams.values()
                if isinstance(rec, dict) and rec.get("passed") and rec.get("certificateId")
            )
            plan = r[7] or "free"
            if plan == "pro":
                total_pro_users += 1
            accounts.append(
                {
                    "id": r[0],
                    "name": r[1],
                    "email": r[2],
                    "handle": r[3] or "",
                    "isPublic": bool(r[4]),
                    "plan": plan,
                    "completedLessons": len(prog.get("completed") or {}),
                    "solvedChallenges": len(prog.get("solvedChallenges") or {}),
                    "totalCertificates": certs,
                    "updatedAt": datetime.fromtimestamp(int(r[6] or 0), TZ_UTC8).strftime("%Y-%m-%d %H:%M UTC+8")
                    if r[6]
                    else "",
                }
            )

        cert_payments = [
            {
                "id": r[0],
                "certId": r[1],
                "learnerName": r[2],
                "courseTitle": r[3],
                "email": r[4],
                "method": r[5],
                "referenceNo": r[6],
                "amountPhp": int(r[7] or 49),
                "status": r[8],
                "createdAt": r[9],
            }
            for r in conn.execute(
                "SELECT id, cert_id, learner_name, course_title, email, method, reference_no, amount_php, status, created_at FROM cert_payments ORDER BY id DESC LIMIT 200"
            ).fetchall()
        ]
        pending_payments = sum(1 for p in cert_payments if p["status"] == "pending")

    return {
        "totals": {
            "totalViews": int(total_views),
            "todayViews": int(today_views),
            "totalUsers": int(total_users),
            "totalProUsers": int(total_pro_users),
            "totalCertificates": int(total_certs),
            "totalRuns": int(total_runs),
            "avgExamScore": avg_exam_score,
            "pendingPayments": int(pending_payments),
        },
        "viewsByDay": views_by_day,
        "topCourses": top_courses,
        "topPages": top_pages,
        "runnerBreakdown": runner_breakdown,
        "recentCertificates": recent_certs,
        "recentFeedback": recent_feedback,
        "accounts": accounts,
        "certPayments": cert_payments,
    }


def hash_password(password: str, salt: str) -> str:
    dk = hashlib.pbkdf2_hmac("sha256", password.encode("utf-8"), salt.encode("utf-8"), 120_000)
    return dk.hex()


def check_rate_limit(ip: str, limit: int = 25, window: float = 60.0) -> bool:
    now = time.time()
    with RATE_LOCK:
        stamps = [t for t in RATE_BUCKETS.get(ip, []) if now - t < window]
        if len(stamps) >= limit:
            RATE_BUCKETS[ip] = stamps
            return False
        stamps.append(now)
        RATE_BUCKETS[ip] = stamps
        return True


def run_wandbox(language: str, code: str) -> dict:
    spec = COMPILERS.get(language)
    if not spec:
        return {"error": f"Unsupported language: {language}"}

    source = code
    if language == "java":
        # Wandbox compiles prog.java, so remove `public` before top-level class declarations.
        source = re.sub(r"\bpublic\s+class\b", "class", source)
    elif language == "csharp":
        # Mono C# requires a class + static void Main entry point; auto-wrap top-level snippets.
        if not re.search(r"\bstatic\s+(?:void|int|async\s+Task)\s+Main\s*\(", source):
            using_lines = []
            body_lines = []
            for ln in source.splitlines():
                if re.match(r"^\s*using\s+[A-Za-z0-9_.]+;\s*$", ln):
                    using_lines.append(ln.strip())
                else:
                    body_lines.append(ln)
            if not any(u == "using System;" for u in using_lines):
                using_lines.insert(0, "using System;")
            if not any(u == "using System.Linq;" for u in using_lines):
                using_lines.append("using System.Linq;")
            if not any(u == "using System.Collections.Generic;" for u in using_lines):
                using_lines.append("using System.Collections.Generic;")
            body = "\n".join("        " + l for l in body_lines)
            source = "\n".join(using_lines) + "\n\nclass Program {\n    static void Main() {\n" + body + "\n    }\n}\n"

    payload = {
        "code": source,
        "compiler": spec["compiler"],
    }
    if spec["options"]:
        payload["options"] = spec["options"]

    started = time.time()
    req = urllib.request.Request(
        WANDBOX_URL,
        data=json.dumps(payload).encode("utf-8"),
        headers={
            "Content-Type": "application/json",
            "User-Agent": "DevPath-Runner/1.0",
        },
        method="POST",
    )
    try:
        with urllib.request.urlopen(req, timeout=20) as resp:
            raw = resp.read().decode("utf-8", errors="replace")
            data = json.loads(raw)
    except urllib.error.HTTPError as exc:
        return {"error": f"Compiler service returned HTTP {exc.code}"}
    except Exception as exc:
        return {"error": f"Compiler service unavailable: {exc}"}

    elapsed_ms = int((time.time() - started) * 1000)
    stdout = data.get("program_output", "") or ""
    stderr_parts = [
        data.get("compiler_error", "") or "",
        data.get("program_error", "") or "",
    ]
    stderr = "\n".join([p.strip() for p in stderr_parts if p.strip()])
    return {
        "status": str(data.get("status", "0")),
        "stdout": stdout,
        "stderr": stderr,
        "compiler": spec["compiler"],
        "durationMs": elapsed_ms,
    }


class DevPathHandler(BaseHTTPRequestHandler):
    def log_message(self, format: str, *args) -> None:
        return

    def _send_json(self, code: int, body: dict) -> None:
        raw = json.dumps(body).encode("utf-8")
        self.send_response(code)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(raw)))
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Headers", "Content-Type, Authorization, X-Admin-Key")
        self.send_header("Access-Control-Allow-Methods", "GET, POST, PUT, OPTIONS")
        self.end_headers()
        self.wfile.write(raw)

    def _read_json(self, max_bytes: int = 128_000) -> dict | None:
        length = int(self.headers.get("Content-Length", "0") or "0")
        if length <= 0 or length > max_bytes:
            return None
        try:
            raw = self.rfile.read(length).decode("utf-8")
            return json.loads(raw)
        except Exception:
            return None

    def _bearer_token(self) -> str:
        auth = self.headers.get("Authorization", "")
        if auth.startswith("Bearer "):
            return auth[7:].strip()
        return ""

    def _send_bytes(self, status: int, content_type: str, raw: bytes, cache_control: str = "") -> None:
        self.send_response(status)
        self.send_header("Content-Type", content_type)
        self.send_header("Content-Length", str(len(raw)))
        if cache_control:
            self.send_header("Cache-Control", cache_control)
        self.send_header("Access-Control-Allow-Origin", "*")
        self.end_headers()
        self.wfile.write(raw)

    def do_OPTIONS(self) -> None:
        self._send_json(200, {"ok": True})

    def do_GET(self) -> None:
        parsed = urlparse(self.path)
        path = parsed.path

        if path in {"/verify", "/verify/"}:
            verify_html_path = os.path.join(WEB_ROOT, "verify", "index.html")
            try:
                with open(verify_html_path, "r", encoding="utf-8") as fh:
                    page_html = fh.read()
            except OSError:
                self._send_json(404, {"error": "Verify page not found"})
                return
            qs = parse_qs(parsed.query)
            cert_id = (qs.get("id", [""])[0] or "").strip()
            if cert_id:
                with DB_LOCK, sqlite3.connect(DB_PATH) as conn:
                    row = conn.execute(
                        "SELECT cert_id, learner_name, course_title, score, issued_at FROM certificates WHERE cert_id = ?",
                        (cert_id,),
                    ).fetchone()
                if row:
                    page_html = inject_certificate_og_html(
                        page_html,
                        cert_id=row[0],
                        learner_name=row[1],
                        course_title=row[2],
                        score=row[3],
                        issued_at=row[4],
                    )
            self._send_bytes(200, "text/html; charset=utf-8", page_html.encode("utf-8"), "no-cache")
            return

        if path == "/api/health":
            self._send_json(200, {"ok": True, "service": "devpath-api"})
            return

        if path == "/api/pro/config":
            self._send_json(
                200,
                {
                    "enabled": bool(LS_MONTHLY_URL or LS_YEARLY_URL or LS_LIFETIME_URL),
                    "certEnabled": True,
                    "certUrl": LS_CERT_URL,
                    "certPricePhp": 49,
                    "gcashNumber": GCASH_NUMBER,
                    "gcashName": GCASH_NAME,
                    "gcashQrUrl": GCASH_QR_URL,
                    "mayaNumber": MAYA_NUMBER,
                    "mayaQrUrl": MAYA_QR_URL,
                    "monthlyUrl": LS_MONTHLY_URL,
                    "yearlyUrl": LS_YEARLY_URL,
                    "lifetimeUrl": LS_LIFETIME_URL,
                },
            )
            return

        if path == "/api/admin/stats":
            provided = self.headers.get("X-Admin-Key", "").strip()
            if not ADMIN_KEY or not provided or not hmac.compare_digest(provided, ADMIN_KEY):
                self._send_json(401, {"error": "Invalid admin key"})
                return
            self._send_json(200, get_admin_stats())
            return

        if path.startswith("/api/certificates/"):
            rest = path[len("/api/certificates/"):].strip("/")
            if rest.endswith("/og.png") or rest.endswith("/og.svg"):
                is_png = rest.endswith("/og.png")
                cert_id = rest[:-7].strip("/")
                if not cert_id:
                    self._send_json(400, {"error": "Missing certificate ID"})
                    return
                with DB_LOCK, sqlite3.connect(DB_PATH) as conn:
                    row = conn.execute(
                        "SELECT cert_id, learner_name, course_title, score, issued_at FROM certificates WHERE cert_id = ?",
                        (cert_id,),
                    ).fetchone()
                if not row:
                    self._send_json(404, {"error": "Certificate not found"})
                    return
                try:
                    if is_png:
                        png_bytes = render_certificate_og_png(row[0], row[1], row[2], row[3], row[4])
                        self._send_bytes(200, "image/png", png_bytes, "public, max-age=86400")
                    else:
                        svg_bytes = render_certificate_og_svg(row[0], row[1], row[2], row[3], row[4]).encode("utf-8")
                        self._send_bytes(200, "image/svg+xml; charset=utf-8", svg_bytes, "public, max-age=86400")
                except Exception as exc:
                    self._send_json(500, {"error": f"Failed to render certificate image: {exc}"})
                return

            cert_id = rest
            if not cert_id:
                self._send_json(400, {"error": "Missing certificate ID"})
                return
            with DB_LOCK, sqlite3.connect(DB_PATH) as conn:
                row = conn.execute(
                    "SELECT cert_id, learner_name, course_slug, course_title, score, total, issued_at, is_paid FROM certificates WHERE cert_id = ?",
                    (cert_id,),
                ).fetchone()
                pay_row = conn.execute(
                    "SELECT status FROM cert_payments WHERE cert_id = ? ORDER BY id DESC LIMIT 1",
                    (cert_id,),
                ).fetchone()
            if not row:
                self._send_json(404, {"error": "Certificate not found"})
                return
            is_paid = bool(row[7])
            pay_status = "paid" if is_paid else (pay_row[0] if pay_row else "none")
            self._send_json(
                200,
                {
                    "certId": row[0],
                    "learnerName": row[1],
                    "courseSlug": row[2],
                    "courseTitle": row[3],
                    "score": row[4],
                    "total": row[5],
                    "issuedAt": row[6],
                    "isPaid": is_paid,
                    "paymentStatus": pay_status,
                },
            )
            return

        if path == "/api/leaderboard":
            with DB_LOCK, sqlite3.connect(DB_PATH) as conn:
                rows = conn.execute(
                    "SELECT name, handle, bio, progress_json FROM users WHERE is_public = 1 AND handle IS NOT NULL AND handle != ''"
                ).fetchall()
            leaders = []
            for name, handle, bio, pjson in rows:
                try:
                    prog = json.loads(pjson or "{}")
                except Exception:
                    prog = {}
                completed = len(prog.get("completed") or {})
                solved = len(prog.get("solvedChallenges") or {})
                days = len(set(prog.get("activityDays") or []))
                exams = prog.get("exams") or {}
                certs = sum(
                    1
                    for rec in exams.values()
                    if isinstance(rec, dict) and rec.get("passed") and rec.get("certificateId")
                )
                points = certs * 100 + solved * 25 + completed * 5 + days * 10
                leaders.append(
                    {
                        "name": name,
                        "handle": handle,
                        "bio": bio or "",
                        "points": points,
                        "completedLessons": completed,
                        "solvedChallenges": solved,
                        "totalCertificates": certs,
                        "activeDays": days,
                    }
                )
            leaders.sort(key=lambda x: (-x["points"], -x["totalCertificates"], x["handle"]))
            self._send_json(200, {"leaders": leaders[:50]})
            return

        if path == "/api/profile/me":
            token = self._bearer_token()
            if not token:
                self._send_json(401, {"error": "Unauthorized"})
                return
            with DB_LOCK, sqlite3.connect(DB_PATH) as conn:
                row = conn.execute(
                    "SELECT email, name, handle, bio, is_public FROM users WHERE token = ?",
                    (token,),
                ).fetchone()
            if not row:
                self._send_json(401, {"error": "Invalid session token"})
                return
            self._send_json(
                200,
                {
                    "email": row[0],
                    "name": row[1],
                    "handle": row[2] or "",
                    "bio": row[3] or "",
                    "isPublic": bool(row[4]),
                },
            )
            return

        if path.startswith("/api/profiles/"):
            handle = path[len("/api/profiles/"):].strip().lower()
            if not re.match(r"^[a-z0-9][a-z0-9-]{2,23}$", handle):
                self._send_json(404, {"error": "Profile not found"})
                return
            with DB_LOCK, sqlite3.connect(DB_PATH) as conn:
                row = conn.execute(
                    "SELECT name, handle, bio, progress_json, updated_at FROM users WHERE handle = ? AND is_public = 1",
                    (handle,),
                ).fetchone()
                if not row:
                    self._send_json(404, {"error": "Profile not found or private"})
                    return
                progress = json.loads(row[3] or "{}")
                completed = progress.get("completed") or {}
                solved = progress.get("solvedChallenges") or {}
                exams = progress.get("exams") or {}
                days = sorted(set(progress.get("activityDays") or []))
                certs = []
                for slug, rec in exams.items():
                    if isinstance(rec, dict) and rec.get("passed") and rec.get("certificateId"):
                        cid = rec.get("certificateId")
                        crow = conn.execute(
                            "SELECT course_title, score, issued_at FROM certificates WHERE cert_id = ?",
                            (cid,),
                        ).fetchone()
                        certs.append(
                            {
                                "certId": cid,
                                "courseSlug": slug,
                                "courseTitle": crow[0] if crow else slug.replace("-", " ").title(),
                                "score": crow[1] if crow else rec.get("bestScore", 100),
                                "issuedAt": crow[2] if crow else (rec.get("passedAt") or "")[:10],
                            }
                        )
            # Compute completed tracks summary
            by_course: dict[str, int] = {}
            for k in completed.keys():
                if "/" in k:
                    cslug = k.split("/", 1)[0]
                    by_course[cslug] = by_course.get(cslug, 0) + 1
            self._send_json(
                200,
                {
                    "name": row[0],
                    "handle": row[1],
                    "bio": row[2] or "",
                    "updatedAt": row[4],
                    "stats": {
                        "completedLessons": len(completed),
                        "solvedChallenges": len(solved),
                        "activeDays": len(days),
                        "totalCertificates": len(certs),
                    },
                    "coursesProgress": by_course,
                    "certificates": certs,
                },
            )
            return

        if path == "/api/progress":
            token = self._bearer_token()
            if not token:
                self._send_json(401, {"error": "Unauthorized"})
                return
            with DB_LOCK, sqlite3.connect(DB_PATH) as conn:
                row = conn.execute(
                    "SELECT email, name, progress_json, plan, plan_status, plan_renews_at FROM users WHERE token = ?",
                    (token,),
                ).fetchone()
            if not row:
                self._send_json(401, {"error": "Invalid session token"})
                return
            self._send_json(
                200,
                {
                    "user": {
                        "email": row[0],
                        "name": row[1],
                        "plan": row[3] or "free",
                        "planStatus": row[4] or "",
                        "planRenewsAt": row[5] or "",
                    },
                    "progress": json.loads(row[2] or "{}"),
                },
            )
            return

        self._send_json(404, {"error": "Not found"})

    def do_POST(self) -> None:
        path = self.path.split("?")[0]
        ip = self.headers.get("X-Forwarded-For", self.client_address[0]).split(",")[0].strip()

        if path == "/api/webhooks/lemonsqueezy":
            if not LS_WEBHOOK_SECRET:
                self._send_json(503, {"error": "Webhook secret not configured"})
                return
            try:
                length = int(self.headers.get("Content-Length", "0"))
            except ValueError:
                self._send_json(400, {"error": "Invalid Content-Length"})
                return
            if length <= 0 or length > 256_000:
                self._send_json(400, {"error": "Invalid payload size"})
                return
            raw_body = self.rfile.read(length)
            sig = self.headers.get("X-Signature", "").strip()
            expected = hmac.new(LS_WEBHOOK_SECRET.encode("utf-8"), raw_body, hashlib.sha256).hexdigest()
            if not sig or not hmac.compare_digest(sig, expected):
                self._send_json(401, {"error": "Invalid webhook signature"})
                return
            try:
                payload = json.loads(raw_body.decode("utf-8"))
            except Exception:
                self._send_json(400, {"error": "Invalid JSON"})
                return

            meta = payload.get("meta") or {}
            event_name = str(meta.get("event_name", "")).strip().lower()
            custom_data = meta.get("custom_data") or {}
            data = payload.get("data") or {}
            attrs = data.get("attributes") or {}

            # 1) One-time per-certificate download unlock (₱49)
            custom_cert_id = str(custom_data.get("cert_id") or "").strip()
            if custom_cert_id:
                ls_order_id = str(data.get("id") or "")
                status = str(attrs.get("status") or "paid").strip().lower()
                if event_name == "order_created" and status != "refunded":
                    paid_flag = 1
                elif event_name == "order_refunded" or status == "refunded":
                    paid_flag = 0
                else:
                    self._send_json(200, {"ok": True, "ignored": event_name})
                    return
                with DB_LOCK, sqlite3.connect(DB_PATH) as conn:
                    conn.execute(
                        "UPDATE certificates SET is_paid = ?, ls_order_id = ? WHERE cert_id = ?",
                        (paid_flag, ls_order_id, custom_cert_id),
                    )
                    conn.commit()
                self._send_json(200, {"ok": True, "event": event_name, "certId": custom_cert_id, "isPaid": bool(paid_flag)})
                return

            # 2) DevPath Pro subscription / lifetime grant
            email = str(
                custom_data.get("user_email") or attrs.get("user_email") or ""
            ).strip().lower()
            if not email:
                self._send_json(200, {"ok": True, "ignored": "no_email"})
                return

            ls_customer_id = str(attrs.get("customer_id") or "")
            ls_sub_id = str(data.get("id") or "")
            status = str(attrs.get("status") or "active").strip().lower()
            renews_at = str(attrs.get("renews_at") or attrs.get("ends_at") or "")[:10]

            grant_events = {"order_created", "subscription_created", "subscription_updated", "subscription_resumed"}
            revoke_events = {"subscription_expired", "order_refunded"}

            if event_name in grant_events and status not in {"expired", "refunded"}:
                new_plan = "pro"
            elif event_name in revoke_events or status in {"expired", "refunded"}:
                new_plan = "free"
            elif event_name in {"subscription_cancelled", "subscription_paused"}:
                new_plan = "pro" if status == "cancelled" else "free"
            else:
                self._send_json(200, {"ok": True, "ignored": event_name})
                return

            with DB_LOCK, sqlite3.connect(DB_PATH) as conn:
                cur = conn.execute(
                    """
                    UPDATE users
                    SET plan = ?, plan_status = ?, ls_customer_id = ?, ls_subscription_id = ?, plan_renews_at = ?, updated_at = ?
                    WHERE email = ?
                    """,
                    (new_plan, status, ls_customer_id, ls_sub_id, renews_at, int(time.time()), email),
                )
                if cur.rowcount == 0 and new_plan == "pro":
                    conn.execute(
                        """
                        INSERT INTO pending_pro_grants (email, plan_status, ls_customer_id, ls_subscription_id, plan_renews_at, created_at)
                        VALUES (?, ?, ?, ?, ?, ?)
                        ON CONFLICT(email) DO UPDATE SET
                            plan_status=excluded.plan_status,
                            ls_customer_id=excluded.ls_customer_id,
                            ls_subscription_id=excluded.ls_subscription_id,
                            plan_renews_at=excluded.plan_renews_at
                        """,
                        (
                            email,
                            status,
                            ls_customer_id,
                            ls_sub_id,
                            renews_at,
                            datetime.now(TZ_UTC8).strftime("%Y-%m-%d %H:%M UTC+8"),
                        ),
                    )
                elif new_plan == "free":
                    conn.execute("DELETE FROM pending_pro_grants WHERE email = ?", (email,))
                conn.commit()
            self._send_json(200, {"ok": True, "event": event_name, "plan": new_plan})
            return

        if path == "/api/certificates/payment-proof":
            if not check_rate_limit(f"pay:{ip}", limit=10, window=300.0):
                self._send_json(429, {"error": "Too many submissions. Please try again in a few minutes."})
                return
            body = self._read_json(8_000)
            if not body:
                self._send_json(400, {"error": "Invalid JSON payload"})
                return
            cert_id = str(body.get("certId", "")).strip()[:60]
            learner_name = str(body.get("learnerName", "")).strip()[:80] or "DevPath Scholar"
            course_title = str(body.get("courseTitle", "")).strip()[:120] or "DevPath Track"
            email = str(body.get("email", "")).strip()[:120]
            method = str(body.get("method", "gcash")).strip().lower()
            if method not in {"gcash", "maya"}:
                method = "gcash"
            ref_no = str(body.get("referenceNo", "")).strip()[:80]
            if not cert_id or len(ref_no) < 5:
                self._send_json(400, {"error": "Please enter a valid GCash or Maya reference number."})
                return
            created_at = datetime.now(TZ_UTC8).strftime("%Y-%m-%d %H:%M UTC+8")
            with DB_LOCK, sqlite3.connect(DB_PATH) as conn:
                cur = conn.execute(
                    """
                    INSERT INTO cert_payments (cert_id, learner_name, course_title, email, method, reference_no, amount_php, status, created_at)
                    VALUES (?, ?, ?, ?, ?, ?, 49, 'pending', ?)
                    """,
                    (cert_id, learner_name, course_title, email, method, ref_no, created_at),
                )
                conn.commit()
                pay_id = cur.lastrowid
            self._send_json(201, {"ok": True, "id": pay_id, "status": "pending"})
            return

        if path.startswith("/api/admin/payments/") and (path.endswith("/approve") or path.endswith("/reject")):
            provided = self.headers.get("X-Admin-Key", "").strip()
            if not ADMIN_KEY or not provided or not hmac.compare_digest(provided, ADMIN_KEY):
                self._send_json(401, {"error": "Invalid admin key"})
                return
            is_approve = path.endswith("/approve")
            suffix = "/approve" if is_approve else "/reject"
            pay_id_str = path[len("/api/admin/payments/"):-len(suffix)].strip("/")
            if not pay_id_str.isdigit():
                self._send_json(400, {"error": "Invalid payment ID"})
                return
            pay_id = int(pay_id_str)
            with DB_LOCK, sqlite3.connect(DB_PATH) as conn:
                row = conn.execute(
                    "SELECT cert_id, method, reference_no FROM cert_payments WHERE id = ?",
                    (pay_id,),
                ).fetchone()
                if not row:
                    self._send_json(404, {"error": "Payment record not found"})
                    return
                cert_id, method, ref_no = row
                if is_approve:
                    conn.execute("UPDATE cert_payments SET status = 'approved' WHERE id = ?", (pay_id,))
                    conn.execute(
                        "UPDATE certificates SET is_paid = 1, ls_order_id = ? WHERE cert_id = ?",
                        (f"{method}:{ref_no}", cert_id),
                    )
                else:
                    conn.execute("UPDATE cert_payments SET status = 'rejected' WHERE id = ?", (pay_id,))
                conn.commit()
            self._send_json(200, {"ok": True, "id": pay_id, "certId": cert_id, "status": "approved" if is_approve else "rejected"})
            return

        if path.startswith("/api/admin/users/") and path.endswith("/delete"):
            provided = self.headers.get("X-Admin-Key", "").strip()
            if not ADMIN_KEY or not provided or not hmac.compare_digest(provided, ADMIN_KEY):
                self._send_json(401, {"error": "Invalid admin key"})
                return
            user_id_str = path[len("/api/admin/users/"):-len("/delete")].strip("/")
            if not user_id_str.isdigit():
                self._send_json(400, {"error": "Invalid user ID"})
                return
            with DB_LOCK, sqlite3.connect(DB_PATH) as conn:
                cur = conn.execute("DELETE FROM users WHERE id = ?", (int(user_id_str),))
                conn.commit()
            if cur.rowcount == 0:
                self._send_json(404, {"error": "User not found"})
                return
            self._send_json(200, {"ok": True, "deletedUserId": int(user_id_str)})
            return

        if path.startswith("/api/admin/certificates/") and path.endswith("/delete"):
            provided = self.headers.get("X-Admin-Key", "").strip()
            if not ADMIN_KEY or not provided or not hmac.compare_digest(provided, ADMIN_KEY):
                self._send_json(401, {"error": "Invalid admin key"})
                return
            cert_id = path[len("/api/admin/certificates/"):-len("/delete")].strip("/")
            if not cert_id:
                self._send_json(400, {"error": "Missing certificate ID"})
                return
            with DB_LOCK, sqlite3.connect(DB_PATH) as conn:
                cur = conn.execute("DELETE FROM certificates WHERE cert_id = ?", (cert_id,))
                conn.execute("DELETE FROM cert_payments WHERE cert_id = ?", (cert_id,))
                conn.commit()
            if cur.rowcount == 0:
                self._send_json(404, {"error": "Certificate not found"})
                return
            self._send_json(200, {"ok": True, "deletedCertId": cert_id})
            return

        if path.startswith("/api/admin/certificates/") and path.endswith("/unlock"):
            provided = self.headers.get("X-Admin-Key", "").strip()
            if not ADMIN_KEY or not provided or not hmac.compare_digest(provided, ADMIN_KEY):
                self._send_json(401, {"error": "Invalid admin key"})
                return
            cert_id = path[len("/api/admin/certificates/"):-len("/unlock")].strip("/")
            if not cert_id:
                self._send_json(400, {"error": "Missing certificate ID"})
                return
            with DB_LOCK, sqlite3.connect(DB_PATH) as conn:
                cur = conn.execute(
                    "UPDATE certificates SET is_paid = 1, ls_order_id = 'admin-manual' WHERE cert_id = ?",
                    (cert_id,),
                )
                conn.commit()
            if cur.rowcount == 0:
                self._send_json(404, {"error": "Certificate not found"})
                return
            self._send_json(200, {"ok": True, "certId": cert_id, "isPaid": True})
            return

        if path == "/api/feedback":
            if not check_rate_limit(f"fb:{ip}", limit=10, window=300.0):
                self._send_json(429, {"error": "Too many feedback submissions. Please try again shortly."})
                return
            body = self._read_json(8_000)
            if not body:
                self._send_json(400, {"error": "Invalid JSON payload"})
                return
            kind = str(body.get("kind", "suggestion")).strip().lower()
            if kind not in {"bug", "track-request", "suggestion", "typo"}:
                kind = "suggestion"
            message = str(body.get("message", "")).strip()[:1000]
            page_path = str(body.get("pagePath", "/")).strip()[:200]
            contact = str(body.get("contact", "")).strip()[:120]
            if len(message) < 5:
                self._send_json(400, {"error": "Please write at least 5 characters."})
                return
            created_at = datetime.now(TZ_UTC8).strftime("%Y-%m-%d %H:%M UTC+8")
            with DB_LOCK, sqlite3.connect(DB_PATH) as conn:
                conn.execute(
                    "INSERT INTO feedback (kind, message, page_path, contact, created_at) VALUES (?, ?, ?, ?, ?)",
                    (kind, message, page_path, contact, created_at),
                )
                conn.commit()
            self._send_json(201, {"ok": True})
            return

        if path == "/api/analytics/event":
            if not check_rate_limit(f"evt:{ip}", limit=120, window=60.0):
                self._send_json(204, {"ok": True})
                return
            body = self._read_json(4_000)
            if not body:
                self._send_json(400, {"error": "Invalid JSON"})
                return
            ev_path = str(body.get("path", "/")).strip() or "/"
            ev_type = str(body.get("eventType", "view")).strip().lower()
            if ev_type not in {"view", "run", "exam"}:
                ev_type = "view"
            course_slug = str(body.get("courseSlug", "")).strip()
            if not course_slug and ev_path.startswith("/courses/"):
                parts = [p for p in ev_path.split("/") if p]
                if len(parts) >= 2:
                    course_slug = parts[1]
            log_event(ev_type, ev_path, course_slug, str(body.get("meta", "")))
            self._send_json(200, {"ok": True})
            return

        if path == "/api/run":
            if not check_rate_limit(ip):
                self._send_json(429, {"error": "Rate limit exceeded. Please wait a moment and try again."})
                return
            body = self._read_json(64_000)
            if not body:
                self._send_json(400, {"error": "Invalid JSON payload"})
                return
            lang = str(body.get("language", "")).strip().lower()
            code = str(body.get("code", ""))
            if not code.strip():
                self._send_json(400, {"error": "Code cannot be empty"})
                return
            log_event("run", "/api/run", "", lang)
            result = run_wandbox(lang, code)
            if "error" in result:
                self._send_json(502, result)
            else:
                self._send_json(200, result)
            return

        if path == "/api/auth/register":
            body = self._read_json(16_000)
            if not body:
                self._send_json(400, {"error": "Invalid JSON payload"})
                return
            email = str(body.get("email", "")).strip().lower()
            password = str(body.get("password", ""))
            name = str(body.get("name", "")).strip() or email.split("@")[0]
            if "@" not in email or len(password) < 6:
                self._send_json(400, {"error": "Enter a valid email and a password of at least 6 characters."})
                return
            salt = secrets.token_hex(16)
            pw_hash = hash_password(password, salt)
            token = secrets.token_urlsafe(32)
            progress = json.dumps(body.get("progress") or {})
            plan = "free"
            plan_status = ""
            ls_cust = ""
            ls_sub = ""
            renews_at = ""
            try:
                with DB_LOCK, sqlite3.connect(DB_PATH) as conn:
                    pending = conn.execute(
                        "SELECT plan_status, ls_customer_id, ls_subscription_id, plan_renews_at FROM pending_pro_grants WHERE email = ?",
                        (email,),
                    ).fetchone()
                    if pending:
                        plan = "pro"
                        plan_status, ls_cust, ls_sub, renews_at = pending
                    conn.execute(
                        """
                        INSERT INTO users (
                            email, name, password_hash, salt, token, progress_json, updated_at,
                            plan, plan_status, ls_customer_id, ls_subscription_id, plan_renews_at
                        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                        """,
                        (
                            email, name, pw_hash, salt, token, progress, int(time.time()),
                            plan, plan_status, ls_cust, ls_sub, renews_at,
                        ),
                    )
                    if pending:
                        conn.execute("DELETE FROM pending_pro_grants WHERE email = ?", (email,))
                    conn.commit()
            except sqlite3.IntegrityError:
                self._send_json(409, {"error": "An account with this email already exists. Try signing in."})
                return
            self._send_json(
                201,
                {
                    "token": token,
                    "user": {
                        "email": email,
                        "name": name,
                        "plan": plan,
                        "planStatus": plan_status,
                        "planRenewsAt": renews_at,
                    },
                },
            )
            return

        if path == "/api/auth/login":
            body = self._read_json(16_000)
            if not body:
                self._send_json(400, {"error": "Invalid JSON payload"})
                return
            email = str(body.get("email", "")).strip().lower()
            password = str(body.get("password", ""))
            with DB_LOCK, sqlite3.connect(DB_PATH) as conn:
                row = conn.execute(
                    "SELECT id, email, name, password_hash, salt, token, progress_json, plan, plan_status, plan_renews_at FROM users WHERE email = ?",
                    (email,),
                ).fetchone()
            if not row or hash_password(password, row[4]) != row[3]:
                self._send_json(401, {"error": "Invalid email or password."})
                return
            self._send_json(
                200,
                {
                    "token": row[5],
                    "user": {
                        "email": row[1],
                        "name": row[2],
                        "plan": row[7] or "free",
                        "planStatus": row[8] or "",
                        "planRenewsAt": row[9] or "",
                    },
                    "progress": json.loads(row[6] or "{}"),
                },
            )
            return

        if path == "/api/certificates":
            body = self._read_json(16_000)
            if not body:
                self._send_json(400, {"error": "Invalid JSON payload"})
                return
            cert_id = str(body.get("certId", "")).strip()
            learner_name = str(body.get("learnerName", "")).strip()
            course_slug = str(body.get("courseSlug", "")).strip()
            course_title = str(body.get("courseTitle", "")).strip()
            score = int(body.get("score", 0))
            total = int(body.get("total", 10))
            issued_at = str(body.get("issuedAt", "")).strip() or datetime.now(TZ_UTC8).strftime("%Y-%m-%d")
            if not cert_id or not learner_name or not course_slug or not course_title:
                self._send_json(400, {"error": "Missing required certificate fields"})
                return
            with DB_LOCK, sqlite3.connect(DB_PATH) as conn:
                conn.execute(
                    """
                    INSERT INTO certificates (cert_id, learner_name, course_slug, course_title, score, total, issued_at)
                    VALUES (?, ?, ?, ?, ?, ?, ?)
                    ON CONFLICT(cert_id) DO UPDATE SET
                        learner_name=excluded.learner_name,
                        score=excluded.score,
                        total=excluded.total,
                        issued_at=excluded.issued_at
                    """,
                    (cert_id, learner_name, course_slug, course_title, score, total, issued_at),
                )
                conn.commit()
            self._send_json(201, {"certId": cert_id, "verifyUrl": f"/verify?id={cert_id}"})
            return

        self._send_json(404, {"error": "Not found"})

    def do_PUT(self) -> None:
        path = self.path.split("?")[0]
        if path == "/api/auth/password":
            token = self._bearer_token()
            if not token:
                self._send_json(401, {"error": "Unauthorized"})
                return
            body = self._read_json(8_000)
            if not body:
                self._send_json(400, {"error": "Invalid JSON payload"})
                return
            current_pw = str(body.get("currentPassword", ""))
            new_pw = str(body.get("newPassword", ""))
            if len(new_pw) < 6:
                self._send_json(400, {"error": "New password must be at least 6 characters."})
                return
            with DB_LOCK, sqlite3.connect(DB_PATH) as conn:
                row = conn.execute(
                    "SELECT id, password_hash, salt FROM users WHERE token = ?",
                    (token,),
                ).fetchone()
                if not row:
                    self._send_json(401, {"error": "Invalid session token"})
                    return
                if hash_password(current_pw, row[2]) != row[1]:
                    self._send_json(401, {"error": "Current password is incorrect."})
                    return
                new_salt = secrets.token_hex(16)
                new_hash = hash_password(new_pw, new_salt)
                conn.execute(
                    "UPDATE users SET password_hash = ?, salt = ?, updated_at = ? WHERE id = ?",
                    (new_hash, new_salt, int(time.time()), row[0]),
                )
                conn.commit()
            self._send_json(200, {"ok": True})
            return

        if path == "/api/profile/me":
            token = self._bearer_token()
            if not token:
                self._send_json(401, {"error": "Unauthorized"})
                return
            body = self._read_json(16_000)
            if not body:
                self._send_json(400, {"error": "Invalid JSON payload"})
                return
            handle = str(body.get("handle", "")).strip().lower()
            bio = str(body.get("bio", "")).strip()[:200]
            is_public = 1 if body.get("isPublic") else 0
            name = str(body.get("name", "")).strip()[:80]
            if handle and not re.match(r"^[a-z0-9][a-z0-9-]{2,23}$", handle):
                self._send_json(
                    400,
                    {"error": "Handle must be 3-24 lowercase letters, numbers, or hyphens."},
                )
                return
            if is_public and not handle:
                self._send_json(400, {"error": "Choose a handle before enabling your public profile."})
                return
            try:
                with DB_LOCK, sqlite3.connect(DB_PATH) as conn:
                    if name:
                        cur = conn.execute(
                            "UPDATE users SET handle = ?, bio = ?, is_public = ?, name = ?, updated_at = ? WHERE token = ?",
                            (handle or None, bio, is_public, name, int(time.time()), token),
                        )
                    else:
                        cur = conn.execute(
                            "UPDATE users SET handle = ?, bio = ?, is_public = ?, updated_at = ? WHERE token = ?",
                            (handle or None, bio, is_public, int(time.time()), token),
                        )
                    conn.commit()
                    if cur.rowcount == 0:
                        self._send_json(401, {"error": "Invalid session token"})
                        return
            except sqlite3.IntegrityError:
                self._send_json(409, {"error": "That handle is already taken. Try another one."})
                return
            self._send_json(200, {"ok": True, "handle": handle, "bio": bio, "isPublic": bool(is_public)})
            return

        if path == "/api/progress":
            token = self._bearer_token()
            if not token:
                self._send_json(401, {"error": "Unauthorized"})
                return
            body = self._read_json(64_000)
            if not body:
                self._send_json(400, {"error": "Invalid JSON payload"})
                return
            progress_json = json.dumps(body.get("progress") or {})
            with DB_LOCK, sqlite3.connect(DB_PATH) as conn:
                cur = conn.execute(
                    "UPDATE users SET progress_json = ?, updated_at = ? WHERE token = ?",
                    (progress_json, int(time.time()), token),
                )
                conn.commit()
                if cur.rowcount == 0:
                    self._send_json(401, {"error": "Invalid session token"})
                    return
            self._send_json(200, {"ok": True})
            return

        self._send_json(404, {"error": "Not found"})


if __name__ == "__main__":
    init_db()
    server = ThreadingHTTPServer(("127.0.0.1", PORT), DevPathHandler)
    print(f"DevPath API listening on 127.0.0.1:{PORT}")
    server.serve_forever()
