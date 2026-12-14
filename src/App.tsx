import { useCallback, useEffect, useState } from 'react';
import { BarChart3, Download, HelpCircle, Mail } from 'lucide-react';
import { SITE_INFO } from './config/release';
import { LEGAL_DOCS } from './data/softwareContent';
import { normalizeRoute, ROUTE_TITLES, type AppRoute } from './types/routes';
import { Navbar, type ThemePreference } from './components/layout/Navbar';
import { DownloadExeModal } from './components/modals/DownloadExeModal';
import { ModalDialog } from './components/ui/ModalDialog';
import { ToastRegion, type ToastItem } from './components/ui/ToastRegion';
import { HomePage } from './pages/HomePage';
import { ProductPage } from './pages/ProductPage';
import { BlogPage } from './pages/BlogPage';
import { PackagesPage } from './pages/PackagesPage';
import { AffiliatePage } from './pages/AffiliatePage';
import { PartnerPage } from './pages/PartnerPage';
import { ContactPage } from './pages/ContactPage';
import { QaPage } from './pages/QaPage';
import { LegalPage } from './pages/LegalPage';

const STORAGE_THEME_KEY = 'ledgerdesk-color-scheme';

function getInitialTheme(): ThemePreference {
  try {
    const val = localStorage.getItem(STORAGE_THEME_KEY);
    if (val === 'light' || val === 'dark') return val;
  } catch {
    // ignore storage errors
  }
  return 'system';
}

