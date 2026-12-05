import { useEffect, useState } from 'react';
import { Award, Check, Crown, ExternalLink, FileText, ShieldCheck, Zap } from 'lucide-react';
import {
  fetchCurrentUser,
  fetchProConfig,
  getCloudSession,
  setCloudSession,
  type CloudSession,
  type ProCheckoutConfig,
} from '@/lib/cloudSync';

function buildCheckoutUrl(baseUrl: string, email?: string): string {
  if (!baseUrl) return '';
  if (!email) return baseUrl;
  const sep = baseUrl.includes('?') ? '&' : '?';
  return `${baseUrl}${sep}checkout[email]=${encodeURIComponent(email)}&checkout[custom][user_email]=${encodeURIComponent(email)}`;
}

export default function ProPricingView() {
  const [billing, setBilling] = useState<'yearly' | 'monthly'>('yearly');
  const [session, setSession] = useState<CloudSession | null>(null);
  const [config, setConfig] = useState<ProCheckoutConfig>({
    enabled: false,
    monthlyUrl: '',
    yearlyUrl: '',
    lifetimeUrl: '',
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const s = getCloudSession();
    setSession(s);
    Promise.all([
      fetchProConfig(),
      s ? fetchCurrentUser(s.token) : Promise.resolve(null),
    ]).then(([cfg, freshUser]) => {
      setConfig(cfg);
      if (s && freshUser) {
        const updated: CloudSession = { token: s.token, user: freshUser };
        setCloudSession(updated);
        setSession(updated);
      }
      setLoading(false);
    });
  }, []);

  const isPro = session?.user?.plan === 'pro';
  const activeUrl =
    billing === 'yearly'
      ? buildCheckoutUrl(config.yearlyUrl || config.monthlyUrl, session?.user?.email)
      : buildCheckoutUrl(config.monthlyUrl || config.yearlyUrl, session?.user?.email);

  return (
    <div className="mx-auto max-w-5xl px-5 py-14 sm:px-6 lg:px-8">
      <div className="text-center">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-soft)] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[var(--accent)]">
          <Crown className="h-3.5 w-3.5" />
          DevPath Pro
        </span>
        <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[var(--text)] sm:text-5xl">
          Learning stays free. Upgrade for career tools.
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-base text-[var(--text-muted)]">
          Every track, interactive lesson, 13-language playground, and verifiable certificate stays 100% free.
          DevPath Pro adds recruiter-ready career exports and helps fund free server compute for students.
        </p>

        {isPro && (
          <div className="mx-auto mt-6 inline-flex items-center gap-2 rounded-2xl bg-[var(--success-soft)] px-5 py-3 text-sm font-bold text-[var(--success)]">
            <ShieldCheck className="h-5 w-5" />
            <span>
              You are on DevPath Pro ({session?.user?.email})
              {session?.user?.planRenewsAt ? ` · Renews ${session.user.planRenewsAt}` : ''}
            </span>
          </div>
        )}

        <div className="mt-8 inline-flex items-center rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-1">
          <button
            type="button"
            onClick={() => setBilling('monthly')}
            className={`rounded-xl px-4 py-2 text-sm font-semibold transition ${
              billing === 'monthly'
                ? 'bg-[var(--accent)] text-white'
                : 'text-[var(--text-muted)] hover:text-[var(--text)]'
            }`}
          >
            Monthly
          </button>
          <button
            type="button"
            onClick={() => setBilling('yearly')}
            className={`rounded-xl px-4 py-2 text-sm font-semibold transition ${
              billing === 'yearly'
                ? 'bg-[var(--accent)] text-white'
                : 'text-[var(--text-muted)] hover:text-[var(--text)]'
            }`}
          >
            Yearly <span className="ml-1 text-xs opacity-90">(Save 35%)</span>
          </button>
        </div>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
        {/* Free Tier */}
        <div className="flex flex-col justify-between rounded-3xl border border-[var(--border)] bg-[var(--bg-elevated)] p-8">
          <div>
            <p className="text-sm font-bold uppercase tracking-wider text-[var(--text-subtle)]">
              Free Forever
            </p>
            <div className="mt-3 flex items-baseline gap-1">
              <span className="text-4xl font-extrabold text-[var(--text)]">$0</span>
              <span className="text-sm text-[var(--text-muted)]">/ forever</span>
            </div>
            <p className="mt-3 text-sm text-[var(--text-muted)]">
              Everything you need to learn software engineering from scratch with zero barriers.
            </p>
            <ul className="mt-6 space-y-3 text-sm text-[var(--text)]">
              {[
                'All 25 interactive tracks & 312 lessons',
                '13-language live browser Playground',
                '36 auto-graded Practice Arena challenges',
                '8 guided portfolio projects & flashcards',
                'Verifiable certificates & public profile',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--success)]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <a
            href="/courses"
            className="mt-8 inline-flex min-h-12 w-full items-center justify-center rounded-2xl border border-[var(--border)] bg-[var(--bg)] px-5 py-3 text-sm font-bold text-[var(--text)] transition hover:bg-[var(--bg-muted)]"
          >
            Start Learning Free
          </a>
        </div>

        {/* Pro Tier */}
        <div className="relative flex flex-col justify-between rounded-3xl border-2 border-[var(--accent)] bg-[var(--bg-elevated)] p-8 shadow-lg">
          <div>
            <div className="flex items-center justify-between gap-2">
              <p className="text-sm font-bold uppercase tracking-wider text-[var(--accent)]">
                DevPath Pro
              </p>
              <span className="rounded-full bg-[var(--accent-soft)] px-3 py-1 text-xs font-bold text-[var(--accent)]">
                Powered by Lemon Squeezy
              </span>
            </div>
            <div className="mt-3 flex items-baseline gap-1">
              <span className="text-4xl font-extrabold text-[var(--text)]">
                {billing === 'yearly' ? '$39' : '$4.99'}
              </span>
              <span className="text-sm text-[var(--text-muted)]">
                {billing === 'yearly' ? '/ year ($3.25/mo)' : '/ month'}
              </span>
            </div>
            <p className="mt-3 text-sm text-[var(--text-muted)]">
              Career acceleration tools built on top of your verified DevPath learning record.
            </p>
            <ul className="mt-6 space-y-3 text-sm text-[var(--text)]">
              {[
                'Everything in Free Forever',
                'ATS-Friendly Developer Resume PDF generator (auto-filled from your verified certs)',
                'Verified PRO badge on your account & progress dashboard',
                'Priority access to upcoming AI Code Tutor & Pro capstone labs',
                'Directly supports keeping DevPath free for students',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 space-y-3">
            {isPro ? (
              <a
                href="/progress"
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-2xl bg-[var(--success)] px-5 py-3 text-sm font-bold text-white transition hover:opacity-90"
              >
                <FileText className="h-4 w-4" />
                <span>Open Pro Resume Builder in My Progress</span>
              </a>
            ) : loading ? (
              <div className="inline-flex min-h-12 w-full items-center justify-center rounded-2xl bg-[var(--bg-muted)] px-5 py-3 text-sm font-semibold text-[var(--text-muted)]">
                Loading checkout...
              </div>
            ) : activeUrl ? (
              <>
                <a
                  href={activeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-2xl bg-[var(--accent)] px-5 py-3 text-sm font-bold text-white transition hover:opacity-90"
                >
                  <Zap className="h-4 w-4" />
                  <span>Upgrade to DevPath Pro</span>
                  <ExternalLink className="h-4 w-4" />
                </a>
                {!session && (
                  <p className="text-center text-xs text-[var(--text-muted)]">
                    Tip: <a href="/progress" className="font-semibold text-[var(--accent)] hover:underline">Sign in first</a> or use the same email at checkout so Pro unlocks automatically.
                  </p>
                )}
              </>
            ) : (
              <div className="rounded-2xl border border-dashed border-[var(--border-strong)] bg-[var(--bg-muted)] p-4 text-center">
                <p className="text-sm font-bold text-[var(--text)]">Checkout Launching Soon</p>
                <p className="mt-1 text-xs text-[var(--text-muted)]">
                  Lemon Squeezy checkout is being finalized. Create your free account on{' '}
                  <a href="/progress" className="font-semibold text-[var(--accent)] hover:underline">/progress</a>{' '}
                  now so your progress and certificates are ready.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Trust & FAQ */}
      <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-3">
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-subtle)] p-5">
          <ShieldCheck className="h-5 w-5 text-[var(--accent)]" />
          <h3 className="mt-3 text-sm font-bold text-[var(--text)]">Instant Unlock</h3>
          <p className="mt-1 text-xs leading-relaxed text-[var(--text-muted)]">
            Lemon Squeezy notifies DevPath via signed webhook the moment checkout completes, unlocking Pro on your account automatically.
          </p>
        </div>
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-subtle)] p-5">
          <Award className="h-5 w-5 text-[var(--accent)]" />
          <h3 className="mt-3 text-sm font-bold text-[var(--text)]">Cancel Anytime</h3>
          <p className="mt-1 text-xs leading-relaxed text-[var(--text-muted)]">
            No lock-in. Cancel in one click from your Lemon Squeezy receipt email, and you keep every lesson and certificate you earned.
          </p>
        </div>
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-subtle)] p-5">
          <FileText className="h-5 w-5 text-[var(--accent)]" />
          <h3 className="mt-3 text-sm font-bold text-[var(--text)]">Schools &amp; Teams</h3>
          <p className="mt-1 text-xs leading-relaxed text-[var(--text-muted)]">
            Running a college IT class or bootcamp? Use the Feedback form in the footer to request campus seats and instructor reporting.
          </p>
        </div>
      </div>
    </div>
  );
}
