import { useEffect, useId, useRef } from 'react';
import {
  ArrowUpRight,
  Instagram,
  Linkedin,
  Mail,
  MessageCircle,
  X,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { contactLinks } from '../data/contact';

const ICONS = {
  linkedin: Linkedin,
  whatsapp: MessageCircle,
  email: Mail,
  instagram: Instagram,
};

export function SocialIconRow() {
  return (
    <div className="mt-5 flex items-center gap-2.5">
      {contactLinks.map((item) => {
        const Icon = ICONS[item.id] ?? Mail;
        const isExternal = item.href.startsWith('http');
        return (
          <a
            key={item.id}
            href={item.href}
            target={isExternal ? '_blank' : undefined}
            rel={isExternal ? 'noopener noreferrer' : undefined}
            aria-label={item.label}
            title={`${item.label} — ${item.value}`}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-line bg-card text-ink transition-colors hover:border-accent hover:text-accent"
          >
            <Icon className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
          </a>
        );
      })}
    </div>
  );
}

export default function ConnectModal({ open, onClose }) {
  const dialogRef = useRef(null);
  const titleId = useId();
  const { lang } = useLanguage();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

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
      className="m-auto w-[min(92vw,460px)] overflow-hidden rounded-2xl border border-line bg-card p-0 text-ink shadow-2xl"
    >
      {open && (
        <div>
          <div className="flex items-start justify-between gap-4 border-b border-line px-6 py-5">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent">
                {lang === 'id' ? 'KONTAK LANGSUNG' : 'DIRECT CONTACT'}
              </p>
              <h2
                id={titleId}
                className="editorial-display mt-1.5 text-2xl leading-tight text-ink"
              >
                {lang === 'id' ? 'MARI TERHUBUNG' : "LET'S CONNECT"}
              </h2>
            </div>

            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              aria-label={lang === 'id' ? 'Tutup kontak' : 'Close contact'}
              className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-line bg-bg text-ink transition-colors hover:border-accent hover:text-accent"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <ul className="space-y-2.5 p-6">
            {contactLinks.map((item) => {
              const Icon = ICONS[item.id] ?? Mail;
              const isExternal = item.href.startsWith('http');
              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    target={isExternal ? '_blank' : undefined}
                    rel={isExternal ? 'noopener noreferrer' : undefined}
                    className="group flex items-center justify-between gap-3 rounded-xl border border-line bg-bg px-4 py-3 transition-colors hover:border-accent"
                  >
                    <span className="flex min-w-0 items-center gap-3">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line bg-card text-accent">
                        <Icon className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-xs font-bold uppercase tracking-[0.12em] text-ink group-hover:text-accent">
                          {item.label}
                        </span>
                        <span className="block truncate text-xs text-muted">
                          {item.value}
                        </span>
                      </span>
                    </span>
                    <ArrowUpRight
                      className="h-4 w-4 shrink-0 text-accent transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </dialog>
  );
}
