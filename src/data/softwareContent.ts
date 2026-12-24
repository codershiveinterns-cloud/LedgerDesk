export interface ProductModuleCard {
  name: string;
  desc: string;
  image: string;
  status: 'Available';
}

export interface BlogPost {
  id: string;
  title: string;
  tag: string;
  image: string;
  excerpt: string;
  details: string[];
}

export interface LegalDoc {
  id: 'privacy' | 'cookies' | 'refund' | 'terms';
  title: string;
  updated: string;
  points: string[];
}

export const LEGAL_DOCS: Record<LegalDoc['id'], LegalDoc> = {
  privacy: {
    id: 'privacy',
    title: 'Privacy Policy',
    updated: 'December 2026',
    points: [
      'LedgerDesk runs locally on your Windows desktop using offline SQLite storage. Your invoices, customer ledgers, and accounting entries stay on your own device and are never uploaded to external servers.',
      'This website does not collect personal data except when you voluntarily email us at support@ultraledgerdesk.com for software licensing or support.',
      'For any privacy or data questions, contact support@ultraledgerdesk.com.',
    ],
  },
  cookies: {
    id: 'cookies',
    title: 'Cookies Policy',
    updated: 'December 2026',
    points: [
      'This website uses minimal browser local storage only to remember your Light/Dark/System theme preference.',
      'We do not use third-party advertising trackers or behavioral tracking cookies.',
    ],
  },
  refund: {
    id: 'refund',
    title: 'Refund Policy',
    updated: 'December 2026',
    points: [
      'All software packages (Starter, Professional, and Enterprise) are billed in USD, with a 7-day free trial available before choosing a paid plan.',
      'If you experience technical issues that cannot be resolved by our support team within 7 days of license activation, you may request a refund review by emailing support@ultraledgerdesk.com with your license details.',
      'Once a license key is verified as deactivated, approved refunds are processed back to the original payment method.',
    ],
  },
  terms: {
    id: 'terms',
    title: 'Terms & Conditions',
    updated: 'December 2026',
    points: [
      'LedgerDesk is licensed per company workspace or multi-company seat as specified in your selected USD package.',
      'Unauthorized redistribution, reverse engineering, or bypassing Super Admin license controls is prohibited.',
      'Users are responsible for maintaining regular local SQLite backups using the built-in Backup & Restore feature.',
      'Support and licensing inquiries are handled via support@ultraledgerdesk.com.',
    ],
  },
};

export interface UsdPackage {
  id: 'starter' | 'professional' | 'enterprise';
  name: string;
  description: string;
  monthlyPrice: string;
  monthlySub: string;
  yearlyPrice: string;
  yearlySub: string;
  recommended?: boolean;
  limits: {
    companies: string;
    staff: string;
    suppliers: string;
    customers: string;
    invoices: string;
  };
  features: string[];
  ctaLabel: string;
}

export const PRODUCT_MODULES: ProductModuleCard[] = [
  {
    name: 'GST Invoice & PDF Generator',
    desc: 'Auto-numbered invoices, CGST/SGST/IGST, discounts, payment status & printable A4 PDF.',
    image: '/images/image%20copy%203.png',
    status: 'Available',
  },
  {
    name: 'Dashboard & Financial Analytics',
    desc: 'Total sales, paid/pending invoices, outstanding payments, expenses, net profit & charts.',
    image: '/images/image.png',
    status: 'Available',
  },
  {
    name: 'Double-Entry Accounting & Reports',
    desc: 'Chart of Accounts, Journal Entries, Trial Balance, P&L, Balance Sheet & 9 PDF/CSV reports.',
    image: '/images/image%20copy%202.png',
    status: 'Available',
  },
  {
    name: 'Super Admin, RBAC & SQLite Security',
    desc: 'Time-based license expiry control, 4 user roles, context isolation & local SQLite backup.',
    image: '/images/image%20copy%204.png',
    status: 'Available',
  },
];

