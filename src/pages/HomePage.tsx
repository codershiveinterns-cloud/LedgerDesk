import { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  DatabaseBackup,
  FileSpreadsheet,
  FileText,
  Gift,
  Lock,
  Mail,
  ShieldCheck,
  Sparkles,
  Users,
  WifiOff,
  ZoomIn,
} from 'lucide-react';
import { SITE_INFO } from '../config/release';
import type { AppRoute } from '../types/routes';

interface HomePageProps {
  onNavigate: (route: AppRoute) => void;
  onZoomImage: (img: { src: string; title: string }) => void;
  onDownloadNotify: () => void;
}

const TRUST_STATS = [
  { value: '100% Offline', label: 'SQLite + Prisma Local Engine' },
  { value: '9 Reports', label: 'PDF & CSV / Excel Export' },
  { value: '4 User Roles', label: 'Super Admin to Staff RBAC' },
  { value: '7-Day Trial', label: 'Free • No Card Required' },
];

const FEATURE_ROWS = [
  {
    badge: 'GST Billing & PDF',
    title: 'Generate Professional GST Invoices & PDFs in Seconds',
    desc: 'Create, edit, and manage GST invoices with automatic numbering, customer & product auto-fill, discounts, and CGST/SGST/IGST tax splits.',
    image: '/images/image%20copy%203.png',
    imageAlt: 'LedgerDesk GST invoice and PDF generation preview',
    bullets: [
      'Automatic invoice numbering with customizable company prefix',
      'Paid, Unpaid & Partially Paid tracking with due dates & payment records',
      'Print-ready PDF with company logo, bank details, tax breakup & signature',
    ],
    reverse: false,
    tinted: false,
  },
  {
    badge: 'Double-Entry Accounting',
    title: 'Complete Double-Entry Bookkeeping & Expense Control',
    desc: 'Maintain strict debit-credit accuracy across every voucher, ledger, cash book, bank book, and financial statement stored inside SQLite.',
    image: '/images/image%20copy.png',
    imageAlt: 'LedgerDesk double-entry accounting and ledger sync',
    bullets: [
      'Chart of Accounts, Journal Entries, General Ledger, Cash & Bank Books',
      'Accounts Receivable, Accounts Payable, Receipts & Payments',
      'Instant Trial Balance, Profit & Loss Statement & Balance Sheet',
    ],
    reverse: true,
    tinted: true,
  },
  {
    badge: 'Multi-Company & Licensing',
    title: 'Isolated Company Workspaces & Super Admin License Control',
    desc: 'Operate multiple isolated businesses cleanly while controlling activation dates, subscription expiry, and enabled modules from one Super Admin panel.',
    image: '/images/ledgerdesk-offline-architecture.jpg',
    imageAlt: 'LedgerDesk offline Windows desktop multi-company isolation and local SQLite architecture illustration',
    bullets: [
      'Strict tenant isolation for logos, GSTIN/PAN, bank details & ledgers',
      'Set expiry dates, extend subscriptions, or toggle specific modules',
      'Expired licenses lock protected modules without deleting any company data',
    ],
    reverse: false,
    tinted: false,
  },
];

const SUPPORTED_REPORTS = [
  'GST Tax Invoices (CGST/SGST/IGST)',
  'Sales Report',
  'Purchase Report',
  'Customer Report',
  'Expense Report',
  'GST Summary Report',
  'Outstanding Invoice Report',
  'Profit & Loss Report',
  'Balance Sheet',
  'Trial Balance',
];

const WORKFLOW_STEPS = [
  {
    step: '01',
    title: 'Download & Install .exe',
    desc: 'Install LedgerDesk on Windows 10/11 and start your 7-day free trial offline.',
  },
  {
    step: '02',
    title: 'Setup Company Profile',
    desc: 'Add your company logo, GSTIN, PAN, bank details, invoice prefix & financial year.',
  },
  {
    step: '03',
    title: 'Add Customers & Items',
    desc: 'Save customer addresses and products/services with SKU, HSN/SAC & GST %.',
  },
  {
    step: '04',
    title: 'Bill, Report & Backup',
    desc: 'Export PDF invoices, 9 PDF/CSV reports, and manual SQLite database backups.',
  },
];

