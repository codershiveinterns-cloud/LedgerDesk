import { useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  Megaphone,
  Send,
  Share2,
  ShieldCheck,
} from 'lucide-react';
import { CLICKBANK_CONFIG } from '../config/clickbank';
import { SITE_INFO } from '../config/release';

interface AffiliatePageProps {
  onNotify: (msg: string, tone?: 'success' | 'info') => void;
}

const STATS = [
  { value: 'Paused', label: 'Internal 30% / 90-day tracking paused to avoid conflicts' },
  { value: 'ClickBank', label: 'All affiliate tracking handled via ClickBank HopLinks' },
  { value: '$9.99 – $399.99', label: 'USD Monthly & Yearly plans with 7-day offline trial' },
];

const STEPS = [
  {
    step: '01',
    title: 'Join ClickBank Marketplace',
    desc: 'Create or sign in to your free ClickBank Affiliate account to generate HopLinks.',
  },
  {
    step: '02',
    title: 'Use Official HopLinks',
    desc: 'Promote LedgerDesk exclusively through ClickBank tracking links so commissions credit accurately.',
  },
  {
    step: '03',
    title: 'Request Promo Assets',
    desc: 'Use the optional form below or email support@ultraledgerdesk.com for Windows desktop screenshots.',
  },
  {
    step: '04',
    title: 'ClickBank Payouts & Reporting',
    desc: 'All attribution, sales tracking, and affiliate payouts are managed directly by ClickBank.',
  },
];

const BENEFITS = [
  {
    icon: ShieldCheck,
    title: 'Single Source of Tracking Truth',
    desc: 'Pausing our standalone 30% / 90-day program ensures zero conflict with ClickBank HopLink attribution.',
  },
  {
    icon: Megaphone,
    title: 'Official Windows Promo Assets',
    desc: 'Request clean offline LedgerDesk Windows screenshots and product summaries via support@ultraledgerdesk.com.',
  },
];

