import { useEffect, useRef, type ReactNode } from 'react';
import { X } from 'lucide-react';

interface ModalDialogProps {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  children: ReactNode;
  maxWidthClass?: string;
}

export function ModalDialog({
  open,
  onClose,
  title,
  subtitle,
  children,
  maxWidthClass = 'max-w-3xl',
}: ModalDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const el = dialogRef.current;
    if (!el) return;
    if (open && !el.open) {
      el.showModal();
    } else if (!open && el.open) {
      el.close();
    }
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="modal-dialog-title"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        const el = dialogRef.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const outside =
          e.clientX < rect.left ||
          e.clientX > rect.right ||
          e.clientY < rect.top ||
          e.clientY > rect.bottom;
        if (outside) onClose();
      }}
      className={`w-full ${maxWidthClass}`}
    >
      <div className="flex flex-col max-h-[88dvh]">
        <div
          className="flex items-start justify-between gap-4 px-6 py-4 border-b"
          style={{ borderColor: 'var(--border-default)' }}
        >
          <div>
            <h1 id="modal-dialog-title" className="text-lg font-semibold leading-tight">
              {title}
            </h1>
            {subtitle && (
              <p className="text-xs mt-1" style={{ color: 'var(--text-secondary)' }}>
                {subtitle}
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            autoFocus
            className="inline-flex items-center justify-center rounded-lg p-2 transition-colors hover:bg-slate-500/10 cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
        <div className="p-6 overflow-y-auto">{children}</div>
      </div>
    </dialog>
  );
}
