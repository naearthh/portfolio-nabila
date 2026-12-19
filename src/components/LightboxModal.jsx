import { useEffect, useId, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function LightboxModal({ items = [], activeIndex, onChangeIndex, onClose }) {
  const dialogRef = useRef(null);
  const titleId = useId();
  const { lang } = useLanguage();

  const isOpen = activeIndex !== null && activeIndex >= 0 && activeIndex < items.length;
  const currentItem = isOpen ? items[activeIndex] : null;
  const count = items.length;

  const goPrev = () => {
    if (count <= 1) return;
    onChangeIndex((activeIndex - 1 + count) % count);
  };

  const goNext = () => {
    if (count <= 1) return;
    onChangeIndex((activeIndex + 1) % count);
  };

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => onClose();
    dialog.addEventListener('close', handleClose);

    const handleKeyDown = (event) => {
      if (!isOpen) return;
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        onChangeIndex((activeIndex - 1 + count) % count);
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        onChangeIndex((activeIndex + 1) % count);
      }
    };

    dialog.addEventListener('keydown', handleKeyDown);
    return () => {
      dialog.removeEventListener('close', handleClose);
      dialog.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, activeIndex, count, onChangeIndex, onClose]);

  const handleBackdropClick = (event) => {
    if (event.target === event.currentTarget) {
      dialogRef.current?.close();
    }
  };

  return (
    <dialog
      ref={dialogRef}
      {...{ closedby: 'any' }}
      aria-labelledby={titleId}
      className="m-0 h-dvh max-h-none w-screen max-w-none border-0 bg-black/85 p-0 text-white backdrop-blur-sm"
    >
      {currentItem && (
        <div
          onClick={handleBackdropClick}
          className="relative flex h-full w-full flex-col items-center justify-center p-4 sm:p-8"
        >
          {/* Close Button */}
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            aria-label={lang === 'id' ? 'Tutup tampilan penuh' : 'Close fullscreen view'}
            className="fixed right-4 top-4 z-20 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-black/60 text-white transition-colors hover:border-white hover:bg-black sm:right-6 sm:top-6"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>

          {/* Previous Arrow */}
          {count > 1 && (
            <button
              type="button"
              onClick={goPrev}
              aria-label={lang === 'id' ? 'Sertifikat sebelumnya' : 'Previous certificate'}
              className="fixed left-3 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-black/60 text-white transition-colors hover:border-white hover:bg-black sm:left-6 sm:h-11 sm:w-11"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
          )}

          {/* Next Arrow */}
          {count > 1 && (
            <button
              type="button"
              onClick={goNext}
              aria-label={lang === 'id' ? 'Sertifikat berikutnya' : 'Next certificate'}
              className="fixed right-3 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-black/60 text-white transition-colors hover:border-white hover:bg-black sm:right-6 sm:h-11 sm:w-11"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          )}

          {/* Image + Caption */}
          <figure
            onClick={(e) => e.stopPropagation()}
            className="flex max-w-[90vw] flex-col items-center"
          >
            <img
              src={encodeURI(currentItem.image)}
              alt={currentItem.title[lang]}
              className="max-h-[80vh] max-w-[90vw] rounded-lg object-contain shadow-2xl"
            />
            <figcaption
              id={titleId}
              className="mt-4 text-center text-sm font-medium text-white/95 sm:text-base"
            >
              {currentItem.title[lang]}
              <span className="ml-2.5 text-xs text-white/60">
                {activeIndex + 1} / {count}
              </span>
            </figcaption>
          </figure>
        </div>
      )}
    </dialog>
  );
}
