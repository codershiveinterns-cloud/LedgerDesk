import { useMemo, useState } from 'react';
import { ChevronDown, Download, HelpCircle, Mail, Search } from 'lucide-react';
import { SITE_INFO } from '../config/release';

interface QaPageProps {
  onOpenDownloadModal: () => void;
}

interface QaItem {
  category: 'General & Setup' | 'Invoicing & GST' | 'Accounting & Reports' | 'Security & Licensing';
  q: string;
  a: string;
}

const QA_ITEMS: QaItem[] = [
  {
    category: 'General & Setup',
    q: 'Does LedgerDesk work completely offline without internet?',
    a: 'Yes. LedgerDesk is an Electron + React + TypeScript desktop application powered by Node.js, SQLite, and Prisma ORM. All core accounting, invoicing, customer management, and PDF exports run locally offline.',
  },
  {
    category: 'General & Setup',
    q: 'How do I install LedgerDesk on Windows?',
    a: 'Click any "Download Now" button on this site to download LedgerDesk-Setup.exe (v0.1.0), run the installer on Windows 10 or 11 (64-bit), and launch LedgerDesk from your Start Menu or Desktop.',
  },
  {
    category: 'General & Setup',
    q: 'How does the 7-day Free Trial work?',
    a: 'You can start a 7-day free trial with 1 company, 2 staff, and 100 customers with no credit card required. Afterwards, you can pick Starter, Professional, or Enterprise USD plans.',
  },
  {
    category: 'Invoicing & GST',
    q: 'Does LedgerDesk support CGST, SGST, and IGST calculations?',
    a: 'Yes. LedgerDesk automatically computes discounts, subtotals, CGST + SGST for intra-state billing, IGST for inter-state billing, and grand totals.',
  },
  {
    category: 'Invoicing & GST',
    q: 'What is included on generated PDF invoices?',
    a: 'Generated PDFs include your company logo and business details, customer details, invoice number and date, itemized products/services with HSN/SAC codes, tax breakdown, total amount, payment status, bank details, and a signature section.',
  },
  {
    category: 'Invoicing & GST',
    q: 'Do product and service details auto-fill when creating an invoice?',
    a: 'Yes. Selecting a product or service from your catalog automatically populates its name, HSN/SAC code, unit, rate, and tax percentage into the invoice.',
  },
  {
    category: 'Accounting & Reports',
    q: 'Does LedgerDesk use proper double-entry bookkeeping?',
    a: 'Yes. It includes Chart of Accounts, Journal Entries, General Ledger, Cash Book, Bank Book, Accounts Receivable, Accounts Payable, Payments, Receipts, Trial Balance, Profit & Loss Statement, and Balance Sheet while keeping debits and credits balanced.',
  },
  {
    category: 'Accounting & Reports',
    q: 'Which reports can I export and in what formats?',
    a: 'You can generate 9 downloadable reports: Sales, Purchase, Customer, Expense, GST, Outstanding Invoice, Profit & Loss, Balance Sheet, and Trial Balance—all supporting date filtering, PDF export, and CSV/Excel export.',
  },
  {
    category: 'Accounting & Reports',
    q: 'Are previous financial year records preserved?',
    a: 'Yes. You can switch financial years to filter invoices and generate year-wise reports without ever overwriting previous financial year records.',
  },
  {
    category: 'Security & Licensing',
    q: 'What happens if a company subscription expires?',
    a: 'Access to protected modules is temporarily restricted with a subscription-expired screen showing expiry details, while 100% of company records, invoices, customers, and ledgers are preserved. Once Super Admin reactivates the account, all features work again with zero data loss.',
  },
  {
    category: 'Security & Licensing',
    q: 'Which user roles and security measures are built into LedgerDesk?',
    a: 'LedgerDesk supports 4 roles (Super Admin, Company Owner, Admin, Staff), password hashing, strict company-based isolation, Electron context isolation with Node integration disabled in the renderer, audit logs, and manual SQLite backup & restore with integrity checks.',
  },
  {
    category: 'Security & Licensing',
    q: 'How can I contact support or apply for Affiliate / Partner programs?',
    a: `Email ${SITE_INFO.contactEmail} anytime or visit the Affiliate, Partner, or Contact pages from the top navigation bar.`,
  },
];

