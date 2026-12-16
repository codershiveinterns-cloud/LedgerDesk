import { useState } from 'react';
import { BarChart3, Download, Menu, Moon, Sun, X } from 'lucide-react';
import { SITE_INFO } from '../../config/release';
import type { AppRoute } from '../../types/routes';

export type ThemePreference = 'system' | 'light' | 'dark';

interface NavbarProps {
  currentRoute: AppRoute;
  onNavigate: (route: AppRoute) => void;
  theme: ThemePreference;
  onChangeTheme: (t: ThemePreference) => void;
  onDownloadNotify: () => void;
}

const NAV_LINKS: { route: AppRoute; label: string }[] = [
  { route: '/', label: 'Home' },
  { route: '/product', label: 'Product' },
  { route: '/blog', label: 'Blog' },
  { route: '/packages', label: 'Packages' },
  { route: '/affiliate', label: 'Affiliate' },
  { route: '/partner', label: 'Partner' },
  { route: '/contact', label: 'Contact' },
];

export function Navbar({
  currentRoute,
  onNavigate,
  theme,
  onChangeTheme,
  onDownloadNotify,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  function handleLinkClick(e: React.MouseEvent<HTMLAnchorElement>, route: AppRoute) {
    e.preventDefault();
    onNavigate(route);
    setMobileOpen(false);
  }

  return (
    <header
      className="sticky top-0 z-40 border-b backdrop-blur-md"
      style={{
        backgroundColor: 'color-mix(in oklab, var(--bg-surface) 92%, transparent)',
        borderColor: 'var(--border-default)',
      }}
    >
      <div className="w-full px-4 sm:px-8 lg:px-12 h-16 flex items-center justify-between gap-4">
        {/* Brand */}
        <a
          href="/"
          onClick={(e) => handleLinkClick(e, '/')}
          className="flex items-center gap-2.5 shrink-0"
        >
          <div className="w-9 h-9 rounded-lg bg-blue-600 flex items-center justify-center text-white shadow-xs">
            <BarChart3 className="w-5 h-5" aria-hidden="true" />
          </div>
          <span className="font-bold text-sm sm:text-base tracking-tight">
            {SITE_INFO.softwareName}
          </span>
        </a>

        {/* Desktop Nav Links */}
        <nav aria-label="Primary" className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map((link) => {
            const active = currentRoute === link.route;
            return (
              <a
                key={link.route}
                href={link.route}
                onClick={(e) => handleLinkClick(e, link.route)}
                aria-current={active ? 'page' : undefined}
                className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors ${
                  active
                    ? 'bg-blue-600/10 text-blue-600 dark:text-blue-400 font-semibold'
                    : 'hover:bg-slate-500/10'
                }`}
                style={!active ? { color: 'var(--text-secondary)' } : undefined}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Top-Right Actions: Theme + Download Now */}
        <div className="flex items-center gap-2.5">
          <div
            role="group"
            aria-label="Color theme"
            className="hidden sm:inline-flex items-center rounded-lg border p-0.5"
            style={{
              backgroundColor: 'var(--bg-subtle)',
              borderColor: 'var(--border-default)',
            }}
          >
            {(
              [
                { id: 'light', icon: Sun, label: 'Light theme' },
                { id: 'dark', icon: Moon, label: 'Dark theme' },
              ] as const
            ).map(({ id, icon: Icon, label }) => {
              const resolvedActive =
                theme === id ||
                (theme === 'system' &&
                  typeof window !== 'undefined' &&
                  (window.matchMedia?.('(prefers-color-scheme: dark)').matches
                    ? id === 'dark'
                    : id === 'light'));
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => onChangeTheme(id)}
                  aria-label={label}
                  aria-pressed={resolvedActive}
                  className={`p-1.5 rounded-md transition-all cursor-pointer ${
                    resolvedActive
                      ? 'bg-blue-600 text-white hover:bg-blue-500 hover:brightness-110 shadow-xs'
                      : 'text-slate-500 hover:bg-white hover:text-blue-600 hover:brightness-110 dark:text-slate-400 dark:hover:bg-slate-700 dark:hover:text-white'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              );
            })}
          </div>

          <a
            href={SITE_INFO.directExeUrl}
            download={SITE_INFO.exeFilename}
            rel="noopener noreferrer"
            onClick={onDownloadNotify}
            className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-semibold px-3.5 py-2 shadow-xs transition-colors"
          >
            <Download className="w-4 h-4" aria-hidden="true" />
            <span>Download Now</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="md:hidden p-2 rounded-lg border hover:bg-slate-500/10 cursor-pointer"
            style={{ borderColor: 'var(--border-default)' }}
          >
            {mobileOpen ? (
              <X className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Menu className="w-4 h-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Nav Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t px-4 py-3 space-y-1"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-default)',
          }}
        >
          {NAV_LINKS.map((link) => {
            const active = currentRoute === link.route;
            return (
              <a
                key={link.route}
                href={link.route}
                onClick={(e) => handleLinkClick(e, link.route)}
                aria-current={active ? 'page' : undefined}
                className={`block px-3 py-2 rounded-lg text-sm font-medium ${
                  active
                    ? 'bg-blue-600/10 text-blue-600 dark:text-blue-400 font-semibold'
                    : 'hover:bg-slate-500/10'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>
      )}
    </header>
  );
}
