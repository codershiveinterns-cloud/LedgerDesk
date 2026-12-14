import { useState } from 'react';
import { Download, Info, Mail, MonitorDown } from 'lucide-react';
import { ModalDialog } from '../ui/ModalDialog';
import { SITE_INFO, type InstallerFile } from '../../config/release';

interface DownloadExeModalProps {
  open: boolean;
  onClose: () => void;
  onNotify: (msg: string, tone?: 'success' | 'info') => void;
}

export function DownloadExeModal({ open, onClose, onNotify }: DownloadExeModalProps) {
  const [checkingId, setCheckingId] = useState<string | null>(null);
  const [missingFile, setMissingFile] = useState<InstallerFile | null>(null);

  async function handleDownload(file: InstallerFile) {
    setCheckingId(file.id);
    setMissingFile(null);
    try {
      const response = await fetch(file.downloadPath, { method: 'HEAD' });
      const contentType = response.headers.get('content-type') || '';
      if (response.ok && !contentType.includes('text/html')) {
        const a = document.createElement('a');
        a.href = file.downloadPath;
        a.download = file.filename;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        onNotify(`Downloading ${file.filename}...`, 'success');
      } else {
        setMissingFile(file);
        onNotify(`Place ${file.filename} inside public/downloads/ to enable download.`, 'info');
      }
    } catch {
      setMissingFile(file);
    } finally {
      setCheckingId(null);
    }
  }

  return (
    <ModalDialog
      open={open}
      onClose={onClose}
      title={`Install ${SITE_INFO.softwareName}`}
      subtitle={`Offline Windows Installer (.exe) • Contact: ${SITE_INFO.contactEmail}`}
      maxWidthClass="max-w-2xl"
    >
      <div className="space-y-4">
        <div
          className="rounded-xl border p-4 flex items-start gap-3 text-xs"
          style={{ backgroundColor: 'var(--brand-soft)', borderColor: 'var(--border-default)' }}
        >
          <MonitorDown className="w-5 h-5 text-indigo-600 dark:text-indigo-400 shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <div className="font-semibold text-sm">{SITE_INFO.softwareName} — Desktop Software</div>
            <p className="mt-0.5" style={{ color: 'var(--text-secondary)' }}>
              {SITE_INFO.offlineNote}. Built with Electron, React, TypeScript, SQLite &amp; Prisma ORM.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {SITE_INFO.installers.map((file) => (
            <div
              key={file.id}
              className="rounded-xl border p-4 flex flex-col justify-between gap-3"
              style={{
                backgroundColor: 'var(--bg-subtle)',
                borderColor: file.primary ? 'var(--brand-primary)' : 'var(--border-default)',
              }}
            >
              <div className="space-y-1.5">
                <div className="text-sm font-semibold">{file.title}</div>
                <div className="text-xs font-mono opacity-80 break-all">{file.filename}</div>
                <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                  {file.description}
                </p>
                <div className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
                  {file.platform}
                </div>
              </div>

              <button
                type="button"
                onClick={() => handleDownload(file)}
                disabled={checkingId === file.id}
                className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white text-xs font-semibold px-4 py-2.5 cursor-pointer"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>{checkingId === file.id ? 'Checking file...' : `Download ${file.filename}`}</span>
              </button>
            </div>
          ))}
        </div>

        {missingFile && (
          <div className="rounded-xl border border-amber-500/40 bg-amber-500/10 p-3.5 text-xs space-y-1">
            <div className="flex items-center gap-2 font-semibold text-amber-800 dark:text-amber-300">
              <Info className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Installer File Setup</span>
            </div>
            <p style={{ color: 'var(--text-secondary)' }}>
              Copy your compiled <code className="font-mono font-semibold">{missingFile.filename}</code> into{' '}
              <code className="font-mono font-semibold">public/downloads/{missingFile.filename}</code> and this button will download it immediately.
            </p>
          </div>
        )}

        <div className="text-xs flex items-center gap-2 pt-1" style={{ color: 'var(--text-secondary)' }}>
          <Mail className="w-3.5 h-3.5 text-indigo-500 shrink-0" aria-hidden="true" />
          <span>
            Support &amp; Licensing:{' '}
            <a href={`mailto:${SITE_INFO.contactEmail}`} className="font-semibold text-indigo-600 dark:text-indigo-400 hover:underline">
              {SITE_INFO.contactEmail}
            </a>
          </span>
        </div>
      </div>
    </ModalDialog>
  );
}
