import { useEffect, useState } from 'react';
import {
  Award,
  BarChart3,
  Eye,
  KeyRound,
  Lock,
  RefreshCw,
  ShieldCheck,
  Terminal,
  Trash2,
  Users,
} from 'lucide-react';
import { getApiBase } from '@/lib/cloudSync';

interface AdminStats {
  totals: {
    totalViews: number;
    todayViews: number;
    totalUsers: number;
    totalProUsers?: number;
    totalCertificates: number;
    totalRuns: number;
    avgExamScore: number;
  };
  viewsByDay: Array<{ day: string; views: number }>;
  topCourses: Array<{ courseSlug: string; views: number }>;
  topPages: Array<{ path: string; views: number }>;
  runnerBreakdown: Array<{ language: string; runs: number }>;
  recentCertificates: Array<{
    certId: string;
    learnerName: string;
    courseSlug: string;
    courseTitle: string;
    score: number;
    issuedAt: string;
  }>;
  recentFeedback?: Array<{
    id: number;
    kind: string;
    message: string;
    pagePath: string;
    contact: string;
    createdAt: string;
  }>;
  accounts?: Array<{
    id: number;
    name: string;
    email: string;
    handle: string;
    isPublic: boolean;
    plan?: string;
    completedLessons: number;
    solvedChallenges: number;
    totalCertificates: number;
    updatedAt: string;
  }>;
  certPayments?: Array<{
    id: number;
    certId: string;
    learnerName: string;
    courseTitle: string;
    email: string;
    method: string;
    referenceNo: string;
    amountPhp: number;
    status: string;
    createdAt: string;
  }>;
}

const ADMIN_SESSION_KEY = 'devpath_admin_key_v1';
const PAGE_SIZE = 10;