export const EXTRA_GALLERY = [
  {
    src: '/images/image%20copy%207.png',
    title: 'Desktop Accounting & Billing Interface',
  },
  {
    src: '/images/image%20copy.png',
    title: 'Automated E-Invoice & Ledger Sync',
  },
  {
    src: '/images/image%20copy%205.png',
    title: 'Expense, Tax & Paid Status Tracking',
  },
  {
    src: '/images/image%20copy%206.png',
    title: 'Multi-Company Isolation & Easy Setup',
  },
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'blog-gst-pdf',
    title: 'Offline GST Invoicing & Instant PDF Generation',
    tag: 'Invoicing',
    image: '/images/image%20copy%203.png',
    excerpt:
      'Generate sequential GST invoices with CGST, SGST, IGST, bank details, and signature blocks without needing an internet connection.',
    details: [
      'Automatic invoice numbering with customizable company prefix and financial year filtering.',
      'One-click product/service selection auto-fills HSN/SAC codes, unit rates, and tax percentages.',
      'Built-in PDF preview, print, and save support with company logo, customer GSTIN, and payment status.',
    ],
  },
  {
    id: 'blog-double-entry',
    title: 'Double-Entry Accounting Stored Safely in Local SQLite',
    tag: 'Accounting',
    image: '/images/image%20copy.png',
    excerpt:
      'Every transaction maintains strict debit-credit balance across Chart of Accounts, General Ledger, Cash/Bank Books, and Trial Balance.',
    details: [
      'Powered by Prisma ORM and normalized SQLite tables isolated per company workspace.',
      'Includes Profit & Loss Statement, Balance Sheet, Accounts Receivable, and Accounts Payable.',
      'Manual backup and restore with PRAGMA integrity checks protects against accidental data loss.',
    ],
  },
  {
    id: 'blog-super-admin',
    title: 'Centralized Super Admin Licensing Without Data Loss',
    tag: 'Licensing',
    image: '/images/image%20copy%206.png',
    excerpt:
      'Control company activation, subscription expiry dates, and module access while preserving 100% of company records upon expiry.',
    details: [
      'Set activation dates, extend subscriptions, temporarily block accounts, or enable/disable modules.',
      'Expired licenses display a clean subscription-expired screen without deleting any invoices or ledgers.',
      'Reactivating an account restores all authorized features immediately.',
    ],
  },
  {
    id: 'blog-reports-export',
    title: '9 Financial & GST Reports Ready for PDF and CSV/Excel',
    tag: 'Reports',
    image: '/images/image%20copy%202.png',
    excerpt:
      'Export Sales, Purchase, Customer, Expense, GST, Outstanding Invoices, P&L, Balance Sheet, and Trial Balance with date filters.',
    details: [
      'Filter any report by custom date range or financial year without altering historical records.',
      'Export clean PDF statements for accountants or CSV/Excel sheets for spreadsheet analysis.',
      'All report figures calculate directly from verified SQLite database transactions.',
    ],
  },
  {
    id: 'blog-customers-catalog',
    title: 'Auto-Populating Invoices from Customer & Product Catalogs',
    tag: 'Invoicing',
    image: '/images/image%20copy%207.png',
    excerpt:
      'Save hours of manual typing by storing customer GSTIN/PAN, addresses, product SKUs, HSN/SAC codes, and tax percentages.',
    details: [
      'Maintain separate billing and shipping addresses along with customer-wise invoice history and outstanding balances.',
      'Selecting a product or service automatically populates rate, unit, HSN/SAC code, and GST percentage.',
      'Supports instant search, filtering, sorting, and pagination across large product catalogs.',
    ],
  },
  {
    id: 'blog-expenses-vendors',
    title: 'Tracking Business Expenses, Vendors & Supporting Bills',
    tag: 'Accounting',
    image: '/images/image%20copy%205.png',
    excerpt:
      'Keep monthly and yearly expense summaries organized by vendor, payment method, and category with attached supporting documents.',
    details: [
      'Record expenses by category, vendor details, payment method, and transaction date.',
      'Attach supporting bills and documents directly inside your company workspace.',
      'View monthly and yearly expense charts right on the live Dashboard.',
    ],
  },
  {
    id: 'blog-security-rbac',
    title: 'Electron Context Isolation, RBAC & Multi-Company Security',
    tag: 'Security',
    image: '/images/image%20copy%204.png',
    excerpt:
      'Protect sensitive financial ledgers with 4 user roles, password hashing, disabled renderer Node integration, and SQLite ORM safety.',
    details: [
      'Supports Super Admin, Company Owner, Admin, and Staff roles with module-level restrictions.',
      'Strict companyId isolation keeps every business workspace completely separated.',
      'Audit logs track logins, invoice edits/deletions, permission updates, and license actions.',
    ],
  },
  {
    id: 'blog-backup-restore',
    title: 'Manual SQLite Backup, Restore & Integrity Checks',
    tag: 'Security',
    image: '/images/image.png',
    excerpt:
      'Safeguard multi-year accounting records with custom backup locations, pre-restore confirmation, and database integrity verification.',
    details: [
      'Choose any local folder or external drive for manual SQLite database backups.',
      'Runs integrity checks and confirmation prompts before restoring to prevent accidental data loss.',
      'Works 100% offline with zero reliance on external cloud servers.',
    ],
  },
  {
    id: 'blog-financial-years',
    title: 'Managing Multiple Financial Years Without Overwriting Data',
    tag: 'Accounting',
    image: '/images/image%20copy%205.png',
    excerpt:
      'Switch between current and previous financial years cleanly to filter invoices and generate year-wise reports.',
    details: [
      'Select active financial year in settings while keeping prior financial years safely preserved.',
      'Filter invoices and reports year-wise without losing or overwriting historical entries.',
      'Ideal for annual audits, tax filing, and multi-year business growth comparisons.',
    ],
  },
];

