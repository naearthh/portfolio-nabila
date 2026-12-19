import { useEffect, useId, useRef } from 'react';
import { ArrowUpRight, FileText, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function CertificateListModal({ certificate, onClose }) {
  const dialogRef = useRef(null);
  const titleId = useId();
  const { lang } = useLanguage();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (certificate && !dialog.open) {
      dialog.showModal();
    } else if (!certificate && dialog.open) {
      dialog.close();
    }
  }, [certificate]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => onClose();
    dialog.addEventListener('close', handleClose);

    const handleBackdropClick = (event) => {
      if ('closedBy' in HTMLDialogElement.prototype) return;
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      const inside =
        rect.top <= event.clientY &&
        event.clientY <= rect.top + rect.height &&
        rect.left <= event.clientX &&
        event.clientX <= rect.left + rect.width;
      if (!inside) {
        dialog.close();
      }
    };

    dialog.addEventListener('click', handleBackdropClick);
    return () => {
      dialog.removeEventListener('close', handleClose);
      dialog.removeEventListener('click', handleBackdropClick);
    };
  }, [onClose]);

  return (
    <dialog
      ref={dialogRef}
      {...{ closedby: 'any' }}
      aria-labelledby={titleId}
      className="m-auto max-h-[85dvh] w-[92vw] max-w-md overflow-hidden rounded-2xl border border-line bg-card p-0 text-ink shadow-2xl sm:max-w-[560px]"
    >
      {certificate && (
        <div className="flex max-h-[85dvh] flex-col">
          <div className="flex items-start justify-between gap-4 border-b border-line bg-card px-6 py-5">
            <div>
              <div className="flex items-center gap-2">
                <span className="rounded-full border border-line bg-bg px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-[0.14em] text-accent">
                  {certificate.issuer}
                </span>
                <span className="text-xs text-muted">
                  {certificate.files.length}{' '}
                  {lang === 'id' ? 'sertifikat modul' : 'module certificates'}
                </span>
              </div>
              <h2
                id={titleId}
                className="editorial-display mt-2.5 text-2xl leading-tight text-ink"
              >
                {typeof certificate.title === 'string'
                  ? certificate.title
                  : certificate.title[lang]}
              </h2>
            </div>

            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              aria-label={lang === 'id' ? 'Tutup daftar sertifikat' : 'Close certificate list'}
              className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-line bg-bg text-ink transition-colors hover:border-accent hover:text-accent"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <ul className="space-y-2 overflow-y-auto p-6">
            {certificate.files.map((file, idx) => (
              <li key={file.path}>
                <a
                  href={encodeURI(file.path)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-3 rounded-xl border border-line bg-bg px-4 py-3 text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent"
                >
                  <span className="flex min-w-0 items-center gap-3">
                    <FileText
                      className="h-4 w-4 shrink-0 text-accent"
                      aria-hidden="true"
                    />
                    <span className="truncate">
                      <span className="mr-2 text-xs font-semibold text-muted">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      {file.label}
                    </span>
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 text-accent transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </dialog>
  );
}