const WHY_CHOOSE = [
  {
    icon: WifiOff,
    title: 'Offline Desktop Reliability',
    desc: 'Core accounting, invoicing, and PDF generation work completely without internet.',
  },
  {
    icon: Lock,
    title: 'Hardened Electron Security',
    desc: 'Context isolation enabled, Node integration disabled in renderer & secure IPC channels.',
  },
  {
    icon: Users,
    title: '4-Role Access Control',
    desc: 'Dedicated permissions for Super Admin, Company Owner, Admin, and Staff accounts.',
  },
  {
    icon: FileSpreadsheet,
    title: 'Multi-Financial Year Safe',
    desc: 'Switch financial years to filter invoices & reports without overwriting prior years.',
  },
  {
    icon: DatabaseBackup,
    title: 'Manual Backup & Restore',
    desc: 'Choose local backup locations with integrity checks and restore confirmations.',
  },
  {
    icon: BookOpen,
    title: 'Audit Logs & Themes',
    desc: 'Tracks logins, invoice changes & license events across clean Light and Dark themes.',
  },
];

const FAQS = [
  {
    q: 'Does LedgerDesk work offline without an internet connection?',
    a: 'Yes. LedgerDesk is a desktop application built with Electron, React, Node.js, SQLite, and Prisma ORM. All invoicing, customer management, double-entry accounting, PDF generation, and reporting work locally offline.',
  },
  {
    q: 'Is there a free trial before choosing a paid plan?',
    a: 'Yes! You can start a 7-day Free Trial with 1 company, 2 staff, and 100 customers (no card required), then upgrade, downgrade, or renew between Starter ($9.99/mo), Professional ($19.99/mo), and Enterprise ($39.99/mo) USD plans.',
  },
  {
    q: 'What happens to my company data if a license expires?',
    a: 'LedgerDesk preserves 100% of your company records, invoices, customers, and accounting ledgers when a license expires. Protected modules show a subscription-expired notice until reactivated by Super Admin.',
  },
  {
    q: 'Which reports can I export from the desktop application?',
    a: 'You can generate and export Sales, Purchase, Customer, Expense, GST, Outstanding Invoice, Profit & Loss, Balance Sheet, and Trial Balance reports with date filtering in both PDF and CSV/Excel formats.',
  },
  {
    q: 'How do I install the software or contact support?',
    a: `Click "Download Now" in the top bar to get the Windows .exe installer, or email ${SITE_INFO.contactEmail} for setup and licensing assistance.`,
  },
];

