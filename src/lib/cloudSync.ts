import type { ProgressState } from './progress';

const SESSION_KEY = 'devpath_session_v1';
const LEGACY_SESSION_KEY = 'skillforge_session_v1';
const SESSION_EVENT = 'devpath:session-change';

export interface CloudSession {
  token: string;
  user: {
    email: string;
    name: string;
    plan?: 'free' | 'pro';
    planStatus?: string;
    planRenewsAt?: string;
  };
}

export interface ProCheckoutConfig {
  enabled: boolean;
  certEnabled?: boolean;
  certUrl?: string;
  certPricePhp?: number;
  gcashNumber?: string;
  gcashName?: string;
  gcashQrUrl?: string;
  mayaNumber?: string;
  mayaQrUrl?: string;
  dodoCertEnabled?: boolean;
  dodoCertPriceLabel?: string;
  monthlyUrl: string;
  yearlyUrl: string;
  lifetimeUrl: string;
}

export async function fetchProConfig(): Promise<ProCheckoutConfig> {
  try {
    const res = await fetch(`${getApiBase()}/api/pro/config`);
    if (!res.ok) return { enabled: false, certEnabled: true, certUrl: '', certPricePhp: 49, monthlyUrl: '', yearlyUrl: '', lifetimeUrl: '' };
    return (await res.json()) as ProCheckoutConfig;
  } catch {
    return { enabled: false, certEnabled: true, certUrl: '', certPricePhp: 49, monthlyUrl: '', yearlyUrl: '', lifetimeUrl: '' };
  }
}

