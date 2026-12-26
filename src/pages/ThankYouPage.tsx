import {
  AlertTriangle,
  CheckCircle2,
  CreditCard,
  Download,
  ExternalLink,
  KeyRound,
  Mail,
  ShieldCheck,
} from 'lucide-react';
import { CLICKBANK_CONFIG } from '../config/clickbank';
import { SITE_INFO } from '../config/release';
import type { AppRoute } from '../types/routes';
import { ClickBankCompliance } from '../components/ui/ClickBankCompliance';

interface ThankYouPageProps {
  onNavigate: (route: AppRoute) => void;
  onDownloadNotify: () => void;
}

/**
 * Placeholder purchase verification check.
 * IMPORTANT: Query parameters alone are NOT cryptographic proof of payment.
 * Replace this placeholder with server-side ClickBank Instant Notification Service
 * (INS/IPN) verification before treating an order as verified in production.
 */
function getReceiptPlaceholder(): { hasReceiptParam: boolean; receiptRef: string | null } {
  if (typeof window === 'undefined') {
    return { hasReceiptParam: false, receiptRef: null };
  }
  const params = new URLSearchParams(window.location.search);
  const receipt = params.get('cbreceipt') || params.get('receipt') || params.get('order');
  const trimmed = receipt?.trim() || '';
  return {
    hasReceiptParam: trimmed.length > 0,
    receiptRef: trimmed.length > 0 ? trimmed.slice(0, 64) : null,
  };
}

