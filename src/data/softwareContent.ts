import { CLICKBANK_CONFIG } from '../config/clickbank';
import { SITE_INFO } from '../config/release';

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
      'Desktop Software Data: LedgerDesk runs locally on your Windows desktop using offline SQLite storage. Your invoices, customer ledgers, and accounting entries stay on your own device and are never uploaded to external servers.',
      `Customer & Form Information: We only receive personal information that you voluntarily submit through our Affiliate inquiry, Partner, or Contact forms (such as your name, email address, website/channel, and message) or when you email ${SITE_INFO.contactEmail}. We use this information solely to respond to your inquiry or provide product support.`,
      'ClickBank Checkout Information: Paid software orders are processed by ClickBank as the authorized retailer. During checkout, billing, payment, and order confirmation information is collected and processed by ClickBank under ClickBank’s own privacy policy. LedgerDesk does not see or store your full payment card details.',
      'Affiliate Tracking: When you visit LedgerDesk through a ClickBank affiliate link (HopLink), ClickBank may process referral attribution data so the referring affiliate is credited properly upon purchase.',
      'Data Usage & Protection: We do not sell or rent customer contact information to third parties. Submitted inquiries are retained only as needed for support, partner communication, or legal obligations.',
      `Contact Information: For privacy questions or data requests, contact ${SITE_INFO.contactEmail}. For payment/order data handled by ClickBank, visit ${CLICKBANK_CONFIG.orderSupportUrl}.`,
    ],
  },
  cookies: {
    id: 'cookies',
    title: 'Cookies Policy',
    updated: 'December 2026',
    points: [
      'Essential Storage & Cookies: This website uses minimal browser local storage solely to remember your Light/Dark/System theme preference. During checkout on ClickBank’s secure payment pages, ClickBank may use essential cookies required to process orders, prevent fraud, and manage subscriptions.',
      'Analytics Cookies: This website does not currently load third-party analytics or behavioral advertising trackers. If analytics tools are introduced in the future, this policy will be updated to identify them.',
      'Affiliate Tracking Cookies: If you arrive via a ClickBank affiliate link (HopLink), ClickBank may set tracking cookies to accurately attribute referred purchases in accordance with ClickBank’s policies.',
      'User Consent & Controls: Because this site currently uses only essential theme storage without advertising trackers, no ad-consent banner is shown. If non-essential analytics or marketing cookies are added in the future, appropriate user consent controls will be provided where required by law. You can clear or disable cookies anytime in your browser settings, though disabling ClickBank cookies may affect affiliate attribution and checkout functionality.',
      `Questions about this Cookies Policy can be directed to ${SITE_INFO.contactEmail}.`,
    ],
  },
  refund: {
    id: 'refund',
    title: 'Refund Policy',
    updated: 'December 2026',
    points: [
      `Refund Guarantee Period: All paid LedgerDesk software packages (Starter, Professional, and Enterprise — Monthly and Yearly) are covered by a ${CLICKBANK_CONFIG.refundGuaranteeDays}-day money-back guarantee. This period is configured centrally to match ClickBank product settings (30 or 60 days — confirm your exact ClickBank product setting before launch).`,
      'Free Trial First: A 7-day offline free trial is also available so you can install and evaluate LedgerDesk on Windows before purchasing a paid plan.',
      `How to Request a Refund: You can request a refund within ${CLICKBANK_CONFIG.refundGuaranteeDays} days of purchase through ClickBank Order Support at ${CLICKBANK_CONFIG.orderSupportUrl} (using your order receipt email and order number), or by emailing ${SITE_INFO.contactEmail} with your order number and purchase email.`,
      `Product Support vs. Order Support: For technical setup, installation, or license activation help, contact Product Support at ${SITE_INFO.contactEmail}. For billing, receipts, subscription cancellations, or refunds, use ClickBank Order Support at ${CLICKBANK_CONFIG.orderSupportUrl}.`,
      'License Deactivation & Processing: Once a refund is approved and processed by ClickBank back to your original payment method, the associated LedgerDesk license key will be deactivated. Your locally stored SQLite business records on your Windows PC are preserved.',
    ],
  },
  terms: {
    id: 'terms',
    title: 'Terms & Conditions',
    updated: 'December 2026',
    points: [
      `ClickBank Retailer Information: ClickBank is the authorized retailer of paid LedgerDesk products on this site. CLICKBANK® is a registered trademark of Click Sales Inc., a Delaware corporation located at 1444 S. Entertainment Ave., Suite 410 Boise, ID 83709, USA. Charges appear on your bank or credit card statement as ${CLICKBANK_CONFIG.billingDescriptor}.`,
      'Billing & Subscription Terms: Paid LedgerDesk plans (Starter, Professional, and Enterprise) are billed in USD on either a Monthly ($9.99, $19.99, $39.99) or Yearly ($99.99, $199.99, $399.99) cycle, as selected at checkout. Any applicable taxes are calculated by ClickBank during checkout.',
      'Automatic Renewal: Monthly and Yearly subscriptions automatically renew at the end of each billing cycle at the stated plan rate unless canceled prior to renewal.',
      `Cancellation Procedure: You may cancel your subscription at any time before your next billing date through ClickBank Order Support at ${CLICKBANK_CONFIG.orderSupportUrl} or by contacting ${SITE_INFO.contactEmail}.`,
      `Refund Terms: Paid plans are covered by a ${CLICKBANK_CONFIG.refundGuaranteeDays}-day money-back guarantee matching our ClickBank product settings. See our Refund Policy for full instructions.`,
      'Software License & Usage Terms: LedgerDesk is licensed per company workspace or multi-company seat as specified in your selected USD plan. After payment is confirmed, your license key and download instructions are delivered digitally to your purchase email. Unauthorized redistribution, reverse engineering, or bypassing Super Admin license controls is prohibited.',
      'License Deactivation: If an order is refunded, the license key is deactivated upon refund completion. If a subscription is canceled, access remains active through the end of the current paid period and is then deactivated without deleting local SQLite records on your Windows PC.',
      `Data Backups & Support: Users are responsible for maintaining regular local SQLite backups using the built-in Backup & Restore feature. Product Support: ${SITE_INFO.contactEmail} | Order Support: ${CLICKBANK_CONFIG.orderSupportUrl}.`,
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
    image: '/images/ledgerdesk-offline-architecture.jpg',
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
    src: '/images/ledgerdesk-offline-architecture.jpg',
    title: 'Offline Windows Desktop & Local SQLite Architecture',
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
    image: '/images/ledgerdesk-offline-architecture.jpg',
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
    image: '/images/ledgerdesk-offline-architecture.jpg',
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
    yearlySub: 'Billed yearly · $8.33/mo equivalent',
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
    yearlySub: 'Billed yearly · $16.67/mo equivalent',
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
    yearlySub: 'Billed yearly · $33.33/mo equivalent',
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
