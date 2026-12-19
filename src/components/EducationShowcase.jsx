import { useState } from 'react';
import { GraduationCap } from 'lucide-react';
import EditorialFrame from './EditorialFrame';

export default function EducationShowcase({ heading, education }) {
  const [logoError, setLogoError] = useState(false);

  return (
    <div className="grid items-center gap-6 md:grid-cols-12 lg:gap-8">
      {/* Left: Education Card */}
      <div className="md:col-span-7">
        <div className="flex flex-col justify-between rounded-2xl border border-line bg-card p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex items-center gap-2 rounded-full border border-line bg-bg px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-ink">
              <GraduationCap
                className="h-3.5 w-3.5 text-accent"
                aria-hidden="true"
              />
              <span>{heading}</span>
            </div>
            <span className="text-xs font-medium text-muted">
              {education.period}
            </span>
          </div>

          <div className="mt-6 flex items-center gap-4 sm:gap-5">
            {!logoError ? (
              <img
                src="/images/logo-ipb.png"
                alt="Logo IPB University"
                onError={() => setLogoError(true)}
                className="h-14 w-14 shrink-0 object-contain sm:h-16 sm:w-16"
              />
            ) : (
              <div
                aria-hidden="true"
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-accent-soft text-accent sm:h-14 sm:w-14"
              >
                <GraduationCap className="h-6 w-6" strokeWidth={1.75} />
              </div>
            )}

            <div className="min-w-0">
              <h3 className="text-xl font-bold leading-snug text-ink sm:text-2xl">
                {education.degree}
              </h3>
              <p className="mt-1 text-sm font-medium leading-snug text-muted sm:text-[15px]">
                {education.faculty}
              </p>
              <p className="mt-1.5 text-sm font-semibold text-accent">
                {education.institution}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Right: Graduation Photo in Editorial Bounding-Box Frame */}
      <figure className="mx-auto w-full max-w-[300px] md:col-span-5 md:ml-auto md:mr-0">
        <EditorialFrame aspectClass="aspect-[4/3]" className="w-full">
          <img
            src="/images/nabila_graduation.jpg"
            alt={education.graduationAlt}
            className="h-full w-full origin-[44%_62%] scale-125 object-cover object-[44%_78%]"
          />
        </EditorialFrame>
        <figcaption className="mt-4 text-center text-xs font-medium tracking-wide text-muted md:text-left">
          {education.graduationCaption}
        </figcaption>
      </figure>
    </div>
  );
}
