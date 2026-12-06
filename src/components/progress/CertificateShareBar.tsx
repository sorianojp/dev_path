import { useEffect, useState } from 'react';
import { Award, Check, Link2, Share2 } from 'lucide-react';

interface CertificateShareBarProps {
  certId: string;
  courseTitle: string;
  learnerName?: string;
  issuedAt?: string;
  showLabel?: boolean;
}

export default function CertificateShareBar({
  certId,
  courseTitle,
  learnerName,
  issuedAt,
  showLabel = true,
}: CertificateShareBarProps) {
  const [copied, setCopied] = useState(false);
  const [canNativeShare, setCanNativeShare] = useState(false);

  useEffect(() => {
    setCanNativeShare(typeof navigator !== 'undefined' && typeof navigator.share === 'function');
  }, []);

  const verifyUrl = `https://devpath.jpsoriano.dev/verify?id=${encodeURIComponent(certId)}`;
  const shareText = learnerName
    ? `I just earned my verified ${courseTitle} Certificate on DevPath! Verify it here:`
    : `Check out this verified ${courseTitle} Certificate from DevPath:`;

  const issueYear = (issuedAt || new Date().toISOString()).slice(0, 4);
  const issueMonth = parseInt((issuedAt || new Date().toISOString()).slice(5, 7), 10) || 1;

  const linkedInCertUrl = `https://www.linkedin.com/profile/add?startTask=CERTIFICATION_NAME&name=${encodeURIComponent(
    `${courseTitle} Certificate`
  )}&organizationName=DevPath&issueYear=${issueYear}&issueMonth=${issueMonth}&certUrl=${encodeURIComponent(
    verifyUrl
  )}&certId=${encodeURIComponent(certId)}`;

  const fbUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(verifyUrl)}&quote=${encodeURIComponent(shareText)}`;
  const linkedInPostUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(verifyUrl)}`;
  const xUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(verifyUrl)}&hashtags=DevPath,LearnToCode`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(verifyUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      const input = document.createElement('input');
      input.value = verifyUrl;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleNativeShare = async () => {
    if (!canNativeShare) return;
    try {
      await navigator.share({
        title: `${courseTitle} Certificate | DevPath`,
        text: shareText,
        url: verifyUrl,
      });
    } catch {
      // User cancelled share sheet
    }
  };

  const iconBtnClass =
    'inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--text-muted)] transition hover:border-[var(--border-strong)] hover:bg-[var(--bg-muted)] hover:text-[var(--text)]';

  return (
    <div className="flex flex-wrap items-center justify-between gap-2">
      <a
        href={linkedInCertUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-3 text-xs font-semibold text-[var(--text)] transition hover:border-[#0a66c2]/50 hover:text-[#0a66c2] dark:hover:text-sky-400"
        aria-label="Add certificate to LinkedIn profile"
      >
        <Award className="h-3.5 w-3.5 text-[#0a66c2] dark:text-sky-400" />
        <span>Add to LinkedIn</span>
      </a>

      <div className="flex items-center gap-1.5">
        {showLabel && (
          <span className="mr-1 hidden font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--text-subtle)] sm:inline">
            Share
          </span>
        )}

        <a
          href={fbUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={iconBtnClass}
          title="Share on Facebook"
          aria-label="Share certificate on Facebook"
        >
          <svg className="h-3.5 w-3.5 fill-[#1877f2]" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5.02 3.66 9.18 8.44 9.94v-7.03H7.9v-2.91h2.54V9.84c0-2.52 1.49-3.91 3.78-3.91 1.09 0 2.24.2 2.24.2v2.47h-1.26c-1.24 0-1.63.78-1.63 1.57v1.89h2.77l-.44 2.91h-2.33V22c4.78-.76 8.43-4.92 8.43-9.94Z" />
          </svg>
        </a>

        <a
          href={linkedInPostUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={iconBtnClass}
          title="Post on LinkedIn"
          aria-label="Share certificate post on LinkedIn"
        >
          <svg className="h-3.5 w-3.5 fill-[#0a66c2]" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
          </svg>
        </a>

        <a
          href={xUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={iconBtnClass}
          title="Share on X"
          aria-label="Share certificate on X"
        >
          <svg className="h-3.5 w-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
          </svg>
        </a>

        <button
          type="button"
          onClick={handleCopy}
          className={iconBtnClass}
          title={copied ? 'Copied!' : 'Copy verify link'}
          aria-label="Copy certificate verification link"
        >
          {copied ? (
            <Check className="h-3.5 w-3.5 text-emerald-500" />
          ) : (
            <Link2 className="h-3.5 w-3.5" />
          )}
        </button>

        {canNativeShare && (
          <button
            type="button"
            onClick={handleNativeShare}
            className={iconBtnClass}
            title="More share options"
            aria-label="Share certificate via device share menu"
          >
            <Share2 className="h-3.5 w-3.5" />
          </button>
        )}
      </div>
    </div>
  );
}
