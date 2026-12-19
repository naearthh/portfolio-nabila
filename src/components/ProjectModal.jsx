import { useEffect, useId, useRef } from 'react';
import { ArrowUpRight, Github, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function ProjectModal({ project, onClose }) {
  const dialogRef = useRef(null);
  const titleId = useId();
  const { lang, t } = useLanguage();
  const copy = t.pages.analytics.projectsSection;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (project && !dialog.open) {
      dialog.showModal();
    } else if (!project && dialog.open) {
      dialog.close();
    }
  }, [project]);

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
      className="m-auto max-h-[90dvh] w-[92vw] max-w-md overflow-y-auto rounded-2xl border border-line bg-card p-0 text-ink shadow-2xl sm:max-w-[780px]"
    >
      {project && (
        <div>
          {/* Editorial Case Study Header */}
          <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-line bg-card/95 px-6 py-5 backdrop-blur-sm sm:px-8">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent-soft px-3 py-0.5 text-[11px] font-bold uppercase tracking-[0.16em] text-accent">
                <span>
                  {copy.casePrefix} {project.indexLabel}
                </span>
                <span aria-hidden="true">·</span>
                <span>{project.categoryLabel[lang]}</span>
              </div>
              <h2
                id={titleId}
                className="editorial-display mt-2.5 text-2xl leading-tight text-ink sm:text-3xl"
              >
                {project.title[lang]}
              </h2>
            </div>

            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              aria-label={copy.modal.close}
              className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-line bg-bg text-ink transition-colors hover:border-accent hover:text-accent"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="space-y-6 px-6 py-6 sm:px-8 sm:py-7">
            {project.image ? (
              <div className="overflow-hidden rounded-xl border border-line bg-bg">
                <img
                  src={project.image}
                  alt={project.title[lang]}
                  className="max-h-72 w-full object-cover object-top"
                />
              </div>
            ) : (
              project.previewStats && (
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {project.previewStats.map((stat) => {
                    const statLabel =
                      typeof stat.label === 'string' ? stat.label : stat.label[lang];
                    return (
                      <div
                        key={statLabel}
                        className="rounded-xl border border-line bg-bg px-4 py-3.5 text-center"
                      >
                        <p className="editorial-display text-2xl text-accent">
                          {stat.value}
                        </p>
                        <p className="mt-1 text-[11px] font-medium uppercase tracking-wider text-muted">
                          {statLabel}
                        </p>
                      </div>
                    );
                  })}
                </div>
              )
            )}

            <div className="flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-line bg-bg px-3 py-1 text-xs font-medium text-ink"
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* Challenge & Approach */}
            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-xl border border-line bg-bg p-5">
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-accent">
                  {copy.modal.challenge}
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-muted">
                  {project.challenge[lang]}
                </p>
              </div>

              <div className="rounded-xl border border-line bg-bg p-5">
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-accent">
                  {copy.modal.approach}
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-muted">
                  {project.approach[lang]}
                </p>
              </div>
            </div>

            {/* Editorial Result Banner */}
            <div className="rounded-2xl border border-accent/40 bg-accent-soft p-5">
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-accent">
                {copy.modal.result}
              </p>
              <p className="mt-2 text-sm font-medium leading-relaxed text-ink">
                {project.result[lang]}
              </p>
            </div>

            {project.highlights?.[lang]?.length > 0 && (
              <div>
                <h3 className="text-[11px] font-bold uppercase tracking-[0.16em] text-muted">
                  {copy.modal.highlights}
                </h3>
                <ul className="mt-3 space-y-2 text-sm text-ink">
                  {project.highlights[lang].map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                        aria-hidden="true"
                      />
                      <span className="leading-relaxed">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {(project.links?.demo || project.links?.github) && (
              <div className="flex flex-wrap items-center gap-3 border-t border-line pt-5">
                {project.links.demo && (
                  <a
                    href={project.links.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:bg-accent-hover"
                  >
                    <span>{copy.liveDemo}</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                )}

                {project.links.github && (
                  <a
                    href={project.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-line bg-bg px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-ink transition-colors hover:border-accent hover:text-accent"
                  >
                    <Github className="h-4 w-4" aria-hidden="true" />
                    <span>{copy.github}</span>
                  </a>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </dialog>
  );
}