export function ThankYouPage({ onNavigate, onDownloadNotify }: ThankYouPageProps) {
  const { hasReceiptParam, receiptRef } = getReceiptPlaceholder();

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Purchase Verification Placeholder State */}
      {!hasReceiptParam ? (
        <section
          className="rounded-2xl border p-6 sm:p-8 space-y-4"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'rgba(245, 158, 11, 0.5)',
          }}
        >
          <div className="flex items-start gap-3.5">
            <div className="w-11 h-11 rounded-xl bg-amber-500/15 text-amber-700 dark:text-amber-300 flex items-center justify-center shrink-0">
              <AlertTriangle className="w-6 h-6" aria-hidden="true" />
            </div>
            <div className="space-y-1.5">
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                Order Setup &amp; Download Guide
              </h1>
              <p className="text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                No verified ClickBank purchase reference was detected in this page URL. This page does not confirm a purchase when opened directly—after a completed ClickBank checkout, customers are redirected here with their order receipt for verification (server-side ClickBank INS/IPN verification placeholder pending integration).
              </p>
              <p className="text-xs pt-1" style={{ color: 'var(--text-muted)' }}>
                If you have already completed a purchase, please check your ClickBank receipt email or contact{' '}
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
        </section>
      ) : (
        <section
          className="card-surface rounded-2xl border p-6 sm:p-8 text-center space-y-4"
          style={{ background: 'var(--hero-bg)', borderColor: 'rgba(16, 185, 129, 0.45)' }}
        >
          <div className="w-14 h-14 mx-auto rounded-2xl bg-emerald-600 text-white flex items-center justify-center shadow-sm">
            <CheckCircle2 className="w-8 h-8" aria-hidden="true" />
          </div>
          <div className="space-y-1.5">
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Thank You for Purchasing {SITE_INFO.softwareName}!
            </h1>
            <p className="text-xs sm:text-sm max-w-2xl mx-auto" style={{ color: 'var(--text-secondary)' }}>
              Order Reference Received: <strong>{receiptRef}</strong>. Your order confirmation and official receipt are issued by ClickBank. Follow the steps below to download, install, and activate {SITE_INFO.softwareName}.
            </p>
            <p className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
              Note: Automatic server-side receipt verification (ClickBank INS/IPN) is a placeholder awaiting production integration.
            </p>
          </div>
        </section>
      )}

      {/* Billing Statement Notice */}
      <section
        className="rounded-xl border p-4 sm:p-5 flex items-start gap-3.5 text-xs sm:text-sm"
        style={{
          backgroundColor: 'var(--bg-band-blue)',
          borderColor: 'var(--border-default)',
        }}
      >
        <CreditCard className="w-5 h-5 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" aria-hidden="true" />
        <div className="space-y-1">
          <div className="font-bold">Important Billing Statement Notice</div>
          <p style={{ color: 'var(--text-secondary)' }}>
            For completed orders processed through ClickBank, the charge appears on your bank or credit card statement as{' '}
            <strong className="font-bold" style={{ color: 'var(--text-primary)' }}>
              {CLICKBANK_CONFIG.billingDescriptor}
            </strong>
            . Please keep your ClickBank order receipt email for your records.
          </p>
        </div>
      </section>

      {/* Step 1: Download Software */}
      <section
        className="card-surface rounded-2xl border p-6 space-y-4"
        style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-default)' }}
      >
        <div className="flex items-center gap-2.5">
          <span className="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-blue-600 text-white text-xs font-bold">
            1
          </span>
          <h2 className="text-lg font-bold">Download &amp; Install {SITE_INFO.softwareName} for Windows</h2>
        </div>

        <ol className="list-decimal list-inside space-y-2 text-xs sm:text-sm" style={{ color: 'var(--text-secondary)' }}>
          <li>
            Click the button below to download <strong>{SITE_INFO.exeFilename}</strong> ({SITE_INFO.releaseVersion}) for Windows 10 / 11 (64-bit).
          </li>
          <li>Run the downloaded installer and follow the on-screen setup instructions.</li>
          <li>Launch <strong>{SITE_INFO.softwareName}</strong> from your Desktop shortcut or Start Menu.</li>
        </ol>

        <div className="pt-1">
          <a
            href={SITE_INFO.directExeUrl}
            download={SITE_INFO.exeFilename}
            rel="noopener noreferrer"
            onClick={onDownloadNotify}
            className="inline-flex items-center gap-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-5 py-3 shadow-xs transition-colors"
          >
            <Download className="w-4 h-4" aria-hidden="true" />
            <span>Download {SITE_INFO.exeFilename} ({SITE_INFO.releaseVersion})</span>
          </a>
        </div>
      </section>

      {/* Step 2: License Key Activation */}
      <section
        className="card-surface rounded-2xl border p-6 space-y-4"
        style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-default)' }}
      >
        <div className="flex items-center gap-2.5">
          <span className="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-blue-600 text-white text-xs font-bold">
            2
          </span>
          <h2 className="text-lg font-bold">License Key Delivery &amp; Activation</h2>
        </div>

        <ul className="space-y-2.5 text-xs sm:text-sm" style={{ color: 'var(--text-secondary)' }}>
          <li className="flex items-start gap-2.5">
            <KeyRound className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" aria-hidden="true" />
            <span>
              <strong>Receiving Your Key:</strong> Once payment is verified on ClickBank, your {SITE_INFO.softwareName} license key is delivered digitally to the email address used at checkout. Please check Inbox, Spam, and Promotions folders.
            </span>
          </li>
          <li className="flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" aria-hidden="true" />
            <span>
              <strong>Activating Your License:</strong> Open {SITE_INFO.softwareName}, go to the <strong>License</strong> section inside the app, enter your License Key, and activate.
            </span>
          </li>
          <li className="flex items-start gap-2.5">
            <ShieldCheck className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" aria-hidden="true" />
            <span>
              <strong>Getting Started:</strong> Create your company profile (logo, GSTIN/PAN, bank details, invoice prefix, financial year), add customers &amp; products/services, and start generating offline GST invoices and reports.
            </span>
          </li>
        </ul>

        <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
          Need license key help? Email{' '}
          <a
            href={`mailto:${SITE_INFO.contactEmail}?subject=${encodeURIComponent('LedgerDesk License Key Assistance')}`}
            className="text-blue-600 dark:text-blue-400 font-semibold hover:underline"
          >
            {SITE_INFO.contactEmail}
          </a>{' '}
          with your ClickBank order number.
        </p>
      </section>

      {/* Refund & Cancellation Policy Links */}
      <section
        className="card-surface rounded-xl border p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs sm:text-sm"
        style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-default)' }}
      >
        <div className="space-y-1">
          <div className="font-bold">Refund &amp; Cancellation Policies</div>
          <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
            Covered by our {CLICKBANK_CONFIG.refundGuaranteeDays}-day money-back guarantee. Review license deactivation and cancellation details anytime:
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3 shrink-0 text-xs font-semibold">
          <a
            href="/refund-policy"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/refund-policy');
            }}
            className="rounded-lg border px-3.5 py-2 hover:bg-slate-500/10 text-blue-600 dark:text-blue-400"
            style={{ borderColor: 'var(--border-strong)' }}
          >
            Refund Policy
          </a>
          <a
            href="/terms-and-conditions"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/terms-and-conditions');
            }}
            className="rounded-lg border px-3.5 py-2 hover:bg-slate-500/10 text-blue-600 dark:text-blue-400"
            style={{ borderColor: 'var(--border-strong)' }}
          >
            Terms &amp; Cancellation
          </a>
        </div>
      </section>

      {/* Support Contacts */}
      <section className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <a
          href={`mailto:${CLICKBANK_CONFIG.productSupportEmail}`}
          className="card-surface rounded-xl border p-5 flex items-start gap-3.5 hover:border-blue-500/50 transition-colors"
          style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-default)' }}
        >
          <div className="p-2.5 rounded-lg bg-blue-600/10 text-blue-600 dark:text-blue-400 shrink-0">
            <Mail className="w-5 h-5" aria-hidden="true" />
          </div>
          <div className="space-y-1 text-xs">
            <div className="text-sm font-bold">Product Support</div>
            <p style={{ color: 'var(--text-secondary)' }}>
              For installation, license activation, or technical software questions:
            </p>
            <div className="font-semibold text-blue-600 dark:text-blue-400">
              {CLICKBANK_CONFIG.productSupportEmail}
            </div>
          </div>
        </a>

        <a
          href={CLICKBANK_CONFIG.orderSupportUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="card-surface rounded-xl border p-5 flex items-start gap-3.5 hover:border-blue-500/50 transition-colors"
          style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-default)' }}
        >
          <div className="p-2.5 rounded-lg bg-emerald-500/12 text-emerald-600 dark:text-emerald-400 shrink-0">
            <ExternalLink className="w-5 h-5" aria-hidden="true" />
          </div>
          <div className="space-y-1 text-xs">
            <div className="text-sm font-bold">Order Support (ClickBank)</div>
            <p style={{ color: 'var(--text-secondary)' }}>
              For billing inquiries, receipts, subscription cancellations, or refunds:
            </p>
            <div className="font-semibold text-blue-600 dark:text-blue-400">
              {CLICKBANK_CONFIG.orderSupportUrl}
            </div>
          </div>
        </a>
      </section>

      {/* Official ClickBank Disclaimer */}
      <ClickBankCompliance showBillingDescriptor />
    </div>
  );
}