export function AffiliatePage({ onNotify }: AffiliatePageProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [channel, setChannel] = useState('');
  const [notes, setNotes] = useState('');

  function handleApply(e: React.FormEvent) {
    e.preventDefault();
    const subject = encodeURIComponent(`LedgerDesk Affiliate Application — ${name || 'Applicant'}`);
    const body = encodeURIComponent(
      `Affiliate Name: ${name}\nEmail: ${email}\nWebsite / Channel: ${channel}\nPromotion Details: ${notes}`
    );
    window.location.href = `mailto:${SITE_INFO.contactEmail}?subject=${subject}&body=${body}`;
    onNotify(`Opening email client to submit affiliate application to ${SITE_INFO.contactEmail}`, 'info');
  }

  return (
    <div className="w-full space-y-10">
      {/* Program Status Notice */}
      <section
        className="rounded-xl border p-4 sm:p-5 flex items-start gap-3.5 text-xs sm:text-sm"
        style={{
          backgroundColor: 'var(--bg-band-blue)',
          borderColor: 'var(--border-default)',
        }}
      >
        <AlertCircle className="w-5 h-5 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" aria-hidden="true" />
        <div className="space-y-1">
          <div className="font-bold">Important Notice: Internal Affiliate Program Paused</div>
          <p style={{ color: 'var(--text-secondary)' }}>
            Our previous standalone 30% commission / 90-day tracking program is currently paused and kept separate from ClickBank to prevent any tracking or attribution conflicts. Affiliates should promote <strong>{SITE_INFO.softwareName}</strong> exclusively through the{' '}
            <a
              href="https://www.clickbank.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 dark:text-blue-400 font-semibold hover:underline"
            >
              ClickBank Affiliate Program
            </a>{' '}
            using official HopLinks. For order support visit{' '}
            <a
              href={CLICKBANK_CONFIG.orderSupportUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 dark:text-blue-400 font-semibold hover:underline"
            >
              clkbank.com
            </a>
            .
          </p>
        </div>
      </section>

      {/* Hero */}
      <section
        className="card-surface rounded-2xl border p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
        style={{ background: 'var(--hero-bg)', borderColor: 'var(--border-default)' }}
      >
        <div className="lg:col-span-7 space-y-4">
          <span className="inline-flex items-center gap-2 rounded-full bg-blue-600/10 border border-blue-600/30 px-3 py-1 text-xs font-semibold text-blue-700 dark:text-blue-300">
            <Share2 className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{SITE_INFO.softwareName} via ClickBank Affiliate Program</span>
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Promote {SITE_INFO.softwareName} Through{' '}
            <span className="text-blue-600 dark:text-blue-400">ClickBank</span>
          </h1>
          <p className="text-sm sm:text-base max-w-2xl leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            Recommend reliable offline Windows GST invoicing and double-entry accounting software to businesses, bloggers, and accountants using official ClickBank HopLinks—completely unified with ClickBank tracking and payouts.
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href="https://www.clickbank.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-5 py-3 shadow-xs transition-colors"
            >
              <span>Go to ClickBank Affiliate Portal</span>
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href="#affiliate-apply"
              className="inline-flex items-center gap-2 rounded-xl border text-sm font-semibold px-5 py-3 hover:bg-slate-500/10 transition-colors"
              style={{ borderColor: 'var(--border-strong)' }}
            >
              <span>Request Promo Assets</span>
            </a>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div
            className="rounded-xl border bg-white p-3 shadow-sm overflow-hidden"
            style={{ borderColor: 'var(--border-default)' }}
          >
            <img
              src="/images/ledgerdesk-offline-architecture.jpg"
              alt="LedgerDesk offline Windows desktop multi-company accounting architecture illustration"
              className="w-full h-56 sm:h-64 object-contain rounded block"
            />
          </div>
        </div>
      </section>

      {/* Commission Stats Bar */}
      <section className="rounded-2xl bg-slate-900 text-white px-6 py-8 grid grid-cols-1 md:grid-cols-3 gap-6">
        {STATS.map((s) => (
          <div key={s.value} className="text-center space-y-1">
            <div className="text-xl sm:text-2xl font-extrabold text-blue-400">{s.value}</div>
            <div className="text-xs sm:text-sm text-slate-300">{s.label}</div>
          </div>
        ))}
      </section>

      {/* How It Works */}
      <section className="space-y-5">
        <div>
          <h2 className="text-2xl font-bold">How the Affiliate Program Works</h2>
          <p className="text-xs sm:text-sm mt-1" style={{ color: 'var(--text-secondary)' }}>
            Four straightforward steps to start earning with {SITE_INFO.softwareName}.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {STEPS.map((st) => (
            <div
              key={st.step}
              className="card-surface rounded-xl border p-5 space-y-2.5"
              style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-default)' }}
            >
              <span className="inline-block text-xs font-bold px-2.5 py-1 rounded-md bg-blue-600 text-white tabular-nums">
                Step {st.step}
              </span>
              <h3 className="text-sm font-bold">{st.title}</h3>
              <p className="text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                {st.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Key Benefits */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {BENEFITS.map((b) => {
          const Icon = b.icon;
          return (
            <div
              key={b.title}
              className="card-surface rounded-xl border p-5 flex items-start gap-3.5"
              style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-default)' }}
            >
              <div className="p-2.5 rounded-lg bg-blue-600/10 text-blue-600 dark:text-blue-400 shrink-0">
                <Icon className="w-5 h-5" aria-hidden="true" />
              </div>
              <div className="space-y-1">
                <h3 className="text-sm font-bold">{b.title}</h3>
                <p className="text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  {b.desc}
                </p>
              </div>
            </div>
          );
        })}
      </section>

      {/* Application Form */}
      <section
        id="affiliate-apply"
        className="card-surface rounded-2xl border p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
        style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-default)' }}
      >
        <div className="lg:col-span-5 space-y-3">
          <h2 className="text-xl font-bold">Affiliate Inquiry / Promo Assets</h2>
          <p className="text-xs sm:text-sm" style={{ color: 'var(--text-secondary)' }}>
            Need clean screenshots or product details for your ClickBank promotions? Submit this form to contact our team directly. (Submitting this form is separate from ClickBank account signup &amp; HopLink tracking.)
          </p>
          <ul className="space-y-2 text-xs" style={{ color: 'var(--text-secondary)' }}>
            {[
              'Official Windows desktop screenshots & copy',
              'Separate from ClickBank HopLink tracking',
              `Direct contact: ${SITE_INFO.contactEmail}`,
            ].map((item) => (
              <li key={item} className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <form onSubmit={handleApply} className="lg:col-span-7 space-y-3.5 text-xs sm:text-sm">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label htmlFor="aff-name" className="block text-xs font-medium mb-1">Full Name *</label>
              <input
                id="aff-name"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className="w-full rounded-lg border px-3 py-2 bg-transparent"
                style={{ borderColor: 'var(--border-strong)' }}
              />
            </div>
            <div>
              <label htmlFor="aff-email" className="block text-xs font-medium mb-1">Email Address *</label>
              <input
                id="aff-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@domain.com"
                className="w-full rounded-lg border px-3 py-2 bg-transparent"
                style={{ borderColor: 'var(--border-strong)' }}
              />
            </div>
          </div>
          <div>
            <label htmlFor="aff-channel" className="block text-xs font-medium mb-1">Website / YouTube / Social Profile *</label>
            <input
              id="aff-channel"
              required
              value={channel}
              onChange={(e) => setChannel(e.target.value)}
              placeholder="https://yourblog.com or channel link"
              className="w-full rounded-lg border px-3 py-2 bg-transparent"
              style={{ borderColor: 'var(--border-strong)' }}
            />
          </div>
          <div>
            <label htmlFor="aff-notes" className="block text-xs font-medium mb-1">How will you promote LedgerDesk?</label>
            <textarea
              id="aff-notes"
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Software reviews, accounting tutorials, business newsletters..."
              className="w-full rounded-lg border px-3 py-2 bg-transparent"
              style={{ borderColor: 'var(--border-strong)' }}
            />
          </div>
          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold px-5 py-2.5 cursor-pointer"
          >
            <Send className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Send Affiliate Inquiry</span>
          </button>
        </form>
      </section>
    </div>
  );
}
