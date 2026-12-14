import { useCallback, useEffect, useState } from 'react';
import { Download, Mail } from 'lucide-react';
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
import { ContactPage } from './pages/ContactPage';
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
        onOpenDownloadModal={() => setDownloadModalOpen(true)}
      />

      <main id="main-content" tabIndex={-1} className="flex-1 w-full">
        {currentRoute === '/' && (
          <HomePage
            onNavigate={navigate}
            onOpenDownloadModal={() => setDownloadModalOpen(true)}
            onZoomImage={setZoomImage}
          />
        )}
        {currentRoute !== '/' && (
          <div className="w-full px-4 sm:px-8 lg:px-12 py-8 sm:py-10">
            {currentRoute === '/product' && (
              <ProductPage
                onOpenDownloadModal={() => setDownloadModalOpen(true)}
                onZoomImage={setZoomImage}
              />
            )}
            {currentRoute === '/blog' && <BlogPage />}
            {currentRoute === '/packages' && (
              <PackagesPage onSelectPlan={setSelectedPlanLabel} />
            )}
            {currentRoute === '/contact' && (
              <ContactPage
                onNotify={notify}
                onOpenDownloadModal={() => setDownloadModalOpen(true)}
              />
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

      {/* Footer */}
      <footer
        className="border-t py-6 px-4 sm:px-8 lg:px-12 text-xs w-full"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-default)',
          color: 'var(--text-secondary)',
        }}
      >
        <div className="w-full flex flex-col sm:flex-row items-center justify-between gap-4">
          <span>
            © {new Date().getFullYear()} {SITE_INFO.softwareName} • {SITE_INFO.contactEmail}
          </span>
          <nav aria-label="Legal and policies" className="flex flex-wrap items-center justify-center gap-4">
            <a
              href="/privacy-policy"
              onClick={(e) => handleFooterLink(e, '/privacy-policy')}
              className="hover:underline"
            >
              Privacy Policy
            </a>
            <a
              href="/cookies"
              onClick={(e) => handleFooterLink(e, '/cookies')}
              className="hover:underline"
            >
              Cookies
            </a>
            <a
              href="/refund-policy"
              onClick={(e) => handleFooterLink(e, '/refund-policy')}
              className="hover:underline"
            >
              Refund Policy
            </a>
            <a
              href="/terms-and-conditions"
              onClick={(e) => handleFooterLink(e, '/terms-and-conditions')}
              className="hover:underline"
            >
              Terms &amp; Conditions
            </a>
          </nav>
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
                  setDownloadModalOpen(true);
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
