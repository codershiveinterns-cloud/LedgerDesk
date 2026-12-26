import { useState } from 'react';
import {
  BarChart3,
  Check,
  CheckCircle2,
  Crown,
  Download,
  ExternalLink,
  KeyRound,
  Lock,
  RefreshCw,
  ShieldCheck,
  WifiOff,
} from 'lucide-react';
import {
  CLICKBANK_CONFIG,
  getClickBankCheckoutUrl,
  type BillingCycle,
} from '../config/clickbank';
import { SITE_INFO } from '../config/release';
import { FREE_TRIAL_INFO, USD_PACKAGES, type UsdPackage } from '../data/softwareContent';
import type { AppRoute } from '../types/routes';
import { ClickBankCompliance } from '../components/ui/ClickBankCompliance';

interface SalesPageProps {
  onNavigate: (route: AppRoute) => void;
  onDownloadNotify: () => void;
}

const HIGHLIGHTS = [
  {
    icon: WifiOff,
    title: '100% Offline Windows App',
    desc: 'Runs locally on Windows 10/11 (64-bit) using SQLite + Prisma ORM. Zero cloud dependency.',
  },
  {
    icon: CheckCircle2,
    title: 'GST Billing & 9 Reports',
    desc: 'Auto-numbered PDF invoices, CGST/SGST/IGST, Trial Balance, P&L, Balance Sheet & CSV exports.',
  },
  {
    icon: Lock,
    title: 'Multi-Company & RBAC',
    desc: 'Isolated company workspaces, 4 user roles, audit logs, and manual backup & restore.',
  },
];

