import { useState } from 'react';
import {
  Award,
  Briefcase,
  Building2,
  Check,
  Crown,
  Download,
  Handshake,
  Send,
  ShieldCheck,
} from 'lucide-react';
import { SITE_INFO } from '../config/release';

interface PartnerPageProps {
  onNotify: (msg: string, tone?: 'success' | 'info') => void;
  onOpenDownloadModal: () => void;
}

const PARTNER_TIERS = [
  {
    id: 'referral',
    name: 'Referral Partner',
    audience: 'Freelancers, Tax Consultants & Business Advisors',
    desc: 'Introduce businesses needing offline GST billing & accounting with zero technical maintenance.',
    margin: 'Up to 20% Referral Margin',
    features: [
      'Low-risk lead sharing model',
      '7-day free trial demos for every client',
      'Zero software development or hosting overhead',
      'Direct onboarding support from LedgerDesk team',
    ],
    recommended: false,
    cta: 'Apply as Referral Partner',
  },
  {
    id: 'gold',
    name: 'Gold Partner',
    audience: 'Accounting Firms, CA Practices & IT Resellers',
    desc: 'Scale recurring revenue by deploying isolated LedgerDesk workspaces across multiple client businesses.',
    margin: 'Up to 30% Margin + Lifetime Renewals',
    features: [
      'Multi-company Super Admin licensing support',
      'Lifetime renewal margin on active client accounts',
      'Starter, Professional & Enterprise USD plans',
      'Priority technical & installation support',
    ],
    recommended: true,
    cta: 'Become Gold Partner',
  },
  {
    id: 'exclusive',
    name: 'Exclusive Partner',
    audience: 'Regional Distributors & Enterprise Consultants',
    desc: 'Own regional or vertical distribution with dedicated partner enablement and custom module rollouts.',
    margin: 'Highest Partner Margin + Volume Bonuses',
    features: [
      'Everything in Gold Partner tier',
      'Regional / vertical market focus',
      'Centralized license expiry & module management',
      'Direct coordination via sushilcodershive@gmail.com',
    ],
    recommended: false,
    cta: 'Become Exclusive Partner',
  },
];

const PARTNER_BENEFITS = [
  {
    icon: Building2,
    title: 'Multi-Company Super Admin Control',
    desc: 'Create client company accounts, set activation/expiry dates, toggle modules, and preserve data on renewal.',
  },
  {
    icon: Award,
    title: 'Lifetime Renewal Margins',
    desc: 'Build predictable recurring USD revenue as your client base renews Starter, Professional, or Enterprise licenses.',
  },
  {
    icon: Briefcase,
    title: 'Zero Operational Complexity',
    desc: 'Deliver an offline Windows (.exe) SQLite + Prisma accounting suite without managing cloud servers.',
  },
  {
    icon: ShieldCheck,
    title: 'Dedicated Partner Assistance',
    desc: 'Direct guidance for demos, installations, and backup workflows at sushilcodershive@gmail.com.',
  },
];