export const FREE_TRIAL_INFO = {
  intro:
    'Start a free trial or pick a paid plan. You can upgrade, downgrade or renew anytime from the License page.',
  heading: 'Not sure yet? Start a free trial',
  subtext: '7 days free — 1 company, 2 staff, 100 customers. No card required.',
  ctaLabel: 'Start 7-day Free Trial',
};

export const USD_PACKAGES: UsdPackage[] = [
  {
    id: 'starter',
    name: 'Starter',
    description: 'For a single business getting started',
    monthlyPrice: '$9.99',
    monthlySub: 'or $99.99/year',
    yearlyPrice: '$99.99',
    yearlySub: 'Billed yearly · 8.33/mo equivalent',
    limits: {
      companies: '1',
      staff: '2',
      suppliers: '100',
      customers: '500',
      invoices: 'Unlimited',
    },
    features: [
      'Invoice Generation',
      'PDF Invoice Export',
      'Customer Management',
      'Supplier Management',
      'Product Management',
      'Basic Accounting',
      'Basic Reports',
      'Manual Database Backup',
    ],
    ctaLabel: 'Choose Starter',
  },
  {
    id: 'professional',
    name: 'Professional',
    description: 'For growing multi-company businesses',
    monthlyPrice: '$19.99',
    monthlySub: 'or $199.99/year',
    yearlyPrice: '$199.99',
    yearlySub: 'Billed yearly · 16.67/mo equivalent',
    recommended: true,
    limits: {
      companies: '3',
      staff: '10',
      suppliers: '1,000',
      customers: '5,000',
      invoices: 'Unlimited',
    },
    features: [
      'All Starter Features',
      'Advanced Accounting',
      'GST Reports',
      'Advanced Analytics',
      'Excel and PDF Export',
      'Backup and Restore',
      'Multi-Company Management',
      'Advanced Reports',
    ],
    ctaLabel: 'Choose Professional',
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    description: 'For large operations that need it all',
    monthlyPrice: '$39.99',
    monthlySub: 'or $399.99/year',
    yearlyPrice: '$399.99',
    yearlySub: 'Billed yearly · 33.33/mo equivalent',
    limits: {
      companies: '10',
      staff: '30',
      suppliers: 'Unlimited',
      customers: 'Unlimited',
      invoices: 'Unlimited',
    },
    features: [
      'All Professional Features',
      'Complete Accounting System',
      'Advanced Financial Reports',
      'Advanced User Permissions',
      'Multi-Company Management',
      'Priority Support',
      'Complete Backup and Restore',
    ],
    ctaLabel: 'Choose Enterprise',
  },
];
