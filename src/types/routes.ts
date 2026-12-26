export type AppRoute =
  | '/'
  | '/product'
  | '/blog'
  | '/packages'
  | '/affiliate'
  | '/partner'
  | '/contact'
  | '/qa'
  | '/sales'
  | '/thank-you'
  | '/privacy-policy'
  | '/cookies'
  | '/refund-policy'
  | '/terms-and-conditions';

export const ROUTE_TITLES: Record<AppRoute, string> = {
  '/': 'Home | LedgerDesk',
  '/product': 'Product & Features | LedgerDesk',
  '/blog': 'Blog & Guides | LedgerDesk',
  '/packages': 'Packages (USD) | LedgerDesk',
  '/affiliate': 'Affiliate Program | LedgerDesk',
  '/partner': 'Partner Program | LedgerDesk',
  '/contact': 'Contact & Support | LedgerDesk',
  '/qa': 'Q&A — Questions & Answers | LedgerDesk',
  '/sales': 'Get LedgerDesk — Official Sales Page | LedgerDesk',
  '/thank-you': 'Thank You — Download & License Instructions | LedgerDesk',
  '/privacy-policy': 'Privacy Policy | LedgerDesk',
  '/cookies': 'Cookies Policy | LedgerDesk',
  '/refund-policy': 'Refund Policy | LedgerDesk',
  '/terms-and-conditions': 'Terms & Conditions | LedgerDesk',
};

export function normalizeRoute(pathname: string): AppRoute {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (clean === '/thank-you.html') {
    return '/thank-you';
  }
  if (clean === '/sales.html') {
    return '/sales';
  }
  if (clean in ROUTE_TITLES) {
    return clean as AppRoute;
  }
  return '/';
}