export function App() {
  const [currentRoute, setCurrentRoute] = useState<AppRoute>(() =>
    normalizeRoute(window.location.pathname)
  );
  const [theme, setTheme] = useState<ThemePreference>(getInitialTheme);
  const [downloadModalOpen, setDownloadModalOpen] = useState(false);
  const [selectedPlanLabel, setSelectedPlanLabel] = useState<string | null>(null);
  const [zoomImage, setZoomImage] = useState<{ src: string; title: string } | null>(null);
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const notify = useCallback((message: string, tone: 'success' | 'info' = 'success') => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev.slice(-2), { id, message, tone }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4500);
  }, []);

  const handleDownloadNow = useCallback(() => {
    const link = document.createElement('a');
    link.href = SITE_INFO.directExeUrl;
    link.setAttribute('download', SITE_INFO.exeFilename);
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    notify(`Downloading ${SITE_INFO.exeFilename} (${SITE_INFO.releaseVersion})...`, 'success');
  }, [notify]);

  const navigate = useCallback((route: AppRoute) => {
    if (window.location.pathname !== route) {
      window.history.pushState({}, '', route);
    }
    setCurrentRoute(route);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  useEffect(() => {
    document.title = ROUTE_TITLES[currentRoute];
  }, [currentRoute]);

  useEffect(() => {
    const onPopState = () => {
      setCurrentRoute(normalizeRoute(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    const meta = document.querySelector('meta[name="color-scheme"]');
    if (meta) {
      meta.setAttribute('content', theme === 'system' ? 'light dark' : theme);
    }
    try {
      if (theme === 'system') {
        localStorage.removeItem(STORAGE_THEME_KEY);
      } else {
        localStorage.setItem(STORAGE_THEME_KEY, theme);
      }
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_THEME_KEY) {
        setTheme(e.newValue === 'light' || e.newValue === 'dark' ? e.newValue : 'system');
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  function handleFooterLink(e: React.MouseEvent<HTMLAnchorElement>, route: AppRoute) {
    e.preventDefault();
    navigate(route);
  }

  return (
    <div className="min-h-dvh flex flex-col" style={{ backgroundColor: 'var(--bg-canvas)' }}>
      <a href="#main-content" className="skip-link visually-hidden">
        Skip to main content
      </a>

      <Navbar
        currentRoute={currentRoute}
        onNavigate={navigate}
        theme={theme}
        onChangeTheme={setTheme}
        onOpenDownloadModal={handleDownloadNow}
      />

      <main id="main-content" tabIndex={-1} className="flex-1 w-full">
        {currentRoute === '/' && (
          <HomePage
            onNavigate={navigate}
            onOpenDownloadModal={handleDownloadNow}
            onZoomImage={setZoomImage}
          />
        )}
        {currentRoute !== '/' && (
          <div className="w-full px-4 sm:px-8 lg:px-12 py-8 sm:py-10">
            {currentRoute === '/product' && (
              <ProductPage
                onOpenDownloadModal={handleDownloadNow}
                onZoomImage={setZoomImage}
              />
            )}
            {currentRoute === '/blog' && <BlogPage />}
            {currentRoute === '/packages' && (
              <PackagesPage onSelectPlan={setSelectedPlanLabel} />
            )}
            {currentRoute === '/affiliate' && (
              <AffiliatePage
                onNotify={notify}
                onOpenDownloadModal={handleDownloadNow}
              />
            )}
            {currentRoute === '/partner' && (
              <PartnerPage
                onNotify={notify}
                onOpenDownloadModal={handleDownloadNow}
              />
            )}
            {currentRoute === '/contact' && (
              <ContactPage
                onNotify={notify}
                onOpenDownloadModal={handleDownloadNow}
              />
            )}
            {currentRoute === '/qa' && (
              <QaPage onOpenDownloadModal={handleDownloadNow} />
            )}
            {currentRoute === '/privacy-policy' && (
              <LegalPage doc={LEGAL_DOCS.privacy} onNavigate={navigate} />
            )}
            {currentRoute === '/cookies' && (
              <LegalPage doc={LEGAL_DOCS.cookies} onNavigate={navigate} />
            )}
            {currentRoute === '/refund-policy' && (
              <LegalPage doc={LEGAL_DOCS.refund} onNavigate={navigate} />
            )}
            {currentRoute === '/terms-and-conditions' && (
              <LegalPage doc={LEGAL_DOCS.terms} onNavigate={navigate} />
            )}
          </div>
        )}
      </main>

      {/* Expanded Multi-Column Professional Footer */}
      <footer className="w-full bg-slate-900 text-slate-300 border-t border-slate-800 px-4 sm:px-8 lg:px-12 pt-12 pb-8">
        <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 pb-10 border-b border-slate-800">
          {/* Col 1: Brand & Download */}
          <div className="lg:col-span-4 space-y-4">
            <a
              href="/"
              onClick={(e) => handleFooterLink(e, '/')}
              className="inline-flex items-center gap-2.5 text-white font-bold text-base"
            >
              <div className="w-9 h-9 rounded-lg bg-blue-600 flex items-center justify-center text-white">
                <BarChart3 className="w-5 h-5" aria-hidden="true" />
              </div>
              <span>{SITE_INFO.softwareName}</span>
            </a>
            <p className="text-xs leading-relaxed text-slate-400 max-w-sm">
              {SITE_INFO.subtitle}. Built with Electron, React, TypeScript, Node.js, SQLite &amp; Prisma ORM for reliable offline accounting on Windows.
            </p>
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <button
                type="button"
                onClick={handleDownloadNow}
                className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold px-4 py-2.5 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Download Now (.exe)</span>
              </button>
              <button
                type="button"
                onClick={() => navigate('/qa')}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 hover:bg-slate-800 text-slate-200 text-xs font-semibold px-3.5 py-2.5 cursor-pointer"
              >
                <HelpCircle className="w-3.5 h-3.5 text-blue-400" aria-hidden="true" />
                <span>Q&amp;A</span>
              </button>
            </div>
          </div>

          {/* Col 2: Product & Pages */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white">Software</h3>
            <ul className="space-y-2 text-xs">
              <li><a href="/" onClick={(e) => handleFooterLink(e, '/')} className="hover:text-white">Home</a></li>
              <li><a href="/product" onClick={(e) => handleFooterLink(e, '/product')} className="hover:text-white">Product</a></li>
              <li><a href="/packages" onClick={(e) => handleFooterLink(e, '/packages')} className="hover:text-white">Packages (USD)</a></li>
              <li><a href="/blog" onClick={(e) => handleFooterLink(e, '/blog')} className="hover:text-white">Blog &amp; Guides</a></li>
            </ul>
          </div>

          {/* Col 3: Programs & Support */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white">
              Programs &amp; Support
            </h3>
            <ul className="space-y-2 text-xs">
              <li><a href="/affiliate" onClick={(e) => handleFooterLink(e, '/affiliate')} className="hover:text-white">Affiliate Program</a></li>
              <li><a href="/partner" onClick={(e) => handleFooterLink(e, '/partner')} className="hover:text-white">Partner Program</a></li>
              <li><a href="/qa" onClick={(e) => handleFooterLink(e, '/qa')} className="hover:text-white font-semibold text-blue-400">Q&amp;A (Questions &amp; Answers)</a></li>
              <li><a href="/contact" onClick={(e) => handleFooterLink(e, '/contact')} className="hover:text-white">Contact Support</a></li>
            </ul>
          </div>

          {/* Col 4: Legal & Contact */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white">
              Legal &amp; Contact
            </h3>
            <ul className="space-y-2 text-xs">
              <li><a href="/privacy-policy" onClick={(e) => handleFooterLink(e, '/privacy-policy')} className="hover:text-white">Privacy Policy</a></li>
              <li><a href="/cookies" onClick={(e) => handleFooterLink(e, '/cookies')} className="hover:text-white">Cookies</a></li>
              <li><a href="/refund-policy" onClick={(e) => handleFooterLink(e, '/refund-policy')} className="hover:text-white">Refund Policy</a></li>
              <li><a href="/terms-and-conditions" onClick={(e) => handleFooterLink(e, '/terms-and-conditions')} className="hover:text-white">Terms &amp; Conditions</a></li>
            </ul>
            <a
              href={`mailto:${SITE_INFO.contactEmail}`}
              className="inline-flex items-center gap-1.5 text-xs text-blue-400 hover:underline pt-1"
            >
              <Mail className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{SITE_INFO.contactEmail}</span>
            </a>
          </div>
        </div>

        <div className="w-full pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
          <span>
            © {new Date().getFullYear()} {SITE_INFO.softwareName}. All rights reserved.
          </span>
          <span>{SITE_INFO.platforms}</span>
        </div>
      </footer>

      {/* Image Zoom Dialog */}
      <ModalDialog
        open={Boolean(zoomImage)}
        onClose={() => setZoomImage(null)}
        title={zoomImage?.title ?? 'Preview'}
        maxWidthClass="max-w-4xl"
      >
        {zoomImage && (
          <div className="bg-white rounded-xl p-3 border" style={{ borderColor: 'var(--border-default)' }}>
            <img
              src={zoomImage.src}
              alt={zoomImage.title}
              className="w-full max-h-[70dvh] object-contain mx-auto rounded"
            />
          </div>
        )}
      </ModalDialog>

      {/* Plan / Free Trial Action Dialog */}
      <ModalDialog
        open={Boolean(selectedPlanLabel)}
        onClose={() => setSelectedPlanLabel(null)}
        title={selectedPlanLabel ?? 'Plan Selection'}
        subtitle={`Install ${SITE_INFO.softwareName} (.exe) or contact ${SITE_INFO.contactEmail} to activate`}
        maxWidthClass="max-w-lg"
      >
        {selectedPlanLabel && (
          <div className="space-y-4 text-xs sm:text-sm">
            <div
              className="rounded-xl border p-4 space-y-1.5"
              style={{ backgroundColor: 'var(--bg-subtle)', borderColor: 'var(--border-default)' }}
            >
              <div className="font-semibold">Selected Option: {selectedPlanLabel}</div>
              <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                Install the Windows desktop software (.exe) to start your 7-day free trial immediately, or email{' '}
                <a
                  href={`mailto:${SITE_INFO.contactEmail}?subject=${encodeURIComponent(`License Request: ${selectedPlanLabel}`)}`}
                  className="font-semibold text-blue-600 dark:text-blue-400 hover:underline"
                >
                  {SITE_INFO.contactEmail}
                </a>{' '}
                for license activation.
              </p>
            </div>
            <div className="flex flex-wrap justify-end gap-2">
              <a
                href={`mailto:${SITE_INFO.contactEmail}?subject=${encodeURIComponent(`License Request: ${selectedPlanLabel}`)}`}
                className="inline-flex items-center gap-1.5 rounded-lg border px-4 py-2.5 text-xs font-semibold hover:bg-slate-500/10"
                style={{ borderColor: 'var(--border-strong)' }}
              >
                <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Email {SITE_INFO.contactEmail}</span>
              </a>
              <button
                type="button"
                onClick={() => {
                  setSelectedPlanLabel(null);
                  handleDownloadNow();
                }}
                className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 text-xs font-semibold cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Download Now (.exe)</span>
              </button>
            </div>
          </div>
        )}
      </ModalDialog>

      <DownloadExeModal
        open={downloadModalOpen}
        onClose={() => setDownloadModalOpen(false)}
        onNotify={notify}
      />

      <ToastRegion
        toasts={toasts}
        onDismiss={(id) => setToasts((prev) => prev.filter((t) => t.id !== id))}
      />
    </div>
  );
}

export default App;