export function QaPage({ onOpenDownloadModal }: QaPageProps) {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<string>('All');
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const categories = ['All', 'General & Setup', 'Invoicing & GST', 'Accounting & Reports', 'Security & Licensing'];

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return QA_ITEMS.filter((item) => {
      if (category !== 'All' && item.category !== category) return false;
      if (!q) return true;
      return item.q.toLowerCase().includes(q) || item.a.toLowerCase().includes(q);
    });
  }, [search, category]);

  return (
    <div className="w-full space-y-8">
      <section
        className="card-surface rounded-2xl border p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-4"
        style={{ background: 'var(--hero-bg)', borderColor: 'var(--border-default)' }}
      >
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-blue-600 dark:text-blue-400">
            <HelpCircle className="w-4 h-4" aria-hidden="true" />
            <span>Questions &amp; Answers</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
            {SITE_INFO.softwareName} — Q&amp;A Knowledge Center
          </h1>
          <p className="text-xs sm:text-sm max-w-2xl" style={{ color: 'var(--text-secondary)' }}>
            Answers to common questions about installation, offline SQLite accounting, GST invoices, reports, backups, and licensing.
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenDownloadModal}
          className="inline-flex items-center gap-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-semibold px-4 py-2.5 shrink-0 cursor-pointer"
        >
          <Download className="w-4 h-4" aria-hidden="true" />
          <span>Download Now (.exe)</span>
        </button>
      </section>

      {/* Search & Category Filter */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="relative flex-1 min-w-[240px]">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" aria-hidden="true" />
          <label htmlFor="qa-search" className="visually-hidden">Search Q&amp;A</label>
          <input
            id="qa-search"
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search questions about offline setup, GST, PDF, backup, trial..."
            className="w-full rounded-lg border pl-9 pr-3 py-2 text-xs sm:text-sm bg-transparent"
            style={{ borderColor: 'var(--border-strong)' }}
          />
        </div>

        <div
          role="group"
          aria-label="Filter Q&A by category"
          className="flex flex-wrap rounded-lg border p-0.5 text-xs"
          style={{ backgroundColor: 'var(--bg-subtle)', borderColor: 'var(--border-default)' }}
        >
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCategory(c)}
              aria-pressed={category === c}
              className={`px-3 py-1.5 rounded-md font-medium cursor-pointer ${
                category === c ? 'bg-blue-600 text-white' : ''
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {/* Accordion List */}
      <div className="space-y-3">
        {filtered.length === 0 ? (
          <div
            className="rounded-xl border p-8 text-center text-sm"
            style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-default)', color: 'var(--text-muted)' }}
          >
            No matching questions found. Email{' '}
            <a href={`mailto:${SITE_INFO.contactEmail}`} className="text-blue-600 font-semibold hover:underline">
              {SITE_INFO.contactEmail}
            </a>{' '}
            for help.
          </div>
        ) : (
          filtered.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={item.q}
                className="card-surface rounded-xl border overflow-hidden"
                style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-default)' }}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left text-sm font-semibold cursor-pointer hover:bg-slate-500/5"
                >
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400 block mb-0.5">
                      {item.category}
                    </span>
                    <span>{item.q}</span>
                  </div>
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
                    {item.a}
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>

      {/* Still have questions */}
      <div
        className="rounded-xl border p-5 flex flex-wrap items-center justify-between gap-4 text-xs sm:text-sm"
        style={{ backgroundColor: 'var(--bg-subtle)', borderColor: 'var(--border-default)' }}
      >
        <span>
          Still have a question? Email us directly at{' '}
          <strong className="text-blue-600 dark:text-blue-400">{SITE_INFO.contactEmail}</strong>
        </span>
        <a
          href={`mailto:${SITE_INFO.contactEmail}`}
          className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 text-xs font-semibold"
        >
          <Mail className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Ask a Question</span>
        </a>
      </div>
    </div>
  );
}
