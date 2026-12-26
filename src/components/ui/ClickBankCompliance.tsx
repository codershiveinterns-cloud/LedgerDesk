import { ExternalLink, Mail, ShieldCheck } from 'lucide-react';
import { CLICKBANK_CONFIG } from '../../config/clickbank';

interface ClickBankComplianceProps {
  showBillingDescriptor?: boolean;
  className?: string;
}

export function ClickBankCompliance({
  showBillingDescriptor = false,
  className = '',
}: ClickBankComplianceProps) {
  return (
    <section
      aria-label="ClickBank Order and Product Support"
      className={`rounded-2xl border p-5 sm:p-6 space-y-4 text-xs leading-relaxed ${className}`}
      style={{
        backgroundColor: 'var(--bg-subtle)',
        borderColor: 'var(--border-default)',
        color: 'var(--text-secondary)',
      }}
    >
      <div
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b"
        style={{ borderColor: 'var(--border-default)' }}
      >
        <div className="inline-flex items-center gap-2 font-semibold text-sm" style={{ color: 'var(--text-primary)' }}>
          <ShieldCheck className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" aria-hidden="true" />
          <span>Support &amp; ClickBank Retail Notice</span>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <a
            href={`mailto:${CLICKBANK_CONFIG.productSupportEmail}`}
            className="inline-flex items-center gap-1.5 font-semibold text-blue-600 dark:text-blue-400 hover:underline"
          >
            <Mail className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>Product Support: {CLICKBANK_CONFIG.productSupportEmail}</span>
          </a>

          <a
            href={CLICKBANK_CONFIG.orderSupportUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-semibold text-blue-600 dark:text-blue-400 hover:underline"
          >
            <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>Order Support: clkbank.com</span>
          </a>
        </div>
      </div>

      {showBillingDescriptor && (
        <p className="font-medium" style={{ color: 'var(--text-primary)' }}>
          Billing Statement Notice: Your charge will appear on your bank or credit card statement as{' '}
          <strong className="font-bold">{CLICKBANK_CONFIG.billingDescriptor}</strong>.
        </p>
      )}

      <p>{CLICKBANK_CONFIG.disclaimerText}</p>
    </section>
  );
}
