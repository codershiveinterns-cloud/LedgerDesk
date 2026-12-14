import { useState } from 'react';
import { Copy, Download, Mail, Send } from 'lucide-react';
import { SITE_INFO } from '../config/release';

interface ContactPageProps {
  onNotify: (msg: string, tone?: 'success' | 'info') => void;
  onOpenDownloadModal: () => void;
}

export function ContactPage({ onNotify, onOpenDownloadModal }: ContactPageProps) {
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactMsg, setContactMsg] = useState('');

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const subject = encodeURIComponent(
      `LedgerDesk Inquiry from ${contactName || 'Visitor'}`
    );
    const body = encodeURIComponent(
      `Name: ${contactName}\nReply Email: ${contactEmail}\n\n${contactMsg}`
    );
    window.location.href = `mailto:${SITE_INFO.contactEmail}?subject=${subject}&body=${body}`;
    onNotify(`Opening email client to ${SITE_INFO.contactEmail}`, 'info');
  }

  return (
    <div className="w-full space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">Contact &amp; Software Support</h1>
        <p className="text-xs sm:text-sm mt-1" style={{ color: 'var(--text-secondary)' }}>
          Reach out for Windows `.exe` installation help, 7-day free trial assistance, or USD package licensing.
        </p>
      </div>

      <div
        className="card-surface rounded-2xl border p-6 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-8 items-start"
        style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-default)' }}
      >
        <div className="md:col-span-5 space-y-4">
          <h2 className="text-base font-bold">Direct Email</h2>
          <div
            className="rounded-xl border p-3.5 flex items-center justify-between gap-2 text-xs"
            style={{ backgroundColor: 'var(--bg-subtle)', borderColor: 'var(--border-default)' }}
          >
            <a
              href={`mailto:${SITE_INFO.contactEmail}`}
              className="inline-flex items-center gap-2 font-semibold text-blue-600 dark:text-blue-400 hover:underline truncate"
            >
              <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span className="truncate">{SITE_INFO.contactEmail}</span>
            </a>
            <button
              type="button"
              onClick={() => {
                navigator.clipboard?.writeText(SITE_INFO.contactEmail);
                onNotify('Email copied to clipboard', 'success');
              }}
              aria-label="Copy email address"
              className="p-1.5 rounded hover:bg-slate-500/10 cursor-pointer shrink-0"
            >
              <Copy className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>

          <div
            className="rounded-xl border p-4 space-y-2.5 text-xs"
            style={{ backgroundColor: 'var(--bg-subtle)', borderColor: 'var(--border-default)' }}
          >
            <div className="font-semibold">Need the desktop installer?</div>
            <p style={{ color: 'var(--text-secondary)' }}>
              Download {SITE_INFO.softwareName} for Windows and activate your 7-day trial directly inside the app.
            </p>
            <button
              type="button"
              onClick={onOpenDownloadModal}
              className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white px-3.5 py-2 font-semibold cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Download Now (.exe)</span>
            </button>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="md:col-span-7 space-y-3.5 text-xs sm:text-sm">
          <div>
            <label htmlFor="c-name" className="block text-xs font-medium mb-1">Your Name *</label>
            <input
              id="c-name"
              required
              value={contactName}
              onChange={(e) => setContactName(e.target.value)}
              placeholder="Enter your name"
              className="w-full rounded-lg border px-3 py-2 bg-transparent"
              style={{ borderColor: 'var(--border-strong)' }}
            />
          </div>
          <div>
            <label htmlFor="c-email" className="block text-xs font-medium mb-1">Your Email *</label>
            <input
              id="c-email"
              type="email"
              required
              value={contactEmail}
              onChange={(e) => setContactEmail(e.target.value)}
              placeholder="you@company.com"
              className="w-full rounded-lg border px-3 py-2 bg-transparent"
              style={{ borderColor: 'var(--border-strong)' }}
            />
          </div>
          <div>
            <label htmlFor="c-msg" className="block text-xs font-medium mb-1">Message *</label>
            <textarea
              id="c-msg"
              required
              rows={4}
              value={contactMsg}
              onChange={(e) => setContactMsg(e.target.value)}
              placeholder="Ask about Windows .exe installation, 7-day free trial, or Starter/Professional/Enterprise plans..."
              className="w-full rounded-lg border px-3 py-2 bg-transparent"
              style={{ borderColor: 'var(--border-strong)' }}
            />
          </div>
          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold px-4 py-2.5 cursor-pointer"
          >
            <Send className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Send Message</span>
          </button>
        </form>
      </div>
    </div>
  );
}