export function PartnerPage({ onNotify, onOpenDownloadModal }: PartnerPageProps) {
  const [firmName, setFirmName] = useState('');
  const [email, setEmail] = useState('');
  const [region, setRegion] = useState('');
  const [selectedTier, setSelectedTier] = useState('Gold Partner');

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const subject = encodeURIComponent(
      `LedgerDesk Partner Inquiry (${selectedTier}) — ${firmName || 'Applicant'}`
    );
    const body = encodeURIComponent(
      `Partner Tier: ${selectedTier}\nName / Firm: ${firmName}\nEmail: ${email}\nCity / Region: ${region}`
    );
    window.location.href = `mailto:${SITE_INFO.contactEmail}?subject=${subject}&body=${body}`;
    onNotify(`Opening email client for ${selectedTier} application`, 'info');
  }

  return (
    <div className="w-full space-y-10">
      {/* Hero */}
      <section
        className="card-surface rounded-2xl border p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
        style={{ background: 'var(--hero-bg)', borderColor: 'var(--border-default)' }}
      >
        <div className="lg:col-span-7 space-y-4">
          <span className="inline-flex items-center gap-2 rounded-full bg-emerald-600/12 border border-emerald-600/35 px-3 py-1 text-xs font-semibold text-emerald-800 dark:text-emerald-300">
            <Handshake className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{SITE_INFO.softwareName} Partner Ecosystem</span>
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Grow Your Business as a{' '}
            <span className="text-blue-600 dark:text-blue-400">{SITE_INFO.softwareName} Partner</span>
          </h1>
          <p className="text-sm sm:text-base max-w-2xl leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            Partner with us to deliver offline GST invoicing, double-entry accounting, and Super Admin-managed desktop workspaces to MSMEs and enterprises—with attractive margins and lifetime renewal rewards.
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href="#partner-apply"
              className="inline-flex items-center gap-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-5 py-3 shadow-xs transition-colors"
            >
              <span>Apply to Become a Partner</span>
            </a>
            <button
              type="button"
              onClick={onOpenDownloadModal}
              className="inline-flex items-center gap-2 rounded-xl border text-sm font-semibold px-4 py-3 hover:bg-slate-500/10 cursor-pointer"
              style={{ borderColor: 'var(--border-strong)' }}
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              <span>Download Demo (.exe)</span>
            </button>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="rounded-xl border bg-white p-3 shadow-sm" style={{ borderColor: 'var(--border-default)' }}>
            <img
              src="/images/image%20copy%207.png"
              alt="LedgerDesk Partner desktop accounting suite"
              className="w-full h-56 object-contain rounded"
            />
          </div>
        </div>
      </section>

      {/* Partner Program Tiers */}
      <section className="space-y-5">
        <div className="text-center max-w-2xl mx-auto space-y-1.5">
          <h2 className="text-2xl font-bold">Partner Program Tiers</h2>
          <p className="text-xs sm:text-sm" style={{ color: 'var(--text-secondary)' }}>
            Choose the partnership model that matches your advisory, reseller, or distribution business.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-2 items-stretch">
          {PARTNER_TIERS.map((tier) => (
            <div
              key={tier.id}
              className={`relative card-surface rounded-2xl border p-6 flex flex-col justify-between gap-5 ${
                tier.recommended ? 'ring-1 ring-blue-600/30 shadow-md' : ''
              }`}
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: tier.recommended ? 'var(--brand-primary)' : 'var(--border-default)',
              }}
            >
              {tier.recommended && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 inline-flex items-center gap-1.5 rounded-full bg-blue-600 text-white px-3.5 py-1 text-xs font-semibold shadow-sm whitespace-nowrap">
                  <Crown className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Most Popular</span>
                </div>
              )}

              <div className="space-y-3">
                <div>
                  <h3 className="text-lg font-bold">{tier.name}</h3>
                  <div className="text-xs font-semibold text-blue-600 dark:text-blue-400 mt-0.5">
                    {tier.audience}
                  </div>
                </div>
                <div className="inline-block rounded-lg bg-emerald-500/12 border border-emerald-500/30 px-2.5 py-1 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                  {tier.margin}
                </div>
                <p className="text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  {tier.desc}
                </p>
                <ul className="space-y-2 text-xs pt-1">
                  {tier.features.map((f) => (
                    <li key={f} className="flex items-start gap-2">
                      <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href="#partner-apply"
                onClick={() => setSelectedTier(tier.name)}
                className={`w-full text-center rounded-lg text-xs font-semibold px-4 py-2.5 transition-colors ${
                  tier.recommended
                    ? 'bg-blue-600 hover:bg-blue-700 text-white'
                    : 'border hover:bg-slate-500/10'
                }`}
                style={!tier.recommended ? { borderColor: 'var(--border-strong)' } : undefined}
              >
                {tier.cta}
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* Key Partner Benefits */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {PARTNER_BENEFITS.map((b) => {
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

      {/* Partner Registration Form */}
      <section
        id="partner-apply"
        className="card-surface rounded-2xl border p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
        style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-default)' }}
      >
        <div className="lg:col-span-5 space-y-2.5">
          <h2 className="text-xl font-bold">Partner Application Form</h2>
          <p className="text-xs sm:text-sm" style={{ color: 'var(--text-secondary)' }}>
            Tell us about your practice or distribution network. Inquiries go directly to{' '}
            <a
              href={`mailto:${SITE_INFO.contactEmail}`}
              className="font-semibold text-blue-600 dark:text-blue-400 hover:underline"
            >
              {SITE_INFO.contactEmail}
            </a>.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="lg:col-span-7 space-y-3.5 text-xs sm:text-sm">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label htmlFor="p-firm" className="block text-xs font-medium mb-1">Your Name / Firm Name *</label>
              <input
                id="p-firm"
                required
                value={firmName}
                onChange={(e) => setFirmName(e.target.value)}
                placeholder="Company or Firm name"
                className="w-full rounded-lg border px-3 py-2 bg-transparent"
                style={{ borderColor: 'var(--border-strong)' }}
              />
            </div>
            <div>
              <label htmlFor="p-email" className="block text-xs font-medium mb-1">Business Email *</label>
              <input
                id="p-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="partner@firm.com"
                className="w-full rounded-lg border px-3 py-2 bg-transparent"
                style={{ borderColor: 'var(--border-strong)' }}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label htmlFor="p-tier" className="block text-xs font-medium mb-1">Preferred Partner Tier</label>
              <select
                id="p-tier"
                value={selectedTier}
                onChange={(e) => setSelectedTier(e.target.value)}
                className="w-full rounded-lg border px-3 py-2 bg-transparent"
                style={{ borderColor: 'var(--border-strong)' }}
              >
                <option value="Referral Partner">Referral Partner</option>
                <option value="Gold Partner">Gold Partner</option>
                <option value="Exclusive Partner">Exclusive Partner</option>
              </select>
            </div>
            <div>
              <label htmlFor="p-region" className="block text-xs font-medium mb-1">City / Region *</label>
              <input
                id="p-region"
                required
                value={region}
                onChange={(e) => setRegion(e.target.value)}
                placeholder="City / Country"
                className="w-full rounded-lg border px-3 py-2 bg-transparent"
                style={{ borderColor: 'var(--border-strong)' }}
              />
            </div>
          </div>

          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold px-5 py-2.5 cursor-pointer"
          >
            <Send className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Submit Partner Application</span>
          </button>
        </form>
      </section>
    </div>
  );
}
