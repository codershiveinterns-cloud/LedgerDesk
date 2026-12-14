import { CheckCircle2, Download } from 'lucide-react';
import { SITE_INFO } from '../config/release';
import { EXTRA_GALLERY, PRODUCT_MODULES } from '../data/softwareContent';

interface ProductPageProps {
  onOpenDownloadModal: () => void;
  onZoomImage: (img: { src: string; title: string }) => void;
}

const CAPABILITY_GROUPS = [
  {
    title: 'Billing, Customers & Catalog',
    items: [
      'Create, edit & delete GST invoices with confirmation',
      'Auto invoice numbers, CGST/SGST/IGST & discounts',
      'Customer profiles with GSTIN, PAN, billing & shipping',
      'Product/Service SKU, HSN/SAC & auto-fill into invoices',
    ],
  },
  {
    title: 'Double-Entry Accounting & Reports',
    items: [
      'Chart of Accounts, Journal Entries & General Ledger',
      'Cash Book, Bank Book, AR, AP, Trial Balance, P&L & Balance Sheet',
      'Expense categories, vendors, payment methods & attachments',
      '9 Downloadable Reports (PDF & CSV/Excel export)',
    ],
  },
  {
    title: 'Super Admin, Security & Backup',
    items: [
      'Super Admin company activation, expiry & module controls',
      'Data preserved safely when subscription expires',
      '4 Roles (Super Admin, Owner, Admin, Staff) & Context Isolation',
      'Manual SQLite Backup & Restore, Audit Logs & Multi-FY Archive',
    ],
  },
];

export function ProductPage({ onOpenDownloadModal, onZoomImage }: ProductPageProps) {
  return (
    <div className="space-y-10">
      {/* Header */}
      <section
        className="card-surface rounded-2xl border p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-4"
        style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-default)' }}
      >
        <div className="space-y-1.5">
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
            Product &amp; Available Modules
          </h1>
          <p className="text-xs sm:text-sm max-w-2xl" style={{ color: 'var(--text-secondary)' }}>
            All modules below are included inside the {SITE_INFO.softwareName} Windows desktop application—no online Buy Now checkout required.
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

      {/* Available Modules Cards */}
      <section className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {PRODUCT_MODULES.map((mod) => (
          <div
            key={mod.name}
            className="card-surface rounded-xl border p-4 grid grid-cols-1 sm:grid-cols-12 gap-4 items-center"
            style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-default)' }}
          >
            <button
              type="button"
              onClick={() => onZoomImage({ src: mod.image, title: mod.name })}
              className="sm:col-span-5 rounded-lg border bg-white p-2 cursor-pointer"
              style={{ borderColor: 'var(--border-default)' }}
            >
              <img
                src={mod.image}
                alt={mod.name}
                loading="lazy"
                className="w-full h-28 object-contain rounded"
              />
            </button>
            <div className="sm:col-span-7 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-sm font-bold">{mod.name}</h2>
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/12 border border-emerald-500/30 px-2 py-0.5 text-[11px] font-medium text-emerald-700 dark:text-emerald-300 shrink-0">
                  <CheckCircle2 className="w-3 h-3" aria-hidden="true" />
                  {mod.status}
                </span>
              </div>
              <p className="text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                {mod.desc}
              </p>
            </div>
          </div>
        ))}
      </section>

      {/* Feature Breakdown */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {CAPABILITY_GROUPS.map((grp) => (
          <div
            key={grp.title}
            className="card-surface rounded-xl border p-5 space-y-3"
            style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-default)' }}
          >
            <h2 className="text-sm font-bold">{grp.title}</h2>
            <ul className="space-y-2 text-xs" style={{ color: 'var(--text-secondary)' }}>
              {grp.items.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      {/* Gallery Strip */}
      <section className="space-y-3">
        <h2 className="text-base font-bold">Software Screenshots &amp; Visuals</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {EXTRA_GALLERY.map((img) => (
            <button
              key={img.src}
              type="button"
              onClick={() => onZoomImage({ src: img.src, title: img.title })}
              className="card-surface rounded-xl border p-2.5 text-left cursor-pointer hover:border-blue-500/50 transition-colors"
              style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-default)' }}
            >
              <div className="bg-white rounded-lg p-1.5">
                <img
                  src={img.src}
                  alt={img.title}
                  loading="lazy"
                  className="w-full h-24 object-contain"
                />
              </div>
              <div className="text-[11px] font-semibold mt-2 truncate">{img.title}</div>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
