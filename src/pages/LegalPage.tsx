import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import type { LegalDoc } from '../data/softwareContent';
import type { AppRoute } from '../types/routes';

interface LegalPageProps {
  doc: LegalDoc;
  onNavigate: (route: AppRoute) => void;
}

function renderRichText(text: string) {
  const pattern = /(https?:\/\/[^\s,);]+|[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})/g;
  const parts = text.split(pattern);

  return parts.map((part, idx) => {
    if (/^https?:\/\//.test(part)) {
      const cleanUrl = part.replace(/\.+$/, '');
      const trailing = part.slice(cleanUrl.length);
      return (
        <span key={idx}>
          <a
            href={cleanUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 dark:text-blue-400 font-semibold hover:underline break-all"
          >
            {cleanUrl}
          </a>
          {trailing}
        </span>
      );
    }
    if (/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(part)) {
      return (
        <a
          key={idx}
          href={`mailto:${part}`}
          className="text-blue-600 dark:text-blue-400 font-semibold hover:underline"
        >
          {part}
        </a>
      );
    }
    return <span key={idx}>{part}</span>;
  });
}

export function LegalPage({ doc, onNavigate }: LegalPageProps) {
  return (
    <div className="w-full space-y-6">
      <button
        type="button"
        onClick={() => onNavigate('/')}
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline cursor-pointer"
      >
        <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
        <span>Back to Home</span>
      </button>

      <article
        className="card-surface rounded-2xl border p-6 sm:p-8 space-y-5"
        style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-default)' }}
      >
        <div className="border-b pb-4" style={{ borderColor: 'var(--border-default)' }}>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">{doc.title}</h1>
          <p className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>
            Last updated: {doc.updated}
          </p>
        </div>

        <ul className="space-y-3.5 text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          {doc.points.map((pt) => (
            <li key={pt} className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0 mt-1" aria-hidden="true" />
              <span>{renderRichText(pt)}</span>
            </li>
          ))}
        </ul>
      </article>
    </div>
  );
}
