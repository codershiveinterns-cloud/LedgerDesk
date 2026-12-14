export type AppRoute =
  | '/'
  | '/product'
  | '/blog'
  | '/packages'
  | '/contact'
  | '/privacy-policy'
  | '/cookies'
  | '/refund-policy'
  | '/terms-and-conditions';

export const ROUTE_TITLES: Record<AppRoute, string> = {
  '/': 'Home | LedgerDesk',
  '/product': 'Product & Features | LedgerDesk',
  '/blog': 'Blog & Guides | LedgerDesk',
  '/packages': 'Packages (USD) | LedgerDesk',
  '/contact': 'Contact & Support | LedgerDesk',
  '/privacy-policy': 'Privacy Policy | LedgerDesk',
  '/cookies': 'Cookies Policy | LedgerDesk',
  '/refund-policy': 'Refund Policy | LedgerDesk',
  '/terms-and-conditions': 'Terms & Conditions | LedgerDesk',
};

export function normalizeRoute(pathname: string): AppRoute {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (clean in ROUTE_TITLES) {
    return clean as AppRoute;
  }
  return '/';
}
