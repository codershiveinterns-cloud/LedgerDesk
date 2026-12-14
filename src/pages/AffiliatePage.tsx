import { useState } from 'react';
import {
  CheckCircle2,
  DollarSign,
  Download,
  Megaphone,
  Send,
  Share2,
  ShieldCheck,
  TrendingUp,
} from 'lucide-react';
import { SITE_INFO } from '../config/release';

interface AffiliatePageProps {
  onNotify: (msg: string, tone?: 'success' | 'info') => void;
  onOpenDownloadModal: () => void;
}

const STATS = [
  { value: '30% Commission', label: 'On every Starter, Pro & Enterprise referral' },
  { value: '90-Day Window', label: 'Long attribution tracking per referred user' },
  { value: '$9.99 – $399.99', label: 'USD Monthly & Yearly plans with 7-day trial' },
];

const STEPS = [
  {
    step: '01',
    title: 'Join Affiliate Program',
    desc: 'Submit your affiliate details below or email sushilcodershive@gmail.com to get approved.',
  },
  {
    step: '02',
    title: 'Receive Links & Assets',
    desc: 'Get your referral tracking link along with screenshots, banners & feature summaries.',
  },
  {
    step: '03',
    title: 'Promote LedgerDesk',
    desc: 'Share on your blog, YouTube channel, newsletter, or business software directory.',
  },
  {
    step: '04',
    title: 'Earn Commissions',
    desc: 'Earn recurring USD commissions whenever referred users upgrade after their 7-day trial.',
  },
];

const BENEFITS = [
  {
    icon: TrendingUp,
    title: 'High-Converting 7-Day Free Trial',
    desc: 'Visitors can install LedgerDesk (.exe) and test everything for 7 days with no card required.',
  },
  {
    icon: Megaphone,
    title: 'Ready-to-Use Promo Materials',
    desc: 'Use official product screenshots, feature breakdowns, and USD pricing guides right away.',
  },
  {
    icon: DollarSign,
    title: 'Transparent USD Payouts',
    desc: 'Clear commission tracking on Starter, Professional, and Enterprise Monthly & Yearly plans.',
  },
  {
    icon: ShieldCheck,
    title: 'Dedicated Partner Support',
    desc: 'Direct email assistance for affiliates and content creators at sushilcodershive@gmail.com.',
  },
];

export function AffiliatePage({ onNotify, onOpenDownloadModal }: AffiliatePageProps) {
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
      {/* Hero */}
      <section
        className="card-surface rounded-2xl border p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
        style={{ background: 'var(--hero-bg)', borderColor: 'var(--border-default)' }}
      >
        <div className="lg:col-span-7 space-y-4">
          <span className="inline-flex items-center gap-2 rounded-full bg-blue-600/10 border border-blue-600/30 px-3 py-1 text-xs font-semibold text-blue-700 dark:text-blue-300">
            <Share2 className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{SITE_INFO.softwareName} Affiliate Program</span>
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Promote {SITE_INFO.softwareName} &amp; Earn{' '}
            <span className="text-blue-600 dark:text-blue-400">30% Commission</span> on Every License
          </h1>
          <p className="text-sm sm:text-base max-w-2xl leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            Recommend reliable offline GST invoicing and double-entry accounting software to businesses, bloggers, and accountants—and earn USD commissions on every subscription.
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href="#affiliate-apply"
              className="inline-flex items-center gap-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-5 py-3 shadow-xs transition-colors"
            >
              <span>Become an Affiliate</span>
            </a>
            <button
              type="button"
              onClick={onOpenDownloadModal}
              className="inline-flex items-center gap-2 rounded-xl border text-sm font-semibold px-4 py-3 hover:bg-slate-500/10 cursor-pointer"
              style={{ borderColor: 'var(--border-strong)' }}
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              <span>Download Software (.exe)</span>
            </button>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="rounded-xl border bg-white p-3 shadow-sm" style={{ borderColor: 'var(--border-default)' }}>
            <img
              src="/images/image%20copy%206.png"
              alt="LedgerDesk Affiliate program centralized benefits"
              className="w-full h-56 object-contain rounded"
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
          <h2 className="text-xl font-bold">Apply as an Affiliate</h2>
          <p className="text-xs sm:text-sm" style={{ color: 'var(--text-secondary)' }}>
            Send your channel or website details to join the {SITE_INFO.softwareName} affiliate program.
          </p>
          <ul className="space-y-2 text-xs" style={{ color: 'var(--text-secondary)' }}>
            {[
              'No joining fee or minimum audience threshold',
              'Promotional screenshots & copy included',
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
            <span>Submit Affiliate Application</span>
          </button>
        </form>
      </section>
    </div>
  );
}
