import { useEffect, useState } from 'react';
import {
  Award,
  BookOpen,
  Briefcase,
  CheckCircle2,
  Cpu,
  CreditCard,
  Download,
  ExternalLink,
  Globe,
  Layout,
  RefreshCw,
  Search,
  ShieldCheck,
  ShoppingBag,
  X,
} from 'lucide-react';
import { getApiBase, getCloudSession } from '@/lib/cloudSync';

interface ProductMeta {
  slug: string;
  title: string;
  tagline: string;
  badge: string;
  pricePhp: number;
  priceUsd: number;
  comparePhp?: number;
  grantsPro: boolean;
  hasDownload: boolean;
  highlights: string[];
  formatLabel: string;
}

const PRODUCTS: ProductMeta[] = [
  {
    slug: 'all-access-cert-pass',
    title: 'All-Access Verified Certificate Pass',
    tagline: 'Unlock verified certificates for all 34 DevPath tracks forever with one payment.',
    badge: 'Best Value',
    pricePhp: 499,
    priceUsd: 15,
    comparePhp: 1666,
    grantsPro: true,
    hasDownload: false,
    formatLabel: 'Lifetime Account Upgrade',
    highlights: [
      'Unlimited verified certificates across all 34 tracks (₱1,666 value)',
      'Instant PNG, SVG, and Print PDF downloads on every passed exam',
      'Public QR verification URL & 1-click Add to LinkedIn',
      'Includes all future DevPath courses at zero extra cost',
    ],
  },
  {
    slug: 'cheatsheet-bundle',
    title: '34-Track Developer Cheat-Sheet Bundle',
    tagline: 'Print-ready offline A4 PDF reference sheets covering every language and framework on DevPath.',
    badge: 'Instant PDF',
    pricePhp: 99,
    priceUsd: 4,
    comparePhp: 299,
    grantsPro: false,
    hasDownload: true,
    formatLabel: 'A4 Print-Ready PDF (37 Guides)',
    highlights: [
      '37 structured reference guides across all 34 tracks in one offline A4 PDF',
      'Covers HTML, CSS, JS, TS, React, Vue, Python, ML, SQL, Laravel, Rust, Go, Docker, K8s & QA',
      'Syntax tables, commands, and code snippets formatted for fast lookup',
      'Lifetime personal download access',
    ],
  },
  {
    slug: 'interview-resume-kit',
    title: '6-Digit Tech Interview & Resume Kit',
    tagline: 'ATS-proof software engineer resume templates, interview Q&As, and salary negotiation scripts.',
    badge: 'Career Kit',
    pricePhp: 199,
    priceUsd: 7,
    comparePhp: 499,
    grantsPro: false,
    hasDownload: true,
    formatLabel: 'ZIP (PDF Guide + Templates)',
    highlights: [
      'Tech Interview Prep PDF: Frontend, Backend, SQL, System Design & STAR answers',
      'Clean ATS-friendly Software Engineer Resume templates (HTML Print-to-PDF + Markdown)',
      'LinkedIn & GitHub portfolio checklist + recruiter cold-outreach scripts',
      'Remote & 6-digit salary negotiation email templates',
    ],
  },
  {
    slug: 'minimalist-portfolio',
    title: 'Minimalist Dev Portfolio Template',
    tagline: 'Zero-dependency dark/light architectural developer portfolio with a 5-minute free deploy guide.',
    badge: 'Portfolio',
    pricePhp: 199,
    priceUsd: 7,
    comparePhp: 499,
    grantsPro: false,
    hasDownload: true,
    formatLabel: 'ZIP (HTML Template + A4 Guide)',
    highlights: [
      'Clean architectural-tech design with built-in dark & light mode toggle',
      'Dedicated Verified DevPath Certificates & Featured Projects sections',
      'Single-file HTML/CSS with zero build tools required, 100 Lighthouse ready',
      'A4 5-minute deploy guide for free Cloudflare Pages & GitHub Pages hosting',
    ],
  },
  {
    slug: 'ai-coding-vault',
    title: 'AI Coding Workflow & AGENTS.md Vault',
    tagline: 'Battle-tested engineering prompts and drop-in AGENTS.md rules to ship 3x faster with AI.',
    badge: 'AI Workflow',
    pricePhp: 149,
    priceUsd: 5,
    comparePhp: 399,
    grantsPro: false,
    hasDownload: true,
    formatLabel: 'ZIP (A4 Playbook + 4 Rules Files)',
    highlights: [
      'A4 Engineering Playbook PDF: spec-first planning, debugging, SQL & security prompts',
      '4 ready-to-drop AGENTS.md / CLAUDE.md files (Web, Laravel, Python AI, Flutter)',
      'Works with Claude, Gemini, Cursor, and Antigravity',
      'Prevent spaghetti code and enforce automated tests on every AI session',
    ],
  },
  {
    slug: 'remote-freelance-kit',
    title: 'Remote & Freelance Dev Starter Kit',
    tagline: 'Global USD pricing benchmarks, winning proposals, milestone contract, and A4 invoice template.',
    badge: 'Freelance Kit',
    pricePhp: 249,
    priceUsd: 9,
    comparePhp: 599,
    grantsPro: false,
    hasDownload: true,
    formatLabel: 'ZIP (A4 Playbook + 3 Templates)',
    highlights: [
      'PH-to-Global USD hourly, fixed-project, and monthly retainer rate guide',
      'A4 print-ready USD/PHP Freelance Developer Invoice HTML template',
      'High-converting 1-page client proposal & discovery call questions',
      'Simple milestone-based freelance service agreement template',
    ],
  },
];