export function HomePage({
  onNavigate,
  onZoomImage,
  onDownloadNotify,
}: HomePageProps) {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  return (
    <div className="w-full">
      {/* 1. HERO SECTION — 100% Full Width */}
      <section
        className="w-full border-b px-4 sm:px-8 lg:px-12 py-12 lg:py-16"
        style={{ background: 'var(--hero-bg)', borderColor: 'var(--border-default)' }}
      >
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2 rounded-full bg-emerald-600/12 border border-emerald-600/35 px-3.5 py-1.5 text-xs font-semibold text-emerald-800 dark:text-emerald-300">
              <WifiOff className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Offline Windows Desktop Software • 7-Day Free Trial</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight">
              Simple &amp; Powerful Offline{' '}
              <span className="text-blue-600 dark:text-blue-400">GST Billing &amp; Accounting</span>{' '}
              Software
            </h1>

            <p className="text-sm sm:text-base max-w-2xl leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              <strong>{SITE_INFO.softwareName}</strong> helps businesses create GST invoices, export print-ready PDFs, manage customers &amp; products, and maintain accurate double-entry ledgers completely offline on Windows.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={SITE_INFO.directExeUrl}
                download={SITE_INFO.exeFilename}
                rel="noopener noreferrer"
                onClick={onDownloadNotify}
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold px-5 py-3.5 shadow-sm transition-colors cursor-pointer"
              >
                <Sparkles className="w-4 h-4" aria-hidden="true" />
                <span>Start 7-day Free Trial</span>
              </a>

              <button
                type="button"
                onClick={() => onNavigate('/product')}
                className="inline-flex items-center gap-2 rounded-xl border text-sm font-semibold px-5 py-3.5 hover:bg-slate-500/10 transition-colors cursor-pointer"
                style={{ borderColor: 'var(--border-strong)' }}
              >
                <span>Explore Product</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-1 text-xs font-medium" style={{ color: 'var(--text-secondary)' }}>
              {['No card required for trial', 'Local SQLite + Prisma ORM', 'Multi-company ready'].map((pt) => (
                <span key={pt} className="inline-flex items-center gap-1.5">
                  <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                  {pt}
                </span>
              ))}
            </div>
          </div>

          {/* Hero Visual */}
          <div className="lg:col-span-5">
            <button
              type="button"
              onClick={() =>
                onZoomImage({
                  src: '/images/ledgerdesk-offline-architecture.jpg',
                  title: `${SITE_INFO.softwareName} — Offline Windows Desktop Architecture`,
                })
              }
              className="w-full rounded-2xl border bg-white p-3.5 shadow-md cursor-pointer group text-left"
              style={{ borderColor: 'var(--border-default)' }}
            >
              <img
                src="/images/ledgerdesk-offline-architecture.jpg"
                alt="LedgerDesk offline Windows desktop architecture illustration showing Local SQLite, multi-company isolation, and Super Admin security"
                className="w-full h-auto rounded-lg object-contain"
              />
              <span className="mt-2.5 flex items-center justify-between text-xs text-slate-700 px-1">
                <span className="font-semibold">Offline Windows Desktop Architecture (Local SQLite)</span>
                <span className="inline-flex items-center gap-1 text-blue-600 font-semibold">
                  <ZoomIn className="w-3.5 h-3.5" aria-hidden="true" />
                  Zoom
                </span>
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* 2. TRUST / STATS BAR — Deep Slate Full-Width Contrast Band */}
      <section className="w-full bg-slate-900 text-white px-4 sm:px-8 lg:px-12 py-8">
        <div className="w-full grid grid-cols-2 lg:grid-cols-4 gap-6">
          {TRUST_STATS.map((stat) => (
            <div key={stat.value} className="text-center space-y-1">
              <div className="text-xl sm:text-2xl font-extrabold text-blue-400">
                {stat.value}
              </div>
              <div className="text-xs sm:text-sm text-slate-300 font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. ALTERNATING FULL-WIDTH FEATURE BANDS */}
      <section
        className="w-full px-4 sm:px-8 lg:px-12 pt-12 pb-6 border-b"
        style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-default)' }}
      >
        <div className="text-center max-w-3xl mx-auto space-y-2">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
            Everything You Need to Manage Billing &amp; Accounts
          </h2>
          <p className="text-xs sm:text-sm" style={{ color: 'var(--text-secondary)' }}>
            Designed for fast daily invoicing, strict double-entry accuracy, and centralized multi-company control.
          </p>
        </div>
      </section>

      {FEATURE_ROWS.map((row) => (
        <section
          key={row.title}
          className="w-full px-4 sm:px-8 lg:px-12 py-12 border-b"
          style={{
            backgroundColor: row.tinted ? 'var(--bg-band-tint)' : 'var(--bg-surface)',
            borderColor: 'var(--border-default)',
          }}
        >
          <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className={`lg:col-span-6 space-y-4 ${row.reverse ? 'lg:order-2' : ''}`}>
              <span className="inline-block text-[11px] font-semibold uppercase tracking-wider px-3 py-1 rounded-full bg-blue-600/12 text-blue-700 dark:text-blue-300">
                {row.badge}
              </span>
              <h3 className="text-xl sm:text-2xl font-bold leading-snug">{row.title}</h3>
              <p className="text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                {row.desc}
              </p>
              <ul className="space-y-2.5 text-xs sm:text-sm">
                {row.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className={`lg:col-span-6 ${row.reverse ? 'lg:order-1' : ''}`}>
              <button
                type="button"
                onClick={() => onZoomImage({ src: row.image, title: row.title })}
                className="w-full rounded-2xl border bg-white p-4 shadow-sm cursor-pointer group"
                style={{ borderColor: 'var(--border-default)' }}
              >
                <img
                  src={row.image}
                  alt={row.imageAlt}
                  loading="lazy"
                  className="w-full h-64 object-contain rounded transition-transform group-hover:scale-[1.02]"
                />
              </button>
            </div>
          </div>
        </section>
      ))}

      {/* 4. SUPPORTED DOCUMENTS & 9 DOWNLOADABLE REPORTS — Soft Blue Tint Band */}
      <section
        className="w-full px-4 sm:px-8 lg:px-12 py-12 border-b"
        style={{ backgroundColor: 'var(--bg-band-blue)', borderColor: 'var(--border-default)' }}
      >
        <div className="w-full space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold">
                Supported Documents &amp; 9 Exportable Reports
              </h2>
              <p className="text-xs sm:text-sm mt-1" style={{ color: 'var(--text-secondary)' }}>
                Filter by Financial Year or date range and export anytime in PDF or CSV/Excel format.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/product')}
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-blue-600 dark:text-blue-400 hover:underline cursor-pointer"
            >
              <span>See all modules</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {SUPPORTED_REPORTS.map((doc) => (
              <div
                key={doc}
                className="rounded-xl border px-3.5 py-3 flex items-center gap-2.5 text-xs font-semibold shadow-2xs"
                style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-default)' }}
              >
                <FileText className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" aria-hidden="true" />
                <span className="truncate" title={doc}>{doc}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. HOW IT WORKS (4-STEP WORKFLOW) — Crisp Surface Band */}
      <section
        className="w-full px-4 sm:px-8 lg:px-12 py-12 border-b"
        style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-default)' }}
      >
        <div className="w-full space-y-7">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h2 className="text-2xl sm:text-3xl font-bold">How {SITE_INFO.softwareName} Works</h2>
            <p className="text-xs sm:text-sm" style={{ color: 'var(--text-secondary)' }}>
              Get started offline on your Windows PC in four simple steps.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {WORKFLOW_STEPS.map((w) => (
              <div
                key={w.step}
                className="rounded-xl border p-5 space-y-3"
                style={{ backgroundColor: 'var(--bg-subtle)', borderColor: 'var(--border-default)' }}
              >
                <span className="inline-block text-xs font-bold px-2.5 py-1 rounded-md bg-blue-600 text-white tabular-nums">
                  Step {w.step}
                </span>
                <h3 className="text-sm font-bold">{w.title}</h3>
                <p className="text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  {w.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. WHY CHOOSE LEDGERDESK — Cool Slate Tint Band */}
      <section
        className="w-full px-4 sm:px-8 lg:px-12 py-12 border-b"
        style={{ backgroundColor: 'var(--bg-band-tint)', borderColor: 'var(--border-default)' }}
      >
        <div className="w-full space-y-7">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h2 className="text-2xl sm:text-3xl font-bold">
              Built for Security, Speed &amp; Data Ownership
            </h2>
            <p className="text-xs sm:text-sm" style={{ color: 'var(--text-secondary)' }}>
              Powered by Electron, React, TypeScript, Node.js, SQLite, Prisma ORM &amp; Electron Builder.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {WHY_CHOOSE.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="card-surface rounded-xl border p-5 space-y-2.5 shadow-2xs"
                  style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-default)' }}
                >
                  <div className="flex items-center gap-2.5">
                    <div className="p-2 rounded-lg bg-blue-600/10 text-blue-600 dark:text-blue-400">
                      <Icon className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <h3 className="text-sm font-bold">{item.title}</h3>
                  </div>
                  <p className="text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. TRIAL & PACKAGES PREVIEW STRIP */}
      <section
        className="w-full px-4 sm:px-8 lg:px-12 py-10 border-b"
        style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-default)' }}
      >
        <div
          className="w-full rounded-2xl border p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6"
          style={{
            backgroundColor: 'var(--bg-subtle)',
            borderColor: 'rgba(16, 185, 129, 0.45)',
          }}
        >
          <div className="flex items-start gap-4">
            <div className="w-11 h-11 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0">
              <Gift className="w-5 h-5" aria-hidden="true" />
            </div>
            <div className="space-y-1">
              <h2 className="text-lg font-bold">Start with a 7-Day Free Trial — Plans from $9.99/month</h2>
              <p className="text-xs sm:text-sm" style={{ color: 'var(--text-secondary)' }}>
                7 days free (1 company, 2 staff, 100 customers — no card required), or pick Starter, Professional, or Enterprise USD plans anytime.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('/packages')}
              className="inline-flex items-center gap-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 text-xs sm:text-sm font-semibold cursor-pointer"
            >
              <Sparkles className="w-4 h-4" aria-hidden="true" />
              <span>Compare Plans &amp; Trial</span>
            </button>
          </div>
        </div>
      </section>

      {/* 8. FAQ SECTION — Tinted Full-Width Band */}
      <section
        className="w-full px-4 sm:px-8 lg:px-12 py-12"
        style={{ backgroundColor: 'var(--bg-band-tint)' }}
      >
        <div className="max-w-4xl mx-auto space-y-6">
          <div className="text-center space-y-1.5">
            <h2 className="text-2xl sm:text-3xl font-bold">Frequently Asked Questions</h2>
            <p className="text-xs sm:text-sm" style={{ color: 'var(--text-secondary)' }}>
              Quick answers about offline installation, trial licensing, and reporting.
            </p>
          </div>

          <div className="space-y-3">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={faq.q}
                  className="card-surface rounded-xl border overflow-hidden"
                  style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-default)' }}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left text-sm font-semibold cursor-pointer hover:bg-slate-500/5"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={`w-4 h-4 shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div
                      className="px-5 pb-4 text-xs sm:text-sm leading-relaxed border-t pt-3"
                      style={{ borderColor: 'var(--border-default)', color: 'var(--text-secondary)' }}
                    >
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 9. FINAL FULL-WIDTH CONVERSION BANNER */}
      <section className="w-full bg-gradient-to-r from-blue-700 via-blue-600 to-indigo-700 text-white px-4 sm:px-8 lg:px-12 py-12">
        <div className="w-full flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-100">
              <ShieldCheck className="w-4 h-4" aria-hidden="true" />
              <span>{SITE_INFO.platforms}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold">
              Ready to Use {SITE_INFO.softwareName} on Windows?
            </h2>
            <p className="text-xs sm:text-sm text-blue-100">
              Use the Download Now button in the top navbar to install, or email {SITE_INFO.contactEmail}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('/packages')}
              className="inline-flex items-center gap-2 rounded-xl bg-white text-blue-700 hover:bg-blue-50 px-5 py-3 text-xs sm:text-sm font-bold shadow-sm cursor-pointer"
            >
              <Sparkles className="w-4 h-4" aria-hidden="true" />
              <span>View USD Plans</span>
            </button>
            <a
              href={`mailto:${SITE_INFO.contactEmail}`}
              className="inline-flex items-center gap-2 rounded-xl border border-white/40 hover:bg-white/10 text-white px-4 py-3 text-xs sm:text-sm font-semibold"
            >
              <Mail className="w-4 h-4" aria-hidden="true" />
              <span>Contact Support</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
