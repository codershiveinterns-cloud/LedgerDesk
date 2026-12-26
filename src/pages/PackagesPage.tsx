import { useState } from 'react';
import {
  Check,
  Crown,
  Download,
  ExternalLink,
  Gift,
  KeyRound,
  RefreshCw,
  ShieldCheck,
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

interface PackagesPageProps {
  onNavigate: (route: AppRoute) => void;
  onDownloadNotify: () => void;
}

export function PackagesPage({ onNavigate, onDownloadNotify }: PackagesPageProps) {
  const [billingCycle, setBillingCycle] = useState<BillingCycle>('yearly');

  const isYearly = billingCycle === 'yearly';

  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">Packages (USD)</h1>
        <p className="text-xs sm:text-sm" style={{ color: 'var(--text-secondary)' }}>
          {FREE_TRIAL_INFO.intro} All paid plans are backed by a{' '}
          <strong>{CLICKBANK_CONFIG.refundGuaranteeDays}-day money-back guarantee</strong>.
        </p>
      </div>

      {/* 7-day Free Trial Banner — Direct 1-Click Download */}
      <div
        className="rounded-xl border p-4 sm:px-5 sm:py-4 space-y-3"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'rgba(16, 185, 129, 0.45)',
        }}
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start sm:items-center gap-3.5">
            <div className="w-10 h-10 rounded-lg bg-emerald-500/12 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
              <Gift className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <div className="text-sm font-bold">{FREE_TRIAL_INFO.heading}</div>
              <p className="text-xs mt-0.5" style={{ color: 'var(--text-secondary)' }}>
                {FREE_TRIAL_INFO.subtext}
              </p>
            </div>
          </div>

          <a
            href={SITE_INFO.directExeUrl}
            download={SITE_INFO.exeFilename}
            rel="noopener noreferrer"
            onClick={onDownloadNotify}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-semibold px-4 py-2.5 shadow-xs transition-colors shrink-0"
          >
            <Download className="w-4 h-4" aria-hidden="true" />
            <span>Download Free Trial (.exe)</span>
          </a>
        </div>

        <p
          className="text-[11px] leading-relaxed border-t pt-2.5"
          style={{ borderColor: 'var(--border-default)', color: 'var(--text-muted)' }}
        >
          <strong>Free Trial &amp; ClickBank Checkout:</strong> Clicking Download starts the offline Windows installer immediately with no card required. When you are ready to upgrade, select a paid plan below to check out securely on ClickBank. Affiliate attribution is tracked exclusively via ClickBank HopLinks during paid checkout—if you were referred by an affiliate, complete your upgrade using their referral link.
        </p>
      </div>

      {/* Monthly / Yearly Toggle */}
      <div className="flex flex-col items-center gap-2">
        <div className="flex items-center justify-center gap-3 text-xs sm:text-sm select-none">
          <button
            type="button"
            aria-pressed={!isYearly}
            onClick={() => setBillingCycle('monthly')}
            className={`px-2 py-1 rounded-md cursor-pointer transition-colors ${
              !isYearly ? 'font-bold' : 'font-medium'
            }`}
            style={{
              color: !isYearly ? 'var(--text-primary)' : 'var(--text-muted)',
            }}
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
            className={`px-2 py-1 rounded-md cursor-pointer transition-colors ${
              isYearly ? 'font-bold' : 'font-medium'
            }`}
            style={{
              color: isYearly ? 'var(--text-primary)' : 'var(--text-muted)',
            }}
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

      {/* 3 Plan Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-2 items-stretch">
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
                  <h2 className="text-lg font-bold">{pkg.name}</h2>
                  <p className="text-xs mt-0.5" style={{ color: 'var(--text-secondary)' }}>
                    {pkg.description}
                  </p>
                </div>

                <div>
                  <div className="flex items-baseline gap-1">
                    <span className="text-3xl font-extrabold tabular-nums tracking-tight">
                      {price}
                    </span>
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

                {/* Features */}
                <ul className="space-y-2 text-xs">
                  {pkg.features.map((f) => (
                    <li key={f} className="flex items-start gap-2">
                      <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Buy Button + Required Billing Details */}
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
                    <strong>Auto-Renewal:</strong> Automatically renews every {cycleNoun} at{' '}
                    {price} USD until canceled.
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

      {/* License Delivery & 30-Day Refund Info */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div
          className="card-surface rounded-xl border p-5 flex items-start gap-3.5 text-xs leading-relaxed"
          style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-default)' }}
        >
          <div className="p-2 rounded-lg bg-blue-600/10 text-blue-600 dark:text-blue-400 shrink-0">
            <KeyRound className="w-4 h-4" aria-hidden="true" />
          </div>
          <div className="space-y-1">
            <h3 className="text-sm font-bold">License Key Delivery &amp; Deactivation</h3>
            <p style={{ color: 'var(--text-secondary)' }}>
              After completing checkout on ClickBank, your license key and Windows download instructions are sent digitally to your purchase email address. Enter the key inside LedgerDesk → <strong>License</strong> to activate. If refunded, the license is deactivated upon refund completion; if canceled, access remains active through the end of your paid period and is then deactivated (your local SQLite data is always preserved).
            </p>
          </div>
        </div>

        <div
          className="card-surface rounded-xl border p-5 flex items-start gap-3.5 text-xs leading-relaxed"
          style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-default)' }}
        >
          <div className="p-2 rounded-lg bg-emerald-500/12 text-emerald-600 dark:text-emerald-400 shrink-0">
            <ShieldCheck className="w-4 h-4" aria-hidden="true" />
          </div>
          <div className="space-y-1">
            <h3 className="text-sm font-bold">
              {CLICKBANK_CONFIG.refundGuaranteeDays}-Day Money-Back Guarantee
            </h3>
            <p style={{ color: 'var(--text-secondary)' }}>
              Every paid LedgerDesk license includes a {CLICKBANK_CONFIG.refundGuaranteeDays}-day refund guarantee matching our ClickBank product settings. Request a refund anytime within {CLICKBANK_CONFIG.refundGuaranteeDays} days at{' '}
              <a
                href={CLICKBANK_CONFIG.orderSupportUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 dark:text-blue-400 font-semibold hover:underline"
              >
                clkbank.com
              </a>{' '}
              or via{' '}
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

      {/* ClickBank Disclaimer & Support */}
      <ClickBankCompliance showBillingDescriptor />
    </div>
  );
}
