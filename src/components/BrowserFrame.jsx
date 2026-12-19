/**
 * Editorial browser-window frame for portraits, dashboards, and documentation previews.
 */
export default function BrowserFrame({ title, children, className = '' }) {
  return (
    <div
      className={`overflow-hidden rounded-xl border border-line bg-card ${className}`}
    >
      <div className="flex items-center justify-between border-b border-line px-3.5 py-2.5">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-accent/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-line" />
          <span className="h-2.5 w-2.5 rounded-full bg-line" />
        </div>
        {title && (
          <span className="truncate text-[11px] font-medium tracking-wide text-muted">
            {title}
          </span>
        )}
        <span className="w-10" aria-hidden="true" />
      </div>
      <div className="relative">{children}</div>
    </div>
  );
}
