import { useState } from 'react';
import { Check, CreditCard, Crown, Gift, Sparkles } from 'lucide-react';
import { FREE_TRIAL_INFO, USD_PACKAGES, type UsdPackage } from '../data/softwareContent';

interface PackagesPageProps {
  onSelectPlan: (label: string) => void;
}

export function PackagesPage({ onSelectPlan }: PackagesPageProps) {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('yearly');

  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">Packages (USD)</h1>
        <p className="text-xs sm:text-sm" style={{ color: 'var(--text-secondary)' }}>
          {FREE_TRIAL_INFO.intro}
        </p>
      </div>

      {/* 7-day Free Trial Banner */}
      <div
        className="rounded-xl border p-4 sm:px-5 sm:py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'rgba(16, 185, 129, 0.45)',
        }}
      >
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

        <button
          type="button"
          onClick={() => onSelectPlan('7-day Free Trial (Free — No card required)')}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-semibold px-4 py-2.5 shadow-xs transition-colors shrink-0 cursor-pointer"
        >
          <Sparkles className="w-4 h-4" aria-hidden="true" />
          <span>{FREE_TRIAL_INFO.ctaLabel}</span>
        </button>
      </div>

      {/* Monthly / Yearly Toggle */}
      <div className="flex items-center justify-center gap-3 text-xs sm:text-sm">
        <button
          type="button"
          onClick={() => setBillingCycle('monthly')}
          className={`font-medium cursor-pointer transition-colors ${
            billingCycle === 'monthly' ? 'font-bold' : ''
          }`}
          style={{
            color: billingCycle === 'monthly' ? 'var(--text-primary)' : 'var(--text-muted)',
          }}
        >
          Monthly
        </button>

        <button
          type="button"
          role="switch"
          aria-checked={billingCycle === 'yearly'}
          aria-label="Toggle between Monthly and Yearly billing"
          onClick={() => setBillingCycle((c) => (c === 'yearly' ? 'monthly' : 'yearly'))}
          className="relative inline-flex h-6 w-11 items-center rounded-full bg-blue-600 transition-colors cursor-pointer"
        >
          <span
            className={`inline-block h-4 w-4 rounded-full bg-white transition-transform ${
              billingCycle === 'yearly' ? 'translate-x-6' : 'translate-x-1'
            }`}
          />
        </button>

        <button
          type="button"
          onClick={() => setBillingCycle('yearly')}
          className={`font-medium cursor-pointer transition-colors ${
            billingCycle === 'yearly' ? 'font-bold' : ''
          }`}
          style={{
            color: billingCycle === 'yearly' ? 'var(--text-primary)' : 'var(--text-muted)',
          }}
        >
          Yearly{' '}
          <span className="text-emerald-600 dark:text-emerald-400 font-semibold">
            (save ~17%)
          </span>
        </button>
      </div>

      {/* 3 Plan Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-2 items-stretch">
        {USD_PACKAGES.map((pkg: UsdPackage) => {
          const isYearly = billingCycle === 'yearly';
          const price = isYearly ? pkg.yearlyPrice : pkg.monthlyPrice;
          const period = isYearly ? '/year' : '/month';
          const sub = isYearly ? pkg.yearlySub : pkg.monthlySub;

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

              <button
                type="button"
                onClick={() =>
                  onSelectPlan(`${pkg.name} — ${price}${period} (${isYearly ? 'Yearly' : 'Monthly'})`)
                }
                className={`w-full inline-flex items-center justify-center gap-2 rounded-lg text-xs font-semibold px-4 py-2.5 transition-colors cursor-pointer ${
                  pkg.recommended
                    ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-xs'
                    : 'border hover:bg-slate-500/10'
                }`}
                style={!pkg.recommended ? { borderColor: 'var(--border-strong)' } : undefined}
              >
                <CreditCard className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{pkg.ctaLabel}</span>
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