export function SalesPage({ onNavigate, onDownloadNotify }: SalesPageProps) {
  const [billingCycle, setBillingCycle] = useState<BillingCycle>('yearly');
  const isYearly = billingCycle === 'yearly';

  return (
    <div className="min-h-dvh flex flex-col" style={{ backgroundColor: 'var(--bg-canvas)' }}>
      {/* Minimal Distraction-Free Sales Header */}
      <header
        className="sticky top-0 z-40 border-b backdrop-blur-md"
        style={{
          backgroundColor: 'color-mix(in oklab, var(--bg-surface) 94%, transparent)',
          borderColor: 'var(--border-default)',
        }}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-4">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/');
            }}
            className="flex items-center gap-2.5 shrink-0"
          >
            <div className="w-9 h-9 rounded-lg bg-blue-600 flex items-center justify-center text-white shadow-xs">
              <BarChart3 className="w-5 h-5" aria-hidden="true" />
            </div>
            <span className="font-bold text-base tracking-tight">{SITE_INFO.softwareName}</span>
          </a>

          <div className="flex items-center gap-3">
            <a
              href="#pricing"
              className="rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-semibold px-4 py-2 shadow-xs transition-colors"
            >
              Choose a Plan
            </a>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Focused Hero */}
        <section
          className="border-b px-4 sm:px-8 py-12 lg:py-16"
          style={{ background: 'var(--hero-bg)', borderColor: 'var(--border-default)' }}
        >
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <div className="inline-flex items-center gap-2 rounded-full bg-emerald-600/12 border border-emerald-600/35 px-3.5 py-1.5 text-xs font-semibold text-emerald-800 dark:text-emerald-300">
                <WifiOff className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Offline Windows Desktop Software • {CLICKBANK_CONFIG.refundGuaranteeDays}-Day Guarantee</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight">
                Manage GST Billing &amp;{' '}
                <span className="text-blue-600 dark:text-blue-400">Double-Entry Accounts</span>{' '}
                Completely Offline
              </h1>

              <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                Install <strong>{SITE_INFO.softwareName}</strong> on Windows 10/11 to create print-ready GST PDF invoices, manage customers &amp; products, export 9 financial reports, and keep 100% of your financial data locally in SQLite.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href="#pricing"
                  className="inline-flex items-center gap-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold px-6 py-3.5 shadow-sm transition-colors"
                >
                  <span>View Plans &amp; Buy Now</span>
                </a>

                <a
                  href={SITE_INFO.directExeUrl}
                  download={SITE_INFO.exeFilename}
                  rel="noopener noreferrer"
                  onClick={onDownloadNotify}
                  className="inline-flex items-center gap-2 rounded-xl border text-sm font-semibold px-5 py-3.5 hover:bg-slate-500/10 transition-colors"
                  style={{ borderColor: 'var(--border-strong)' }}
                >
                  <Download className="w-4 h-4" aria-hidden="true" />
                  <span>{FREE_TRIAL_INFO.ctaLabel}</span>
                </a>
              </div>

              <p className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
                Free trial downloads <strong>{SITE_INFO.exeFilename}</strong> directly (no card required). Paid plans are billed securely via ClickBank and backed by a {CLICKBANK_CONFIG.refundGuaranteeDays}-day money-back guarantee.
              </p>
            </div>

            <div className="lg:col-span-6">
              <div
                className="rounded-2xl border bg-white p-3.5 shadow-md"
                style={{ borderColor: 'var(--border-default)' }}
              >
                <img
                  src="/images/ledgerdesk-offline-architecture.jpg"
                  alt="LedgerDesk offline Windows desktop architecture illustration showing Local SQLite, multi-company isolation, and Super Admin security"
                  className="w-full h-auto rounded-lg object-contain"
                />
                <div className="mt-2 text-center text-[11px] font-medium text-slate-600">
                  Offline Windows Desktop Architecture Illustration (Local SQLite)
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Core Highlights */}
        <section
          className="border-b px-4 sm:px-8 py-10"
          style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-default)' }}
        >
          <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-5">
            {HIGHLIGHTS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-xl border p-5 space-y-2"
                  style={{ backgroundColor: 'var(--bg-subtle)', borderColor: 'var(--border-default)' }}
                >
                  <div className="flex items-center gap-2.5">
                    <div className="p-2 rounded-lg bg-blue-600/10 text-blue-600 dark:text-blue-400">
                      <Icon className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <h2 className="text-sm font-bold">{item.title}</h2>
                  </div>
                  <p className="text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Pricing Section with Monthly/Yearly Switch & ClickBank Buy Buttons */}
        <section id="pricing" className="px-4 sm:px-8 py-12">
          <div className="max-w-6xl mx-auto space-y-8">
            <div className="text-center space-y-2">
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                Choose Your {SITE_INFO.softwareName} Plan (USD)
              </h2>
              <p className="text-xs sm:text-sm" style={{ color: 'var(--text-secondary)' }}>
                Instant digital license delivery after ClickBank checkout · {CLICKBANK_CONFIG.refundGuaranteeDays}-day money-back guarantee.
              </p>
            </div>

            {/* Monthly / Yearly Toggle */}
            <div className="flex flex-col items-center gap-2">
              <div className="flex items-center justify-center gap-3 text-xs sm:text-sm select-none">
                <button
                  type="button"
                  aria-pressed={!isYearly}
                  onClick={() => setBillingCycle('monthly')}
                  className={`px-2 py-1 rounded-md cursor-pointer ${
                    !isYearly ? 'font-bold' : 'font-medium'
                  }`}
                  style={{ color: !isYearly ? 'var(--text-primary)' : 'var(--text-muted)' }}
                >
                  Monthly
                </button>

                <button
                  type="button"
                  role="switch"
                  aria-checked={isYearly}
                  aria-label="Toggle between Monthly and Yearly billing"
                  onClick={() => setBillingCycle((prev) => (prev === 'yearly' ? 'monthly' : 'yearly'))}
                  className={`relative inline-flex h-7 w-12 items-center rounded-full p-1 transition-colors cursor-pointer ${
                    isYearly ? 'bg-blue-600' : 'bg-slate-400 dark:bg-slate-600'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`block h-5 w-5 rounded-full bg-white shadow-sm transition-transform duration-200 ${
                      isYearly ? 'translate-x-5' : 'translate-x-0'
                    }`}
                  />
                </button>

                <button
                  type="button"
                  aria-pressed={isYearly}
                  onClick={() => setBillingCycle('yearly')}
                  className={`px-2 py-1 rounded-md cursor-pointer ${
                    isYearly ? 'font-bold' : 'font-medium'
                  }`}
                  style={{ color: isYearly ? 'var(--text-primary)' : 'var(--text-muted)' }}
                >
                  Yearly{' '}
                  <span className="text-emerald-600 dark:text-emerald-400 font-semibold">
                    (save ~17%)
                  </span>
                </button>
              </div>
              <div className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
                Showing <strong>{isYearly ? 'Yearly' : 'Monthly'}</strong> billing prices &amp; ClickBank checkout links
              </div>
            </div>

            {/* Plan Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch">
              {USD_PACKAGES.map((pkg: UsdPackage) => {
                const price = isYearly ? pkg.yearlyPrice : pkg.monthlyPrice;
                const period = isYearly ? '/year' : '/month';
                const cycleLabel = isYearly ? 'Yearly' : 'Monthly';
                const cycleNoun = isYearly ? 'year' : 'month';
                const sub = isYearly ? pkg.yearlySub : pkg.monthlySub;
                const checkoutUrl = getClickBankCheckoutUrl(pkg.id, billingCycle);

                return (
                  <div
                    key={pkg.id}
                    className={`relative card-surface rounded-2xl border p-6 flex flex-col justify-between gap-5 ${
                      pkg.recommended ? 'ring-1 ring-blue-600/30 shadow-md' : ''
                    }`}
                    style={{
                      backgroundColor: 'var(--bg-surface)',
                      borderColor: pkg.recommended ? 'var(--brand-primary)' : 'var(--border-default)',
                    }}
                  >
                    {pkg.recommended && (
                      <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 inline-flex items-center gap-1.5 rounded-full bg-blue-600 text-white px-3.5 py-1 text-xs font-semibold shadow-sm whitespace-nowrap">
                        <Crown className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Recommended</span>
                      </div>
                    )}

                    <div className="space-y-4">
                      <div>
                        <h3 className="text-lg font-bold">{pkg.name}</h3>
                        <p className="text-xs mt-0.5" style={{ color: 'var(--text-secondary)' }}>
                          {pkg.description}
                        </p>
                      </div>

                      <div>
                        <div className="flex items-baseline gap-1">
                          <span className="text-3xl font-extrabold tabular-nums">{price}</span>
                          <span className="text-xs font-medium" style={{ color: 'var(--text-muted)' }}>
                            {period}
                          </span>
                        </div>
                        <div className="text-[11px] mt-1 tabular-nums" style={{ color: 'var(--text-muted)' }}>
                          {sub}
                        </div>
                      </div>

                      {/* Limits Box */}
                      <div
                        className="rounded-xl border p-3.5 grid grid-cols-2 gap-x-4 gap-y-2.5 text-xs"
                        style={{
                          backgroundColor: 'var(--bg-subtle)',
                          borderColor: 'var(--border-default)',
                        }}
                      >
                        <div>
                          <div className="text-[11px]" style={{ color: 'var(--text-muted)' }}>Companies</div>
                          <div className="font-bold tabular-nums">{pkg.limits.companies}</div>
                        </div>
                        <div>
                          <div className="text-[11px]" style={{ color: 'var(--text-muted)' }}>Staff</div>
                          <div className="font-bold tabular-nums">{pkg.limits.staff}</div>
                        </div>
                        <div>
                          <div className="text-[11px]" style={{ color: 'var(--text-muted)' }}>Suppliers / co.</div>
                          <div className="font-bold tabular-nums">{pkg.limits.suppliers}</div>
                        </div>
                        <div>
                          <div className="text-[11px]" style={{ color: 'var(--text-muted)' }}>Customers / co.</div>
                          <div className="font-bold tabular-nums">{pkg.limits.customers}</div>
                        </div>
                        <div className="col-span-2">
                          <div className="text-[11px]" style={{ color: 'var(--text-muted)' }}>Invoices</div>
                          <div className="font-bold">{pkg.limits.invoices}</div>
                        </div>
                      </div>

                      <ul className="space-y-2 text-xs">
                        {pkg.features.map((f) => (
                          <li key={f} className="flex items-start gap-2">
                            <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" aria-hidden="true" />
                            <span>{f}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="space-y-3 pt-2 border-t" style={{ borderColor: 'var(--border-default)' }}>
                      <a
                        href={checkoutUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`w-full inline-flex items-center justify-center gap-2 rounded-xl text-xs sm:text-sm font-bold px-4 py-3 shadow-xs transition-colors ${
                          pkg.recommended
                            ? 'bg-blue-600 hover:bg-blue-700 text-white'
                            : 'bg-slate-900 hover:bg-slate-800 dark:bg-blue-600 dark:hover:bg-blue-700 text-white'
                        }`}
                      >
                        <span>
                          Buy {pkg.name} ({cycleLabel}) — {price}
                        </span>
                        <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      </a>

                      <div
                        className="rounded-lg border p-3 text-[11px] leading-relaxed space-y-1"
                        style={{
                          backgroundColor: 'var(--bg-subtle)',
                          borderColor: 'var(--border-default)',
                          color: 'var(--text-secondary)',
                        }}
                      >
                        <div className="flex items-center gap-1.5 font-semibold" style={{ color: 'var(--text-primary)' }}>
                          <RefreshCw className="w-3 h-3 text-blue-600 dark:text-blue-400 shrink-0" aria-hidden="true" />
                          <span>
                            {price} USD · Billed {cycleLabel}
                          </span>
                        </div>
                        <p>
                          <strong>Auto-Renewal:</strong> Automatically renews every {cycleNoun} at {price} USD until canceled.
                        </p>
                        <p>
                          <strong>How to Cancel:</strong> Cancel anytime via{' '}
                          <a
                            href={CLICKBANK_CONFIG.orderSupportUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-blue-600 dark:text-blue-400 font-semibold hover:underline"
                          >
                            clkbank.com
                          </a>{' '}
                          or email{' '}
                          <a
                            href={`mailto:${SITE_INFO.contactEmail}`}
                            className="text-blue-600 dark:text-blue-400 font-semibold hover:underline"
                          >
                            {SITE_INFO.contactEmail}
                          </a>
                          .
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* License Delivery & Refund Guarantee */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div
                className="rounded-xl border p-5 flex items-start gap-3.5 text-xs leading-relaxed"
                style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-default)' }}
              >
                <KeyRound className="w-5 h-5 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" aria-hidden="true" />
                <div className="space-y-1">
                  <h3 className="text-sm font-bold">License Delivery &amp; Deactivation</h3>
                  <p style={{ color: 'var(--text-secondary)' }}>
                    Your license key and Windows download instructions are emailed immediately after ClickBank confirms your purchase. If an order is refunded, the license is deactivated upon refund completion; if canceled, access remains active until the end of your paid period and is then deactivated (local SQLite records are always preserved).
                  </p>
                </div>
              </div>

              <div
                className="rounded-xl border p-5 flex items-start gap-3.5 text-xs leading-relaxed"
                style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-default)' }}
              >
                <ShieldCheck className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
                <div className="space-y-1">
                  <h3 className="text-sm font-bold">
                    {CLICKBANK_CONFIG.refundGuaranteeDays}-Day Money-Back Guarantee
                  </h3>
                  <p style={{ color: 'var(--text-secondary)' }}>
                    Try {SITE_INFO.softwareName} risk-free. Request a full refund within {CLICKBANK_CONFIG.refundGuaranteeDays} days of purchase through{' '}
                    <a
                      href={CLICKBANK_CONFIG.orderSupportUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 dark:text-blue-400 font-semibold hover:underline"
                    >
                      clkbank.com
                    </a>{' '}
                    or by emailing{' '}
                    <a
                      href={`mailto:${SITE_INFO.contactEmail}`}
                      className="text-blue-600 dark:text-blue-400 font-semibold hover:underline"
                    >
                      {SITE_INFO.contactEmail}
                    </a>
                    .{' '}
                    <a
                      href="/refund-policy"
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate('/refund-policy');
                      }}
                      className="text-blue-600 dark:text-blue-400 font-semibold hover:underline"
                    >
                      Read Refund Policy
                    </a>
                    .
                  </p>
                </div>
              </div>
            </div>

            {/* Official ClickBank Disclaimer & Support */}
            <ClickBankCompliance showBillingDescriptor />
          </div>
        </section>
      </main>

      {/* Minimal Legal Footer */}
      <footer className="bg-slate-900 text-slate-300 border-t border-slate-800 px-4 sm:px-8 py-6">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <span>
            © {new Date().getFullYear()} {SITE_INFO.softwareName}. All rights reserved.
          </span>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="/privacy-policy"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/privacy-policy');
              }}
              className="hover:text-white"
            >
              Privacy Policy
            </a>
            <a
              href="/cookies"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/cookies');
              }}
              className="hover:text-white"
            >
              Cookies
            </a>
            <a
              href="/refund-policy"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/refund-policy');
              }}
              className="hover:text-white"
            >
              Refund Policy
            </a>
            <a
              href="/terms-and-conditions"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/terms-and-conditions');
              }}
              className="hover:text-white"
            >
              Terms &amp; Conditions
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