function Pager({
  page,
  totalItems,
  pageSize = PAGE_SIZE,
  onChange,
}: {
  page: number;
  totalItems: number;
  pageSize?: number;
  onChange: (nextPage: number) => void;
}) {
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  if (totalPages <= 1) return null;
  const start = (page - 1) * pageSize + 1;
  const end = Math.min(totalItems, page * pageSize);
  return (
    <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] pt-4 text-xs">
      <span className="text-[var(--text-muted)]">
        Showing <strong>{start}-{end}</strong> of <strong>{totalItems}</strong>
      </span>
      <div className="flex items-center gap-2">
        <button
          type="button"
          disabled={page <= 1}
          onClick={() => onChange(page - 1)}
          className="rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 py-1.5 font-semibold text-[var(--text)] transition hover:bg-[var(--bg-muted)] disabled:opacity-40"
        >
          Previous
        </button>
        <span className="font-mono text-[var(--text-subtle)]">
          Page {page} / {totalPages}
        </span>
        <button
          type="button"
          disabled={page >= totalPages}
          onClick={() => onChange(page + 1)}
          className="rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 py-1.5 font-semibold text-[var(--text)] transition hover:bg-[var(--bg-muted)] disabled:opacity-40"
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default function AdminDashboard() {
  const [adminKey, setAdminKey] = useState('');
  const [inputKey, setInputKey] = useState('');
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [storeOrders, setStoreOrders] = useState<
    Array<{
      id: number;
      order_code: string;
      product_slug: string;
      product_title: string;
      buyer_name: string;
      email: string;
      method: string;
      amount_php: number;
      reference_no: string;
      status: string;
      created_at: string;
    }>
  >([]);
  const [accountQuery, setAccountQuery] = useState('');
  const [certQuery, setCertQuery] = useState('');
  const [paymentsPage, setPaymentsPage] = useState(1);
  const [accountsPage, setAccountsPage] = useState(1);
  const [feedbackPage, setFeedbackPage] = useState(1);
  const [certsPage, setCertsPage] = useState(1);
  const [busyAction, setBusyAction] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleStoreOrderAction = async (
    orderId: number,
    action: 'approve' | 'reject' | 'delete',
    label: string
  ) => {
    if (action === 'delete' && !window.confirm(`Delete store order ${label}?`)) return;
    setBusyAction(`store:${orderId}`);
    try {
      const res = await fetch(`${getApiBase()}/api/admin/store-orders/${orderId}/${action}`, {
        method: 'POST',
        headers: { 'X-Admin-Key': adminKey },
      });
      if (res.ok) {
        await loadStats(adminKey);
      } else {
        const d = await res.json().catch(() => ({}));
        setError(d.error || `Failed to ${action} store order.`);
      }
    } finally {
      setBusyAction(null);
    }
  };

  const handleDeletePayment = async (payId: number, learnerName: string, referenceNo: string) => {
    if (!window.confirm(`Delete payment record (${referenceNo}) for "${learnerName}"?`)) return;
    setBusyAction(`pay:${payId}`);
    try {
      const res = await fetch(`${getApiBase()}/api/admin/payments/${payId}/delete`, {
        method: 'POST',
        headers: { 'X-Admin-Key': adminKey },
      });
      if (res.ok) {
        await loadStats(adminKey);
      } else {
        const d = await res.json().catch(() => ({}));
        setError(d.error || 'Failed to delete payment record.');
      }
    } finally {
      setBusyAction(null);
    }
  };

  const handleDeleteUser = async (userId: number, name: string, email: string) => {
    if (!window.confirm(`Delete account "${name}" (${email})? This cannot be undone.`)) return;
    setBusyAction(`user:${userId}`);
    try {
      const res = await fetch(`${getApiBase()}/api/admin/users/${userId}/delete`, {
        method: 'POST',
        headers: { 'X-Admin-Key': adminKey },
      });
      if (res.ok) {
        await loadStats(adminKey);
      } else {
        const d = await res.json().catch(() => ({}));
        setError(d.error || 'Failed to delete user.');
      }
    } finally {
      setBusyAction(null);
    }
  };

  const handleDeleteCert = async (certId: string, learnerName: string) => {
    if (!window.confirm(`Delete certificate ${certId} for "${learnerName}"? This permanently removes it from /verify.`)) return;
    setBusyAction(`cert:${certId}`);
    try {
      const res = await fetch(`${getApiBase()}/api/admin/certificates/${encodeURIComponent(certId)}/delete`, {
        method: 'POST',
        headers: { 'X-Admin-Key': adminKey },
      });
      if (res.ok) {
        await loadStats(adminKey);
      } else {
        const d = await res.json().catch(() => ({}));
        setError(d.error || 'Failed to delete certificate.');
      }
    } finally {
      setBusyAction(null);
    }
  };

  const loadStats = async (key: string) => {
    const trimmed = key.trim();
    if (!trimmed) return;
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`${getApiBase()}/api/admin/stats`, {
        headers: { 'X-Admin-Key': trimmed },
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Unauthorized');
        setStats(null);
        if (res.status === 401) {
          sessionStorage.removeItem(ADMIN_SESSION_KEY);
          setAdminKey('');
        }
      } else {
        setStats(data as AdminStats);
        setAdminKey(trimmed);
        sessionStorage.setItem(ADMIN_SESSION_KEY, trimmed);
        try {
          const sRes = await fetch(`${getApiBase()}/api/admin/store-orders`, {
            headers: { 'X-Admin-Key': trimmed },
          });
          if (sRes.ok) {
            const sData = await sRes.json();
            setStoreOrders(Array.isArray(sData.orders) ? sData.orders : []);
          }
        } catch {
          // ignore store orders fetch error
        }
      }
    } catch {
      setError('Could not reach DevPath Analytics API.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const saved = sessionStorage.getItem(ADMIN_SESSION_KEY);
    if (saved) {
      void loadStats(saved);
    }
  }, []);

  const handleUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    void loadStats(inputKey);
  };

  const handleLock = () => {
    sessionStorage.removeItem(ADMIN_SESSION_KEY);
    setAdminKey('');
    setInputKey('');
    setStats(null);
  };

  if (!stats) {
    return (
      <div className="mx-auto max-w-md rounded-3xl bg-[var(--bg-elevated)] p-8">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--accent-soft)] text-[var(--accent)]">
          <KeyRound className="h-6 w-6" />
        </div>
        <h2 className="mt-4 text-xl font-extrabold text-[var(--text)]">Admin Analytics Access</h2>
        <p className="mt-1.5 text-sm text-[var(--text-muted)]">
          Enter your server admin key to view privacy-friendly DevPath traffic, compiler usage, and certificate metrics.
        </p>

        <form onSubmit={handleUnlock} className="mt-6 space-y-3">
          <input
            type="password"
            value={inputKey}
            onChange={(e) => setInputKey(e.target.value)}
            placeholder="Enter DEVPATH_ADMIN_KEY..."
            required
            className="min-h-12 w-full rounded-2xl bg-[var(--bg-muted)] px-4 py-3 font-mono text-sm text-[var(--text)] outline-none focus:ring-2 focus:ring-[var(--accent)]"
          />
          <button
            type="submit"
            disabled={loading}
            className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-2xl bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[var(--accent-strong)] disabled:opacity-60"
          >
            <BarChart3 className="h-4 w-4" />
            <span>{loading ? 'Unlocking...' : 'Unlock Dashboard'}</span>
          </button>
        </form>

        {error && <p className="mt-3 text-xs font-medium text-rose-600">{error}</p>}
      </div>
    );
  }

  const maxDayViews = Math.max(1, ...stats.viewsByDay.map((d) => d.views));

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-[var(--text-muted)]">
          Cookieless, zero-PII metrics backed directly by SQLite on your droplet.
        </p>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => void loadStats(adminKey)}
            disabled={loading}
            className="inline-flex min-h-11 items-center gap-2 rounded-2xl bg-[var(--bg-elevated)] px-4 py-2.5 text-sm font-semibold text-[var(--text)] transition hover:bg-[var(--accent-soft)] hover:text-[var(--accent)]"
          >
            <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
            <span>Refresh</span>
          </button>
          <button
            type="button"
            onClick={handleLock}
            className="inline-flex min-h-11 items-center gap-2 rounded-2xl bg-[var(--bg-muted)] px-4 py-2.5 text-sm font-semibold text-[var(--text-muted)] transition hover:text-[var(--text)]"
          >
            <Lock className="h-4 w-4" />
            <span>Lock</span>
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-3xl bg-[var(--bg-elevated)] p-6">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[var(--text-subtle)]">
            <Eye className="h-4 w-4 text-[var(--accent)]" />
            Page Views
          </div>
          <p className="mt-2 text-3xl font-extrabold text-[var(--text)]">
            {stats.totals.totalViews.toLocaleString()}
          </p>
          <p className="mt-1 text-xs font-medium text-[var(--success)]">
            +{stats.totals.todayViews} today (UTC+8)
          </p>
        </div>

        <div className="rounded-3xl bg-[var(--bg-elevated)] p-6">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[var(--text-subtle)]">
            <Users className="h-4 w-4 text-[var(--accent)]" />
            Cloud Sync Accounts
          </div>
          <p className="mt-2 text-3xl font-extrabold text-[var(--text)]">
            {stats.totals.totalUsers.toLocaleString()}
          </p>
          <p className="mt-1 text-xs text-[var(--text-muted)]">Registered learners</p>
        </div>

        <div className="rounded-3xl bg-[var(--bg-elevated)] p-6">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[var(--text-subtle)]">
            <Award className="h-4 w-4 text-[var(--success)]" />
            Certificates Issued
          </div>
          <p className="mt-2 text-3xl font-extrabold text-[var(--success)]">
            {stats.totals.totalCertificates.toLocaleString()}
          </p>
          <p className="mt-1 text-xs text-[var(--text-muted)]">
            Avg score: {stats.totals.avgExamScore}%
          </p>
        </div>

        <div className="rounded-3xl bg-[var(--bg-elevated)] p-6">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[var(--text-subtle)]">
            <Terminal className="h-4 w-4 text-[var(--accent)]" />
            Live Code Runs
          </div>
          <p className="mt-2 text-3xl font-extrabold text-[var(--text)]">
            {stats.totals.totalRuns.toLocaleString()}
          </p>
          <p className="mt-1 text-xs text-[var(--text-muted)]">Via /api/run compiler</p>
        </div>
      </div>

      {/* Pending & Recent Certificate Payments (₱49 GCash / Maya) */}
      <div className="rounded-3xl bg-[var(--bg-elevated)] p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-base font-extrabold text-[var(--text)]">
            Certificate Payments · ₱49 GCash / Maya ({stats.certPayments?.length ?? 0})
          </h2>
          {(stats.certPayments?.filter((p) => p.status === 'pending').length ?? 0) > 0 && (
            <span className="rounded-full bg-amber-500/15 px-3 py-1 text-xs font-bold text-amber-600 dark:text-amber-400">
              {stats.certPayments?.filter((p) => p.status === 'pending').length} pending approval
            </span>
          )}
        </div>
        {!stats.certPayments || stats.certPayments.length === 0 ? (
          <p className="mt-4 text-sm text-[var(--text-muted)]">No GCash/Maya payment proofs submitted yet.</p>
        ) : (
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="text-xs uppercase text-[var(--text-subtle)]">
                <tr>
                  <th className="pb-3 pr-4">Learner</th>
                  <th className="pb-3 pr-4">Track / Cert ID</th>
                  <th className="pb-3 pr-4">Method &amp; Ref #</th>
                  <th className="pb-3 pr-4">Status</th>
                  <th className="pb-3 pr-4">Submitted</th>
                  <th className="pb-3">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border)]">
                {stats.certPayments
                  .slice((paymentsPage - 1) * PAGE_SIZE, paymentsPage * PAGE_SIZE)
                  .map((p) => (
                  <tr key={p.id}>
                    <td className="py-3 pr-4">
                      <div className="font-semibold text-[var(--text)]">{p.learnerName}</div>
                      {p.email && <div className="font-mono text-xs text-[var(--text-muted)]">{p.email}</div>}
                    </td>
                    <td className="py-3 pr-4">
                      <div className="font-medium text-[var(--text)]">{p.courseTitle}</div>
                      <div className="font-mono text-xs text-[var(--text-muted)]">{p.certId}</div>
                    </td>
                    <td className="py-3 pr-4">
                      <span className="rounded-full bg-[var(--accent-soft)] px-2 py-0.5 text-[11px] font-bold uppercase text-[var(--accent)]">
                        {p.method}
                      </span>{' '}
                      <span className="font-mono text-xs font-bold text-[var(--text)]">{p.referenceNo}</span>
                    </td>
                    <td className="py-3 pr-4 text-xs font-bold uppercase">
                      {p.status === 'approved' ? (
                        <span className="text-[var(--success)]">Approved</span>
                      ) : p.status === 'rejected' ? (
                        <span className="text-rose-500">Rejected</span>
                      ) : (
                        <span className="text-amber-600 dark:text-amber-400">Pending</span>
                      )}
                    </td>
                    <td className="py-3 pr-4 font-mono text-xs text-[var(--text-muted)]">{p.createdAt}</td>
                    <td className="py-3">
                      <div className="flex flex-wrap items-center gap-2">
                        {p.status === 'pending' && (
                          <>
                            <button
                              type="button"
                              onClick={async () => {
                                await fetch(`${getApiBase()}/api/admin/payments/${p.id}/approve`, {
                                  method: 'POST',
                                  headers: { 'X-Admin-Key': adminKey },
                                });
                                void loadStats(adminKey);
                              }}
                              className="rounded-xl bg-[var(--success)] px-3 py-1.5 text-xs font-bold text-white hover:opacity-90"
                            >
                              Approve &amp; Unlock
                            </button>
                            <button
                              type="button"
                              onClick={async () => {
                                await fetch(`${getApiBase()}/api/admin/payments/${p.id}/reject`, {
                                  method: 'POST',
                                  headers: { 'X-Admin-Key': adminKey },
                                });
                                void loadStats(adminKey);
                              }}
                              className="rounded-xl bg-[var(--bg-muted)] px-3 py-1.5 text-xs font-semibold text-rose-500 hover:opacity-85"
                            >
                              Reject
                            </button>
                          </>
                        )}
                        <button
                          type="button"
                          disabled={busyAction === `pay:${p.id}`}
                          onClick={() => void handleDeletePayment(p.id, p.learnerName, p.referenceNo)}
                          className="inline-flex items-center gap-1 rounded-xl bg-[var(--bg-muted)] px-3 py-1.5 text-xs font-semibold text-rose-500 transition hover:bg-rose-500/15 disabled:opacity-50"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          <span>{busyAction === `pay:${p.id}` ? 'Deleting...' : 'Delete'}</span>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <Pager
              page={paymentsPage}
              totalItems={stats.certPayments.length}
              onChange={setPaymentsPage}
            />
          </div>
        )}
      </div>

      {/* 14-Day Traffic Bar Chart */}
      <div className="rounded-3xl bg-[var(--bg-elevated)] p-6">
        <h2 className="text-base font-extrabold text-[var(--text)]">Page Views (Last 14 Days)</h2>
        <div className="mt-6 flex h-44 items-end gap-2">
          {stats.viewsByDay.map((d) => {
            const pct = Math.max(4, Math.round((d.views / maxDayViews) * 100));
            return (
              <div key={d.day} className="group flex flex-1 flex-col items-center gap-2">
                <div className="relative flex h-36 w-full items-end">
                  <div
                    style={{ height: `${pct}%` }}
                    title={`${d.day}: ${d.views} views`}
                    className="w-full rounded-t-xl bg-[var(--accent)]/85 transition group-hover:bg-[var(--accent)]"
                  />
                </div>
                <span className="text-[10px] font-medium text-[var(--text-subtle)]">
                  {d.day.slice(5)}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Popular Tracks + Compiler Breakdown */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-3xl bg-[var(--bg-elevated)] p-6">
          <h2 className="text-base font-extrabold text-[var(--text)]">Most Popular Tracks</h2>
          {stats.topCourses.length === 0 ? (
            <p className="mt-4 text-sm text-[var(--text-muted)]">No course views logged yet.</p>
          ) : (
            <ul className="mt-4 space-y-2.5">
              {stats.topCourses.map((c) => (
                <li
                  key={c.courseSlug}
                  className="flex items-center justify-between rounded-2xl bg-[var(--bg-muted)] px-4 py-2.5 text-sm"
                >
                  <span className="font-semibold text-[var(--text)]">{c.courseSlug}</span>
                  <span className="font-mono text-xs font-bold text-[var(--accent)]">
                    {c.views} views
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="rounded-3xl bg-[var(--bg-elevated)] p-6">
          <h2 className="text-base font-extrabold text-[var(--text)]">Live Compiler Usage</h2>
          {stats.runnerBreakdown.length === 0 ? (
            <p className="mt-4 text-sm text-[var(--text-muted)]">No live code runs logged yet.</p>
          ) : (
            <ul className="mt-4 space-y-2.5">
              {stats.runnerBreakdown.map((r) => (
                <li
                  key={r.language}
                  className="flex items-center justify-between rounded-2xl bg-[var(--bg-muted)] px-4 py-2.5 text-sm"
                >
                  <span className="font-mono font-bold uppercase text-[var(--text)]">{r.language}</span>
                  <span className="font-mono text-xs font-bold text-[var(--success)]">
                    {r.runs} runs
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {/* Store Orders (GCash / Maya) */}
      <div className="rounded-3xl bg-[var(--bg-elevated)] p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-base font-extrabold text-[var(--text)]">
            DevPath Store Orders ({storeOrders.length})
          </h2>
          <span className="font-mono text-xs text-[var(--text-subtle)]">
            Pending: {storeOrders.filter((o) => o.status === 'pending').length}
          </span>
        </div>
        {storeOrders.length === 0 ? (
          <p className="mt-4 text-sm text-[var(--text-muted)]">No store orders yet.</p>
        ) : (
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-[var(--border)] text-[11px] uppercase tracking-wider text-[var(--text-subtle)]">
                  <th className="py-2 pr-3">Order</th>
                  <th className="py-2 pr-3">Buyer</th>
                  <th className="py-2 pr-3">Product</th>
                  <th className="py-2 pr-3">Ref #</th>
                  <th className="py-2 pr-3">Status</th>
                  <th className="py-2 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border)]">
                {storeOrders.map((o) => (
                  <tr key={o.id}>
                    <td className="py-2.5 pr-3 font-mono font-bold text-[var(--accent)]">
                      {o.order_code}
                      <div className="text-[10px] font-normal text-[var(--text-subtle)]">
                        ₱{o.amount_php} · {o.method.toUpperCase()}
                      </div>
                    </td>
                    <td className="py-2.5 pr-3">
                      <div className="font-semibold text-[var(--text)]">{o.buyer_name}</div>
                      {o.email && <div className="text-[11px] text-[var(--text-muted)]">{o.email}</div>}
                    </td>
                    <td className="py-2.5 pr-3 text-[var(--text)]">{o.product_title}</td>
                    <td className="py-2.5 pr-3 font-mono text-[var(--text)]">{o.reference_no}</td>
                    <td className="py-2.5 pr-3">
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase ${
                          o.status === 'approved'
                            ? 'bg-[var(--success-soft)] text-[var(--success)]'
                            : o.status === 'rejected'
                            ? 'bg-[var(--danger-soft)] text-[var(--danger)]'
                            : 'bg-[var(--warning-soft)] text-[var(--warning)]'
                        }`}
                      >
                        {o.status}
                      </span>
                    </td>
                    <td className="py-2.5 text-right">
                      <div className="inline-flex items-center gap-1.5">
                        {o.status !== 'approved' && (
                          <button
                            type="button"
                            disabled={busyAction === `store:${o.id}`}
                            onClick={() => void handleStoreOrderAction(o.id, 'approve', o.order_code)}
                            className="rounded-lg bg-[var(--success)] px-2.5 py-1 text-[11px] font-bold text-white hover:opacity-90 disabled:opacity-50"
                          >
                            Approve
                          </button>
                        )}
                        {o.status === 'pending' && (
                          <button
                            type="button"
                            disabled={busyAction === `store:${o.id}`}
                            onClick={() => void handleStoreOrderAction(o.id, 'reject', o.order_code)}
                            className="rounded-lg bg-[var(--bg-muted)] px-2.5 py-1 text-[11px] font-semibold text-[var(--text-muted)] hover:text-[var(--danger)] disabled:opacity-50"
                          >
                            Reject
                          </button>
                        )}
                        <button
                          type="button"
                          disabled={busyAction === `store:${o.id}`}
                          onClick={() => void handleStoreOrderAction(o.id, 'delete', o.order_code)}
                          className="rounded-lg bg-[var(--danger-soft)] px-2.5 py-1 text-[11px] font-semibold text-[var(--danger)] hover:opacity-85 disabled:opacity-50"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Registered Learner Accounts */}
      <div className="rounded-3xl bg-[var(--bg-elevated)] p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-base font-extrabold text-[var(--text)]">
            Registered Accounts ({stats.accounts?.length ?? 0})
          </h2>
          <input
            type="text"
            value={accountQuery}
            onChange={(e) => {
              setAccountQuery(e.target.value);
              setAccountsPage(1);
            }}
            placeholder="Search name, email, or handle..."
            className="min-h-10 w-full max-w-xs rounded-2xl bg-[var(--bg-muted)] px-4 py-2 text-xs text-[var(--text)] outline-none focus:ring-2 focus:ring-[var(--accent)]"
          />
        </div>
        {!stats.accounts || stats.accounts.length === 0 ? (
          <p className="mt-4 text-sm text-[var(--text-muted)]">No registered Cloud Sync accounts yet.</p>
        ) : (() => {
          const q = accountQuery.trim().toLowerCase();
          const filteredAccounts = stats.accounts.filter((a) =>
            !q
              ? true
              : a.name.toLowerCase().includes(q) ||
                a.email.toLowerCase().includes(q) ||
                a.handle.toLowerCase().includes(q)
          );
          const safeAccPage = Math.min(accountsPage, Math.max(1, Math.ceil(filteredAccounts.length / PAGE_SIZE)));
          const pagedAccounts = filteredAccounts.slice((safeAccPage - 1) * PAGE_SIZE, safeAccPage * PAGE_SIZE);
          return (
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="text-xs uppercase text-[var(--text-subtle)]">
                <tr>
                  <th className="pb-3 pr-4">Name</th>
                  <th className="pb-3 pr-4">Email</th>
                  <th className="pb-3 pr-4">Handle / Visibility</th>
                  <th className="pb-3 pr-4">Lessons</th>
                  <th className="pb-3 pr-4">Challenges</th>
                  <th className="pb-3 pr-4">Certs</th>
                  <th className="pb-3 pr-4">Last Active</th>
                  <th className="pb-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border)]">
                {pagedAccounts.map((a) => (
                    <tr key={a.id}>
                      <td className="py-3 pr-4 font-semibold text-[var(--text)]">
                        <span>{a.name}</span>
                        {(a as { plan?: string }).plan === 'pro' && (
                          <span className="ml-2 inline-flex items-center rounded-full bg-[var(--accent-soft)] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[var(--accent)]">
                            PRO
                          </span>
                        )}
                      </td>
                      <td className="py-3 pr-4 font-mono text-xs text-[var(--text-muted)]">{a.email}</td>
                      <td className="py-3 pr-4 text-xs">
                        {a.handle ? (
                          a.isPublic ? (
                            <a
                              href={`/profile?u=${encodeURIComponent(a.handle)}`}
                              className="inline-flex items-center gap-1 rounded-full bg-[var(--success-soft)] px-2.5 py-0.5 font-mono font-bold text-[var(--success)] hover:underline"
                            >
                              @{a.handle} (Public)
                            </a>
                          ) : (
                            <span className="rounded-full bg-[var(--bg-muted)] px-2.5 py-0.5 font-mono text-[var(--text-muted)]">
                              @{a.handle} (Private)
                            </span>
                          )
                        ) : (
                          <span className="text-[var(--text-subtle)]">Private</span>
                        )}
                      </td>
                      <td className="py-3 pr-4 font-mono text-xs font-bold text-[var(--text)]">
                        {a.completedLessons}
                      </td>
                      <td className="py-3 pr-4 font-mono text-xs font-bold text-[var(--accent)]">
                        {a.solvedChallenges}
                      </td>
                      <td className="py-3 pr-4 font-mono text-xs font-bold text-[var(--success)]">
                        {a.totalCertificates}
                      </td>
                      <td className="py-3 pr-4 font-mono text-xs text-[var(--text-subtle)]">{a.updatedAt}</td>
                      <td className="py-3 text-right">
                        <button
                          type="button"
                          disabled={busyAction === `user:${a.id}`}
                          onClick={() => void handleDeleteUser(a.id, a.name, a.email)}
                          className="inline-flex items-center gap-1 rounded-xl px-2.5 py-1.5 text-xs font-semibold text-rose-500 transition hover:bg-rose-500/10 disabled:opacity-50"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          <span>Delete</span>
                        </button>
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
            <Pager
              page={safeAccPage}
              totalItems={filteredAccounts.length}
              onChange={setAccountsPage}
            />
          </div>
          );
        })()}
      </div>

      {/* Recent Feedback & Track Requests */}
      <div className="rounded-3xl bg-[var(--bg-elevated)] p-6">
        <h2 className="text-base font-extrabold text-[var(--text)]">
          Learner Feedback &amp; Track Requests ({stats.recentFeedback?.length ?? 0})
        </h2>
        {!stats.recentFeedback || stats.recentFeedback.length === 0 ? (
          <p className="mt-4 text-sm text-[var(--text-muted)]">No feedback submissions yet.</p>
        ) : (
          <>
            <ul className="mt-4 space-y-2.5">
              {stats.recentFeedback
                .slice((feedbackPage - 1) * PAGE_SIZE, feedbackPage * PAGE_SIZE)
                .map((fb) => (
                <li key={fb.id} className="rounded-2xl bg-[var(--bg-muted)] p-4 text-sm">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="rounded-full bg-[var(--accent-soft)] px-2.5 py-0.5 font-bold uppercase text-[var(--accent)]">
                      {fb.kind}
                    </span>
                    <span className="font-mono text-[var(--text-subtle)]">
                      {fb.pagePath} · {fb.createdAt}
                    </span>
                  </div>
                  <p className="mt-2 whitespace-pre-wrap text-[var(--text)]">{fb.message}</p>
                  {fb.contact && (
                    <p className="mt-1 text-xs text-[var(--text-muted)]">Contact: {fb.contact}</p>
                  )}
                </li>
              ))}
            </ul>
            <Pager
              page={feedbackPage}
              totalItems={stats.recentFeedback.length}
              onChange={setFeedbackPage}
            />
          </>
        )}
      </div>

      {/* Verified Certificates */}
      <div className="rounded-3xl bg-[var(--bg-elevated)] p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-base font-extrabold text-[var(--text)]">
            Verified Certificates ({stats.recentCertificates.length})
          </h2>
          <input
            type="text"
            value={certQuery}
            onChange={(e) => {
              setCertQuery(e.target.value);
              setCertsPage(1);
            }}
            placeholder="Search learner, track, or cert ID..."
            className="min-h-10 w-full max-w-xs rounded-2xl bg-[var(--bg-muted)] px-4 py-2 text-xs text-[var(--text)] outline-none focus:ring-2 focus:ring-[var(--accent)]"
          />
        </div>
        {stats.recentCertificates.length === 0 ? (
          <p className="mt-4 text-sm text-[var(--text-muted)]">No certificates issued yet.</p>
        ) : (() => {
          const cq = certQuery.trim().toLowerCase();
          const filteredCerts = stats.recentCertificates.filter((c) =>
            !cq
              ? true
              : c.learnerName.toLowerCase().includes(cq) ||
                c.courseTitle.toLowerCase().includes(cq) ||
                c.certId.toLowerCase().includes(cq)
          );
          const safeCertPage = Math.min(certsPage, Math.max(1, Math.ceil(filteredCerts.length / PAGE_SIZE)));
          const pagedCerts = filteredCerts.slice((safeCertPage - 1) * PAGE_SIZE, safeCertPage * PAGE_SIZE);
          return (
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="text-xs uppercase tracking-wider text-[var(--text-subtle)]">
                  <th className="pb-3 pr-4">Learner</th>
                  <th className="pb-3 pr-4">Track</th>
                  <th className="pb-3 pr-4">Score</th>
                  <th className="pb-3 pr-4">Issued</th>
                  <th className="pb-3 pr-4 text-right">Verify</th>
                  <th className="pb-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border)]">
                {pagedCerts.map((c) => (
                  <tr key={c.certId}>
                    <td className="py-3 pr-4 font-semibold text-[var(--text)]">{c.learnerName}</td>
                    <td className="py-3 pr-4 text-[var(--text-muted)]">{c.courseTitle}</td>
                    <td className="py-3 pr-4 font-bold text-[var(--success)]">{c.score}%</td>
                    <td className="py-3 pr-4 font-mono text-xs text-[var(--text-muted)]">{c.issuedAt}</td>
                    <td className="py-3 pr-4 text-right">
                      <a
                        href={`/verify?id=${encodeURIComponent(c.certId)}`}
                        className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-[var(--accent)] hover:underline"
                      >
                        <ShieldCheck className="h-3.5 w-3.5" />
                        {c.certId}
                      </a>
                    </td>
                    <td className="py-3 text-right">
                      <button
                        type="button"
                        disabled={busyAction === `cert:${c.certId}`}
                        onClick={() => void handleDeleteCert(c.certId, c.learnerName)}
                        className="inline-flex items-center gap-1 rounded-xl px-2.5 py-1.5 text-xs font-semibold text-rose-500 transition hover:bg-rose-500/10 disabled:opacity-50"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        <span>Delete</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <Pager
              page={safeCertPage}
              totalItems={filteredCerts.length}
              onChange={setCertsPage}
            />
          </div>
          );
        })()}
      </div>
    </div>
  );
}
