import { Download, Mail, MonitorDown } from 'lucide-react';
import { ModalDialog } from '../ui/ModalDialog';
import { SITE_INFO } from '../../config/release';

interface DownloadExeModalProps {
  open: boolean;
  onClose: () => void;
  onNotify: (msg: string, tone?: 'success' | 'info') => void;
}

export function DownloadExeModal({ open, onClose, onNotify }: DownloadExeModalProps) {
  return (
    <ModalDialog
      open={open}
      onClose={onClose}
      title={`Download ${SITE_INFO.softwareName} (${SITE_INFO.releaseVersion})`}
      subtitle={`Offline Windows Installer (.exe) • Contact: ${SITE_INFO.contactEmail}`}
      maxWidthClass="max-w-lg"
    >
      <div className="space-y-4">
        <div
          className="rounded-xl border p-4 flex items-start gap-3 text-xs"
          style={{ backgroundColor: 'var(--brand-soft)', borderColor: 'var(--border-default)' }}
        >
          <MonitorDown className="w-5 h-5 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <div className="font-semibold text-sm">{SITE_INFO.softwareName} — Desktop Software</div>
            <p className="mt-0.5" style={{ color: 'var(--text-secondary)' }}>
              {SITE_INFO.offlineNote}. Built with Electron, React, TypeScript, SQLite &amp; Prisma ORM.
            </p>
          </div>
        </div>

        {SITE_INFO.installers.map((file) => (
          <div
            key={file.id}
            className="rounded-xl border p-4 flex flex-col justify-between gap-3"
            style={{
              backgroundColor: 'var(--bg-subtle)',
              borderColor: 'var(--brand-primary)',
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

            <a
              href={file.downloadPath}
              rel="noopener noreferrer"
              onClick={() => onNotify(`Downloading ${file.filename}...`, 'success')}
              className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold px-4 py-2.5"
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              <span>Download {file.filename}</span>
            </a>
          </div>
        ))}

        <div className="text-xs flex items-center gap-2 pt-1" style={{ color: 'var(--text-secondary)' }}>
          <Mail className="w-3.5 h-3.5 text-blue-500 shrink-0" aria-hidden="true" />
          <span>
            Support &amp; Licensing:{' '}
            <a href={`mailto:${SITE_INFO.contactEmail}`} className="font-semibold text-blue-600 dark:text-blue-400 hover:underline">
              {SITE_INFO.contactEmail}
            </a>
          </span>
        </div>
      </div>
    </ModalDialog>
  );
}
