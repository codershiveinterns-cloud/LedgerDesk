import { SITE_INFO } from './release';

export type PlanId = 'starter' | 'professional' | 'enterprise';
export type BillingCycle = 'monthly' | 'yearly';

/**
 * Central ClickBank configuration.
 * Replace the placeholder vendor nickname and item IDs below with your real
 * ClickBank PayLink URLs once your products are approved in ClickBank.
 *
 * Format: https://[ITEM_NUMBER].[VENDOR_NICKNAME].pay.clickbank.net
 */
export const CLICKBANK_CONFIG = {
  vendorNickname: 'YOUR_CLICKBANK_VENDOR',
  orderSupportUrl: 'https://www.clkbank.com',
  productSupportEmail: SITE_INFO.contactEmail,
  billingDescriptor: 'CLKBANK*COM',
  refundGuaranteeDays: 30,
  disclaimerText:
    "ClickBank is the retailer of products on this site. CLICKBANK® is a registered trademark of Click Sales Inc., a Delaware corporation located at 1444 S. Entertainment Ave., Suite 410 Boise, ID 83709, USA and used by permission. ClickBank's role as retailer does not constitute an endorsement, approval or review of these products or any claim, statement or opinion used in promotion of these products.",
  paymentLinks: {
    starter: {
      monthly: 'https://1.YOUR_CLICKBANK_VENDOR.pay.clickbank.net/?plan=starter-monthly',
      yearly: 'https://2.YOUR_CLICKBANK_VENDOR.pay.clickbank.net/?plan=starter-yearly',
    },
    professional: {
      monthly: 'https://3.YOUR_CLICKBANK_VENDOR.pay.clickbank.net/?plan=professional-monthly',
      yearly: 'https://4.YOUR_CLICKBANK_VENDOR.pay.clickbank.net/?plan=professional-yearly',
    },
    enterprise: {
      monthly: 'https://5.YOUR_CLICKBANK_VENDOR.pay.clickbank.net/?plan=enterprise-monthly',
      yearly: 'https://6.YOUR_CLICKBANK_VENDOR.pay.clickbank.net/?plan=enterprise-yearly',
    },
  } as Record<PlanId, Record<BillingCycle, string>>,
} as const;

export function getClickBankCheckoutUrl(planId: PlanId, cycle: BillingCycle): string {
  return CLICKBANK_CONFIG.paymentLinks[planId][cycle];
}