export async function createDodoCertificateCheckout(payload: {
  certId: string;
  courseSlug: string;
  learnerName: string;
  email?: string;
  returnUrl?: string;
}): Promise<{ ok: boolean; checkoutUrl?: string; error?: string }> {
  try {
    const res = await fetch(`${getApiBase()}/api/dodo/checkout`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const data = (await res.json()) as { ok?: boolean; checkoutUrl?: string; error?: string };
    if (!res.ok || !data.checkoutUrl) {
      return { ok: false, error: data.error || 'Could not start Dodo Payments checkout.' };
    }
    return { ok: true, checkoutUrl: data.checkoutUrl };
  } catch {
    return { ok: false, error: 'Network error. Please try again.' };
  }
}

export async function submitCertificatePaymentProof(payload: {
  certId: string;
  learnerName: string;
  courseTitle: string;
  email?: string;
  method: 'gcash' | 'maya';
  referenceNo: string;
}): Promise<{ ok: boolean; error?: string }> {
  try {
    const res = await fetch(`${getApiBase()}/api/certificates/payment-proof`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const data = (await res.json()) as { ok?: boolean; error?: string };
    if (!res.ok) return { ok: false, error: data.error || 'Could not submit payment proof.' };
    return { ok: true };
  } catch {
    return { ok: false, error: 'Network error. Please try again.' };
  }
}

export async function fetchCurrentUser(
  token: string
): Promise<CloudSession['user'] | null> {
  try {
    const res = await fetch(`${getApiBase()}/api/progress`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    if (!res.ok) return null;
    const data = (await res.json()) as { user?: CloudSession['user'] };
    return data.user ?? null;
  } catch {
    return null;
  }
}

export interface VerifiedCertificate {
  certId: string;
  learnerName: string;
  courseSlug: string;
  courseTitle: string;
  score: number;
  total: number;
  issuedAt: string;
  isPaid?: boolean;
  paymentStatus?: 'paid' | 'pending' | 'rejected' | 'none';
}

export function getApiBase(): string {
  if (
    typeof window !== 'undefined' &&
    (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')
  ) {
    return 'https://devpath.jpsoriano.dev';
  }
  return '';
}

export function getCloudSession(): CloudSession | null {
  if (typeof window === 'undefined') return null;
  try {
    let raw = window.localStorage.getItem(SESSION_KEY);
    if (!raw) {
      const legacy = window.localStorage.getItem(LEGACY_SESSION_KEY);
      if (legacy) {
        window.localStorage.setItem(SESSION_KEY, legacy);
        window.localStorage.removeItem(LEGACY_SESSION_KEY);
        raw = legacy;
      }
    }
    return raw ? (JSON.parse(raw) as CloudSession) : null;
  } catch {
    return null;
  }
}

export function setCloudSession(session: CloudSession | null): void {
  if (typeof window === 'undefined') return;
  try {
    if (session) {
      window.localStorage.setItem(SESSION_KEY, JSON.stringify(session));
    } else {
      window.localStorage.removeItem(SESSION_KEY);
    }
  } catch {
    // ignore storage errors
  }
  window.dispatchEvent(new CustomEvent(SESSION_EVENT, { detail: session }));
}

export function subscribeCloudSession(callback: (session: CloudSession | null) => void): () => void {
  if (typeof window === 'undefined') return () => {};
  const onCustom = (e: Event) => {
    const custom = e as CustomEvent<CloudSession | null>;
    callback(custom.detail ?? getCloudSession());
  };
  const onStorage = (e: StorageEvent) => {
    if (e.key === SESSION_KEY) callback(getCloudSession());
  };
  window.addEventListener(SESSION_EVENT, onCustom);
  window.addEventListener('storage', onStorage);
  return () => {
    window.removeEventListener(SESSION_EVENT, onCustom);
    window.removeEventListener('storage', onStorage);
  };
}

export async function registerCloudAccount(
  email: string,
  password: string,
  name: string,
  progress: ProgressState
): Promise<{ ok: true; session: CloudSession } | { ok: false; error: string }> {
  try {
    const res = await fetch(`${getApiBase()}/api/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password, name, progress }),
    });
    const data = await res.json();
    if (!res.ok) return { ok: false, error: data.error || 'Could not create account.' };
    const session: CloudSession = { token: data.token, user: data.user };
    setCloudSession(session);
    return { ok: true, session };
  } catch {
    return { ok: false, error: 'Could not reach DevPath Sync API.' };
  }
}

export async function loginCloudAccount(
  email: string,
  password: string
): Promise<{ ok: true; session: CloudSession; progress: ProgressState } | { ok: false; error: string }> {
  try {
    const res = await fetch(`${getApiBase()}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });
    const data = await res.json();
    if (!res.ok) return { ok: false, error: data.error || 'Invalid email or password.' };
    const session: CloudSession = { token: data.token, user: data.user };
    setCloudSession(session);
    return { ok: true, session, progress: data.progress || { completed: {}, exams: {} } };
  } catch {
    return { ok: false, error: 'Could not reach DevPath Sync API.' };
  }
}

export async function pushProgressToCloud(progress: ProgressState): Promise<boolean> {
  const session = getCloudSession();
  if (!session) return false;
  try {
    const res = await fetch(`${getApiBase()}/api/progress`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${session.token}`,
      },
      body: JSON.stringify({ progress }),
    });
    return res.ok;
  } catch {
    return false;
  }
}

export async function registerPublicCertificate(cert: VerifiedCertificate): Promise<boolean> {
  try {
    const res = await fetch(`${getApiBase()}/api/certificates`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(cert),
    });
    return res.ok;
  } catch {
    return false;
  }
}

export async function fetchVerifiedCertificate(
  certId: string
): Promise<VerifiedCertificate | null> {
  try {
    const res = await fetch(`${getApiBase()}/api/certificates/${encodeURIComponent(certId.trim())}`);
    if (!res.ok) return null;
    return (await res.json()) as VerifiedCertificate;
  } catch {
    return null;
  }
}

export interface MyProfileSettings {
  email: string;
  name: string;
  handle: string;
  bio: string;
  isPublic: boolean;
}

export interface PublicProfileData {
  name: string;
  handle: string;
  bio: string;
  updatedAt: number;
  stats: {
    completedLessons: number;
    solvedChallenges: number;
    activeDays: number;
    totalCertificates: number;
  };
  coursesProgress: Record<string, number>;
  certificates: Array<{
    certId: string;
    courseSlug: string;
    courseTitle: string;
    score: number;
    issuedAt: string;
  }>;
}

export async function fetchMyProfile(): Promise<MyProfileSettings | null> {
  const session = getCloudSession();
  if (!session) return null;
  try {
    const res = await fetch(`${getApiBase()}/api/profile/me`, {
      headers: { Authorization: `Bearer ${session.token}` },
    });
    if (!res.ok) return null;
    return (await res.json()) as MyProfileSettings;
  } catch {
    return null;
  }
}

export async function updateMyProfile(payload: {
  handle: string;
  bio: string;
  isPublic: boolean;
  name?: string;
}): Promise<{ ok: true } | { ok: false; error: string }> {
  const session = getCloudSession();
  if (!session) return { ok: false, error: 'Sign in first.' };
  try {
    const res = await fetch(`${getApiBase()}/api/profile/me`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${session.token}`,
      },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    if (!res.ok) return { ok: false, error: data.error || 'Could not update profile.' };
    if (payload.name && payload.name.trim()) {
      setCloudSession({
        ...session,
        user: { ...session.user, name: payload.name.trim() },
      });
    }
    return { ok: true };
  } catch {
    return { ok: false, error: 'Could not reach DevPath API.' };
  }
}

export async function changeAccountPassword(
  currentPassword: string,
  newPassword: string
): Promise<{ ok: true } | { ok: false; error: string }> {
  const session = getCloudSession();
  if (!session) return { ok: false, error: 'Sign in first.' };
  try {
    const res = await fetch(`${getApiBase()}/api/auth/password`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${session.token}`,
      },
      body: JSON.stringify({ currentPassword, newPassword }),
    });
    const data = await res.json();
    if (!res.ok) return { ok: false, error: data.error || 'Could not update password.' };
    return { ok: true };
  } catch {
    return { ok: false, error: 'Could not reach DevPath API.' };
  }
}

export async function fetchPublicProfile(handle: string): Promise<PublicProfileData | null> {
  try {
    const res = await fetch(`${getApiBase()}/api/profiles/${encodeURIComponent(handle.trim().toLowerCase())}`);
    if (!res.ok) return null;
    return (await res.json()) as PublicProfileData;
  } catch {
    return null;
  }
}

export interface LeaderboardEntry {
  name: string;
  handle: string;
  bio: string;
  points: number;
  completedLessons: number;
  solvedChallenges: number;
  totalCertificates: number;
  activeDays: number;
}

export async function fetchLeaderboard(): Promise<LeaderboardEntry[]> {
  try {
    const res = await fetch(`${getApiBase()}/api/leaderboard`);
    if (!res.ok) return [];
    const data = await res.json();
    return Array.isArray(data.leaders) ? (data.leaders as LeaderboardEntry[]) : [];
  } catch {
    return [];
  }
}