interface OrderStatusData {
  orderCode: string;
  productSlug: string;
  productTitle: string;
  buyerName: string;
  email: string;
  method: string;
  amountPhp: number;
  status: 'pending' | 'approved' | 'rejected';
  createdAt: string;
  grantsPro: boolean;
  downloadUrl: string;
}

const RECENT_ORDER_KEY = 'devpath_last_store_order_v1';

export default function StoreCatalog() {
  const [gcashNumber, setGcashNumber] = useState('09273600035');
  const [gcashName, setGcashName] = useState('John Paul Soriano');
  const [gcashQrUrl, setGcashQrUrl] = useState('/qr/gcash-qr.jpg');
  const [mayaNumber, setMayaNumber] = useState('09273600035');
  const [mayaQrUrl, setMayaQrUrl] = useState('/qr/maya-qr.jpg');
  const [dodoEnabled, setDodoEnabled] = useState(false);
  const [startingDodoSlug, setStartingDodoSlug] = useState<string | null>(null);

  const [selectedProduct, setSelectedProduct] = useState<ProductMeta | null>(null);
  const [buyerName, setBuyerName] = useState('');
  const [email, setEmail] = useState('');
  const [method, setMethod] = useState<'gcash' | 'maya'>('gcash');
  const [referenceNo, setReferenceNo] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState('');

  const [lookupCode, setLookupCode] = useState('');
  const [activeOrder, setActiveOrder] = useState<OrderStatusData | null>(null);
  const [checkingOrder, setCheckingOrder] = useState(false);
  const [lookupError, setLookupError] = useState('');

  const apiBase = getApiBase();

  useEffect(() => {
    const session = getCloudSession();
    if (session?.user) {
      if (session.user.name) setBuyerName(session.user.name);
      if (session.user.email) setEmail(session.user.email);
    }

    fetch(`${apiBase}/api/store/products`)
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (!data) return;
        if (data.gcashNumber) setGcashNumber(data.gcashNumber);
        if (data.gcashName) setGcashName(data.gcashName);
        if (data.gcashQrUrl) setGcashQrUrl(data.gcashQrUrl);
        if (data.mayaNumber) setMayaNumber(data.mayaNumber);
        if (data.mayaQrUrl) setMayaQrUrl(data.mayaQrUrl);
        setDodoEnabled(Boolean(data.dodoEnabled));
      })
      .catch(() => {});

    try {
      const urlOrder = new URLSearchParams(window.location.search).get('order');
      const savedCode = urlOrder || window.localStorage.getItem(RECENT_ORDER_KEY);
      if (savedCode) {
        setLookupCode(savedCode);
        void checkOrder(savedCode);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const checkOrder = async (codeRaw?: string) => {
    const code = (codeRaw ?? lookupCode).trim().toUpperCase();
    if (!code) return;
    setCheckingOrder(true);
    setLookupError('');
    try {
      const res = await fetch(`${apiBase}/api/store/order/${encodeURIComponent(code)}`);
      const data = await res.json();
      if (!res.ok || !data.order) {
        setActiveOrder(null);
        setLookupError(data.error || 'Order code not found.');
        return;
      }
      setActiveOrder(data.order as OrderStatusData);
      try {
        window.localStorage.setItem(RECENT_ORDER_KEY, code);
      } catch {
        // ignore
      }
    } catch {
      setLookupError('Could not check order status. Please try again.');
    } finally {
      setCheckingOrder(false);
    }
  };

  const handleDodoStoreCheckout = async (prod: ProductMeta) => {
    setStartingDodoSlug(prod.slug);
    setLookupError('');
    try {
      const session = getCloudSession();
      const res = await fetch(`${apiBase}/api/store/dodo-checkout`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          productSlug: prod.slug,
          buyerName: buyerName.trim() || session?.user?.name || 'DevPath Learner',
          email: email.trim() || session?.user?.email || '',
        }),
      });
      const data = await res.json();
      if (res.ok && data.checkoutUrl) {
        if (data.orderCode) {
          try {
            window.localStorage.setItem(RECENT_ORDER_KEY, data.orderCode);
          } catch {
            // ignore
          }
        }
        window.location.href = data.checkoutUrl;
        return;
      }
      setLookupError(data.error || 'Could not launch instant card checkout.');
    } catch {
      setLookupError('Network error starting checkout. Please try again.');
    } finally {
      setStartingDodoSlug(null);
    }
  };

  const handleSubmitOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedProduct) return;
    setFormError('');
    if (!buyerName.trim() || referenceNo.trim().length < 5) {
      setFormError('Please enter your name and a valid GCash or Maya reference number.');
      return;
    }
    if (selectedProduct.grantsPro && !email.includes('@')) {
      setFormError('Please enter your DevPath account email so we can unlock your Lifetime Pass.');
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch(`${apiBase}/api/store/order`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          productSlug: selectedProduct.slug,
          buyerName: buyerName.trim(),
          email: email.trim(),
          method,
          referenceNo: referenceNo.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.orderCode) {
        setFormError(data.error || 'Could not submit order. Please try again.');
        return;
      }
      setReferenceNo('');
      setSelectedProduct(null);
      setLookupCode(data.orderCode);
      await checkOrder(data.orderCode);
    } catch {
      setFormError('Network error. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const getProductIcon = (slug: string) => {
    if (slug === 'all-access-cert-pass') return Award;
    if (slug === 'cheatsheet-bundle') return BookOpen;
    if (slug === 'minimalist-portfolio') return Layout;
    if (slug === 'ai-coding-vault') return Cpu;
    if (slug === 'remote-freelance-kit') return Globe;
    return Briefcase;
  };

  return (
    <div className="space-y-10">
      {/* Active Order / Download Banner */}
      {activeOrder && (
        <div className="rounded-2xl border border-[var(--accent-border)] bg-[var(--bg-card)] p-5 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-xs font-bold text-[var(--accent)]">
                  {activeOrder.orderCode}
                </span>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase ${
                    activeOrder.status === 'approved'
                      ? 'bg-[var(--success-soft)] text-[var(--success)]'
                      : activeOrder.status === 'rejected'
                      ? 'bg-[var(--danger-soft)] text-[var(--danger)]'
                      : 'bg-[var(--warning-soft)] text-[var(--warning)]'
                  }`}
                >
                  {activeOrder.status}
                </span>
              </div>
              <p className="text-base font-extrabold text-[var(--text)]">{activeOrder.productTitle}</p>
              <p className="text-xs text-[var(--text-muted)]">
                {activeOrder.status === 'approved'
                  ? activeOrder.grantsPro
                    ? `Approved! Lifetime All-Access Pass is now active for ${activeOrder.email}. Sign in to download all 30 verified certificates.`
                    : 'Approved! Your digital download is unlocked below.'
                  : activeOrder.status === 'rejected'
                  ? 'We could not verify that reference number. Please double-check your payment and resubmit.'
                  : 'Payment received and queued for quick verification. Save your Order Code above and click Refresh Status shortly.'}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {activeOrder.status === 'approved' && activeOrder.downloadUrl && (
                <a
                  href={`${apiBase}${activeOrder.downloadUrl}`}
                  className="inline-flex min-h-10 items-center gap-2 rounded-xl bg-[var(--success)] px-4 py-2 text-sm font-bold text-white transition hover:opacity-90"
                >
                  <Download className="h-4 w-4" />
                  <span>Download Now</span>
                </a>
              )}
              <button
                type="button"
                onClick={() => void checkOrder(activeOrder.orderCode)}
                disabled={checkingOrder}
                className="inline-flex min-h-10 items-center gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] px-3.5 py-2 text-xs font-semibold text-[var(--text)] transition hover:border-[var(--border-strong)] disabled:opacity-60"
              >
                <RefreshCw className={`h-3.5 w-3.5 ${checkingOrder ? 'animate-spin' : ''}`} />
                <span>Refresh Status</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 3-Card Product Grid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {PRODUCTS.map((prod) => {
          const Icon = getProductIcon(prod.slug);
          const featured = prod.slug === 'all-access-cert-pass';
          return (
            <article
              key={prod.slug}
              className={`dp-card flex flex-col justify-between rounded-2xl p-6 ${
                featured ? 'ring-2 ring-[var(--accent)]' : ''
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span
                    className={`rounded-full px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider ${
                      featured
                        ? 'bg-[var(--accent)] text-white'
                        : 'border border-[var(--border)] bg-[var(--bg-muted)] text-[var(--text-muted)]'
                    }`}
                  >
                    {prod.badge}
                  </span>
                </div>

                <h2 className="mt-4 text-xl font-extrabold tracking-tight text-[var(--text)]">
                  {prod.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                  {prod.tagline}
                </p>

                <div className="mt-5 flex items-baseline gap-2.5">
                  <span className="text-3xl font-extrabold tracking-tight text-[var(--text)]">
                    ₱{prod.pricePhp}
                  </span>
                  {prod.comparePhp && (
                    <span className="text-sm font-medium text-[var(--text-subtle)] line-through">
                      ₱{prod.comparePhp}
                    </span>
                  )}
                  <span className="font-mono text-xs text-[var(--text-subtle)]">
                    · One-time
                  </span>
                </div>
                <p className="mt-1 font-mono text-[11px] text-[var(--accent)]">
                  {prod.formatLabel}
                </p>

                <ul className="mt-5 space-y-2.5 border-t border-[var(--border)] pt-5 text-sm text-[var(--text-muted)]">
                  {prod.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--success)]" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 space-y-2">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedProduct(prod);
                    setFormError('');
                  }}
                  className={`inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-bold transition ${
                    featured
                      ? 'bg-[var(--accent)] text-white hover:bg-[var(--accent-strong)]'
                      : 'border border-[var(--border-strong)] bg-[var(--bg-elevated)] text-[var(--text)] hover:border-[var(--accent)] hover:text-[var(--accent)]'
                  }`}
                >
                  <ShoppingBag className="h-4 w-4" />
                  <span>Get via GCash / Maya (₱{prod.pricePhp})</span>
                </button>
                {dodoEnabled && (
                  <button
                    type="button"
                    disabled={startingDodoSlug === prod.slug}
                    onClick={() => void handleDodoStoreCheckout(prod)}
                    className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--bg)] px-4 py-2.5 text-xs font-bold text-[var(--text-muted)] transition hover:border-[var(--accent)] hover:text-[var(--accent)] disabled:opacity-60"
                  >
                    <CreditCard className="h-4 w-4" />
                    <span>
                      {startingDodoSlug === prod.slug
                        ? 'Opening Checkout...'
                        : `Instant Card / Pay ($${prod.priceUsd})`}
                    </span>
                  </button>
                )}
              </div>
            </article>
          );
        })}
      </div>

      {/* Checkout Modal */}
      {selectedProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
          <div className="max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-[var(--border-strong)] bg-[var(--bg)] p-6 shadow-2xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[var(--accent)]">
                  GCash / Maya Checkout
                </p>
                <h3 className="mt-1 text-lg font-extrabold text-[var(--text)]">
                  {selectedProduct.title}
                </h3>
                <p className="text-sm font-bold text-[var(--accent)]">
                  Total: ₱{selectedProduct.pricePhp}.00 (One-Time)
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProduct(null)}
                aria-label="Close checkout"
                className="rounded-lg p-1.5 text-[var(--text-muted)] hover:bg-[var(--bg-muted)] hover:text-[var(--text)]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-4 flex flex-col items-center gap-4 rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-4 sm:flex-row">
              {(method === 'maya' ? mayaQrUrl : gcashQrUrl) && (
                <a
                  href={method === 'maya' ? mayaQrUrl : gcashQrUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0"
                  title="Click to enlarge QR"
                >
                  <img
                    src={method === 'maya' ? mayaQrUrl : gcashQrUrl}
                    alt={`${method === 'maya' ? 'Maya' : 'GCash'} QR Code`}
                    className="h-40 w-40 rounded-xl border border-[var(--border)] bg-white object-contain p-1.5"
                  />
                </a>
              )}
              <div className="space-y-2 text-xs text-[var(--text-muted)]">
                <p>
                  1. Scan the QR or send exactly{' '}
                  <strong className="text-[var(--text)]">₱{selectedProduct.pricePhp}.00</strong>:
                </p>
                <div className="rounded-lg bg-[var(--bg-muted)] px-3 py-2 font-mono text-[12px] text-[var(--text)]">
                  <div>
                    <strong className="text-[var(--accent)]">GCash:</strong> {gcashNumber} ({gcashName})
                  </div>
                  {mayaNumber && (
                    <div className="mt-0.5">
                      <strong className="text-[var(--success)]">Maya:</strong> {mayaNumber}
                    </div>
                  )}
                </div>
                <p>
                  2. Enter your Reference Number below. Once verified, your{' '}
                  {selectedProduct.grantsPro ? 'Lifetime Pass activates automatically' : 'download link unlocks on this page'}.
                </p>
              </div>
            </div>

            <form onSubmit={handleSubmitOrder} className="mt-4 space-y-3">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-[var(--text-subtle)]">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={buyerName}
                    onChange={(e) => setBuyerName(e.target.value)}
                    placeholder="Juan Dela Cruz"
                    className="mt-1 w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3 py-2.5 text-sm text-[var(--text)]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-[var(--text-subtle)]">
                    Email {selectedProduct.grantsPro ? '*' : '(Optional)'}
                  </label>
                  <input
                    type="email"
                    required={selectedProduct.grantsPro}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@email.com"
                    className="mt-1 w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3 py-2.5 text-sm text-[var(--text)]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-[var(--text-subtle)]">
                    Payment Method
                  </label>
                  <select
                    value={method}
                    onChange={(e) => setMethod(e.target.value as 'gcash' | 'maya')}
                    className="mt-1 w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3 py-2.5 text-sm text-[var(--text)]"
                  >
                    <option value="gcash">GCash</option>
                    <option value="maya">Maya</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-[var(--text-subtle)]">
                    Reference Number *
                  </label>
                  <input
                    type="text"
                    required
                    value={referenceNo}
                    onChange={(e) => setReferenceNo(e.target.value)}
                    placeholder="e.g. 9012 3456 7890"
                    className="mt-1 w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3 py-2.5 font-mono text-sm text-[var(--text)]"
                  />
                </div>
              </div>

              {formError && (
                <p className="rounded-xl bg-[var(--danger-soft)] px-3.5 py-2 text-xs font-semibold text-[var(--danger)]">
                  {formError}
                </p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-[var(--success)] px-5 py-2.5 text-sm font-bold text-white transition hover:opacity-90 disabled:opacity-60"
              >
                <CheckCircle2 className="h-4 w-4" />
                <span>{submitting ? 'Submitting Order...' : `Submit Payment Proof (₱${selectedProduct.pricePhp})`}</span>
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Order Lookup / Download Section */}
      <section className="dp-card rounded-2xl p-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <div className="flex items-center gap-2 text-sm font-extrabold text-[var(--text)]">
              <ShieldCheck className="h-4 w-4 text-[var(--accent)]" />
              <span>Already Purchased? Check Order Status &amp; Download</span>
            </div>
            <p className="mt-1 text-xs text-[var(--text-muted)]">
              Enter your order code (e.g. <span className="font-mono">DP-ORD-A1B2C3</span>) to check verification status or re-download your files anytime.
            </p>
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              void checkOrder();
            }}
            className="flex w-full max-w-sm items-center gap-2"
          >
            <input
              type="text"
              value={lookupCode}
              onChange={(e) => setLookupCode(e.target.value)}
              placeholder="DP-ORD-XXXXXX"
              className="w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg)] px-3.5 py-2.5 font-mono text-sm text-[var(--text)] uppercase"
            />
            <button
              type="submit"
              disabled={checkingOrder}
              className="inline-flex min-h-10 shrink-0 items-center gap-1.5 rounded-xl bg-[var(--accent)] px-4 py-2 text-sm font-bold text-white transition hover:bg-[var(--accent-strong)] disabled:opacity-60"
            >
              <Search className="h-4 w-4" />
              <span>Check</span>
            </button>
          </form>
        </div>
        {lookupError && (
          <p className="mt-3 text-xs font-semibold text-[var(--danger)]">{lookupError}</p>
        )}
      </section>

      {/* Free Promise & Terms Footer Note */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] px-5 py-4 text-xs text-[var(--text-muted)]">
        <span>
          <strong className="text-[var(--text)]">100% Free Curriculum Guarantee:</strong> All 34 courses, 420 lessons, flashcards, and 17 live sandboxes remain free forever. Purchases are governed by our{' '}
          <a href="/terms" className="font-semibold text-[var(--accent)] hover:underline">Terms of Service &amp; Refund Policy</a>.
        </span>
        <div className="flex items-center gap-4">
          <a
            href="/terms"
            className="font-semibold text-[var(--text)] hover:text-[var(--accent)] hover:underline"
          >
            Terms of Service
          </a>
          <a
            href="/contact"
            className="inline-flex items-center gap-1 font-semibold text-[var(--accent)] hover:underline"
          >
            <span>Need help?</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
}
