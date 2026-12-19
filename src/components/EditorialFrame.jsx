/**
 * Editorial canvas bounding-box frame with dashed outline and 4 solid corner anchor handles.
 */
export default function EditorialFrame({
  aspectClass = 'aspect-[4/5]',
  className = '',
  children,
}) {
  return (
    <div className={`group relative mr-2 ${className}`}>
      {/* Subtle editorial offset backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 translate-x-2 translate-y-2 bg-accent-soft transition-transform duration-300 ease-out group-hover:translate-x-2.5 group-hover:translate-y-2.5"
      />

      {/* Dashed bounding box */}
      <div className="relative border border-dashed border-accent/60 bg-bg p-2 transition-colors duration-300 group-hover:border-accent">
        {/* 4 solid corner anchor handles */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -left-[5px] -top-[5px] h-2.5 w-2.5 bg-accent transition-transform duration-300 group-hover:scale-110"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -right-[5px] -top-[5px] h-2.5 w-2.5 bg-accent transition-transform duration-300 group-hover:scale-110"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-[5px] -left-[5px] h-2.5 w-2.5 bg-accent transition-transform duration-300 group-hover:scale-110"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-[5px] -right-[5px] h-2.5 w-2.5 bg-accent transition-transform duration-300 group-hover:scale-110"
        />

        {/* Sharp-cornered clipped image viewport with smooth hover zoom wrapper */}
        <div className={`w-full overflow-hidden rounded-none bg-card ${aspectClass}`}>
          <div className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.03]">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
