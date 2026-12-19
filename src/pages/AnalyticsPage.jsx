import { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Award,
  BookOpen,
  Briefcase,
  ChevronDown,
  FileText,
  Github,
  ZoomIn,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import {
  academicArchive,
  analyticsCertifications,
  analyticsProjects,
  hrOrgCertificates,
} from '../data/projects';
import PerspectiveCarousel from '../components/PerspectiveCarousel';
import ProjectModal from '../components/ProjectModal';
import CertificateListModal from '../components/CertificateListModal';
import EducationShowcase from '../components/EducationShowcase';
import EditorialFrame from '../components/EditorialFrame';
import LightboxModal from '../components/LightboxModal';
import ToolLogoGrid from '../components/ToolLogoGrid';
import BentoFooter from '../components/BentoFooter';

const FILTER_KEYS = ['all', 'web-apps', 'sql-dashboard', 'ml-research'];
const ANALYTICS_TOOL_KEYS = ['sql', 'excel', 'sheets', 'powerbi', 'looker', 'python', 'r'];

export default function AnalyticsPage() {
  const { lang, t } = useLanguage();
  const page = t.pages.analytics;
  const orgArchive = t.pages.hrAdmin.orgArchiveSection;

  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);
  const [selectedCert, setSelectedCert] = useState(null);
  const [lightboxState, setLightboxState] = useState({ items: [], index: null });
  const [archiveOpen, setArchiveOpen] = useState(false);
  const [portraitError, setPortraitError] = useState(false);

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'all') return analyticsProjects;
    return analyticsProjects.filter((item) => item.category === activeFilter);
  }, [activeFilter]);

  return (
    <main className="mx-auto max-w-6xl overflow-x-hidden px-4 pb-16 pt-6 sm:px-6 sm:pt-12 lg:px-8">
      {/* 1. EDITORIAL HERO — BALANCED 2-COLUMN */}
      <section className="grid grid-cols-1 items-center gap-6 md:gap-8 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <span className="inline-flex max-w-full flex-wrap items-center rounded-full bg-slate px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-cream sm:px-4 sm:text-[11px] sm:tracking-[0.2em]">
            DATA CLEANING · SQL · POWER BI · PYTHON
          </span>

          <h1 className="editorial-display mt-4 break-words text-4xl leading-tight tracking-tight text-ink sm:text-6xl sm:leading-[0.9] lg:text-[5.25rem]">
            DATA ANALYTICS
          </h1>

          <p className="mt-5 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
            {page.heroSubheadline}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href="#contact-footer"
              className="inline-flex items-center gap-2 rounded-full bg-mustard px-6 py-2.5 text-xs font-bold uppercase tracking-[0.14em] text-[#332018] transition-colors hover:bg-mustard-hover"
            >
              <span>{page.ctaConnect}</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            <a
              href="/docs/CV_NurNabila_DataAnalyst_DenganFoto.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-espresso px-6 py-2.5 text-xs font-bold uppercase tracking-[0.14em] text-cream transition-opacity hover:opacity-90"
            >
              <FileText className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{page.ctaCv}</span>
            </a>
          </div>
        </div>

        {/* Right: Editorial Bounding-Box Portrait Frame */}
        <div className="lg:col-span-5">
          <EditorialFrame
            aspectClass="aspect-[4/5]"
            className="mx-auto w-full max-w-[300px] sm:max-w-[340px]"
          >
            {!portraitError ? (
              <img
                src="/images/nabila_formal.jpeg"
                alt={page.portraitAlt}
                onError={() => setPortraitError(true)}
                className="h-full w-full origin-[52%_68%] scale-125 object-cover object-[55%_85%]"
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center bg-bg px-6 text-center">
                <span className="editorial-display text-5xl text-ink">NN</span>
              </div>
            )}
          </EditorialFrame>
        </div>
      </section>

      {/* 2. METRIC STRIP — DEEP ESPRESSO BLOCK */}
      <section
        aria-label="Key metrics"
        className="mt-12 grid grid-cols-2 divide-y divide-cream/15 overflow-hidden rounded-2xl bg-espresso text-cream sm:grid-cols-4 sm:divide-x sm:divide-y-0"
      >
        {page.metrics.map((metric) => (
          <div
            key={metric.label}
            className="flex flex-col items-center justify-center px-5 py-6 text-center"
          >
            <p className="editorial-display text-3xl text-mustard sm:text-4xl">
              {metric.value}
            </p>
            <p className="mt-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-cream/85">
              {metric.label}
            </p>
          </div>
        ))}
      </section>

      {/* 3. SELECTED WORKS — WARM MUSTARD YELLOW BENTO BLOCK */}
      <section
        id="featured-projects"
        className="mt-8 scroll-mt-24 overflow-hidden rounded-3xl bg-mustard p-5 text-[#332018] sm:p-8"
      >
        <div className="flex flex-col justify-between gap-4 border-b border-[#332018]/15 pb-5 md:flex-row md:items-end">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#332018]/75">
              {page.projectsSection.eyebrow}
            </p>
            <h2 className="editorial-display mt-1.5 text-3xl leading-none text-[#332018] sm:text-4xl">
              {page.projectsSection.titleLead} {page.projectsSection.titleAccent}
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Project categories"
            className="inline-flex flex-wrap items-center gap-1.5 rounded-full bg-[#332018]/10 p-1"
          >
            {FILTER_KEYS.map((key) => {
              const isSelected = activeFilter === key;
              return (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveFilter(key)}
                  className={`cursor-pointer rounded-full px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.1em] transition-colors ${
                    isSelected
                      ? 'bg-[#332018] text-[#F8F5EE]'
                      : 'text-[#332018]/80 hover:text-[#332018]'
                  }`}
                >
                  {page.projectsSection.filters[key]}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              onClick={() => setSelectedProject(project)}
              className="group flex cursor-pointer flex-col justify-between rounded-2xl bg-[#FFFDF9] p-3 text-[#332018] shadow-sm transition-transform duration-200 hover:-translate-y-1"
            >
              <div>
                {/* Preview Box */}
                {project.image ? (
                  <div className="aspect-[16/10] w-full overflow-hidden rounded-xl border border-[#332018]/10 bg-[#F8F5EE]">
                    <img
                      src={project.image}
                      alt={project.title[lang]}
                      className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>
                ) : (
                  <div className="grid aspect-[16/10] w-full grid-cols-2 gap-1.5 rounded-xl border border-[#332018]/10 bg-[#F8F5EE] p-2.5">
                    {project.previewStats?.slice(0, 4).map((stat) => {
                      const statLabel =
                        typeof stat.label === 'string'
                          ? stat.label
                          : stat.label[lang];
                      return (
                        <div
                          key={statLabel}
                          className="flex flex-col justify-center rounded-lg bg-[#FFFDF9] px-2 py-1"
                        >
                          <p className="editorial-display text-sm text-[#332018]">
                            {stat.value}
                          </p>
                          <p className="truncate text-[9px] font-medium text-[#6B584E]">
                            {statLabel}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                )}

                {/* Number Circle + Title */}
                <div className="mt-3.5 flex items-start gap-2.5">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#332018] text-[11px] font-bold text-[#F8F5EE]">
                    {project.indexLabel}
                  </span>
                  <div className="min-w-0">
                    <h3 className="line-clamp-2 text-xs font-bold leading-snug text-[#332018] sm:text-[13px]">
                      {project.title[lang]}
                    </h3>
                    <p className="mt-0.5 text-[11px] font-medium text-[#6B584E]">
                      {project.categoryLabel[lang]}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-3.5 flex items-center justify-between gap-2 border-t border-[#332018]/10 pt-2.5">
                <div className="flex items-center gap-1.5">
                  {project.links?.demo && (
                    <a
                      href={project.links.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1 rounded-full bg-[#332018] px-2.5 py-0.5 text-[10px] font-semibold text-[#F8F5EE] hover:opacity-85"
                    >
                      <span>{page.projectsSection.liveDemo}</span>
                      <ArrowUpRight className="h-2.5 w-2.5" aria-hidden="true" />
                    </a>
                  )}
                  {project.links?.github && (
                    <a
                      href={project.links.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1 rounded-full border border-[#332018]/25 px-2.5 py-0.5 text-[10px] font-semibold text-[#332018] hover:bg-[#332018] hover:text-[#F8F5EE]"
                    >
                      <Github className="h-2.5 w-2.5" aria-hidden="true" />
                      <span>GitHub</span>
                    </a>
                  )}
                </div>

                <span className="inline-flex items-center gap-0.5 text-[11px] font-bold text-[#332018]">
                  <span>{page.projectsSection.viewDetail}</span>
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </span>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 4. SPLIT BENTO: TOOLS (SLATE BLUE) + HOW I WORK (DEEP ESPRESSO) */}
      <section className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-5">
        {/* Left: Dusty Slate Blue Tools & Capabilities */}
        <div className="flex flex-col justify-between overflow-hidden rounded-3xl bg-slate p-5 text-cream sm:p-8 lg:col-span-5">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-cream/80">
              {page.skillsSection.eyebrow}
            </p>
            <h2 className="editorial-display mt-1.5 text-3xl leading-none text-cream">
              {page.skillsSection.toolsLabel}
            </h2>

            <ToolLogoGrid tools={ANALYTICS_TOOL_KEYS} track="analytics" onSlate />
          </div>

          <div className="mt-7 border-t border-cream/20 pt-5">
            <h3 className="text-[11px] font-bold uppercase tracking-[0.16em] text-cream/85">
              {page.skillsSection.analyticalLabel}
            </h3>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {page.skillsSection.analytical.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-cream/25 bg-cream/10 px-3 py-1 text-xs font-medium text-cream"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Deep Espresso 4-Step Process */}
        <div className="flex flex-col justify-between overflow-hidden rounded-3xl bg-espresso p-5 text-cream sm:p-8 lg:col-span-7">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-mustard">
              {page.workflowSection.eyebrow}
            </p>
            <h2 className="editorial-display mt-1.5 text-3xl leading-none text-cream">
              {page.workflowSection.titleLead} {page.workflowSection.titleAccent}
            </h2>
          </div>

          <ol className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {page.workflowSection.steps.map((step, idx) => (
              <li key={step.number} className="relative flex flex-col">
                <div className="flex items-center gap-2">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-mustard/70 text-sm font-bold text-mustard">
                    {step.number}
                  </span>
                  {idx < page.workflowSection.steps.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="hidden h-px flex-1 bg-cream/25 lg:block"
                    />
                  )}
                </div>
                <h3 className="editorial-display mt-4 text-lg tracking-wide text-cream">
                  {step.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-cream/75">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 5. EDUCATION, EXPERIENCE & CERTIFICATIONS (WARM CREAM CLEAN ZONE) */}
      <section className="mt-20">
        <div className="border-b border-line pb-5">
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-slate">
            {page.credentialsSection.eyebrow}
          </p>
          <h2 className="mt-2 flex flex-wrap items-baseline gap-x-3 gap-y-1 leading-none">
            <span className="editorial-display text-4xl text-ink sm:text-5xl">
              {page.credentialsSection.titleLead}
            </span>
            <span className="editorial-script text-4xl text-slate sm:text-6xl">
              {page.credentialsSection.titleAccent}
            </span>
          </h2>
        </div>

        <div className="mt-8 space-y-8">
          {/* Row 1: Education Card + Graduation Photo */}
          <EducationShowcase
            heading={page.credentialsSection.educationHeading}
            education={page.credentialsSection.education}
          />

          {/* Row 2: Professional Experience */}
          <div className="rounded-2xl border border-line bg-card p-6 sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="inline-flex items-center gap-2 rounded-full bg-mustard px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#332018]">
                <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{page.credentialsSection.experienceHeading}</span>
              </div>
              <span className="text-xs font-medium text-muted">
                {page.credentialsSection.experience.period}
              </span>
            </div>

            <h3 className="mt-4 text-lg font-bold text-ink sm:text-xl">
              {page.credentialsSection.experience.role}
            </h3>
            <p className="mt-1 text-sm font-semibold text-slate">
              {page.credentialsSection.experience.org}
            </p>

            <ul className="mt-4 space-y-2.5 text-sm text-muted">
              {page.credentialsSection.experience.bullets.map((bullet) => (
                <li key={bullet} className="flex items-start gap-2.5">
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-mustard"
                    aria-hidden="true"
                  />
                  <span className="leading-relaxed">{bullet}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Row 3: Certifications Grid (Full-width) */}
          <div className="w-full pt-2">
            <div className="mb-4 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-slate">
              <Award className="h-4 w-4" aria-hidden="true" />
              <span>{page.credentialsSection.certificationsHeading}</span>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {analyticsCertifications.map((cert) => (
                <article
                  key={cert.id}
                  className={`flex flex-col justify-between rounded-2xl border p-5 ${
                    cert.featured
                      ? 'border-mustard bg-mustard/20 sm:col-span-2 lg:col-span-4'
                      : 'border-line bg-card'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-full border border-line bg-bg px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-[0.14em] text-ink">
                        {cert.issuer}
                      </span>
                      {cert.featured ? (
                        <span className="rounded-full bg-espresso px-2.5 py-0.5 text-[11px] font-semibold text-cream">
                          {page.credentialsSection.primaryBadge}
                        </span>
                      ) : (
                        <span className="text-xs text-muted">{cert.year}</span>
                      )}
                    </div>

                    <h3 className="mt-3 text-base font-bold leading-snug text-ink">
                      {cert.title[lang]}
                    </h3>

                    {cert.featured && (
                      <p className="mt-1 text-xs font-semibold text-muted">{cert.year}</p>
                    )}
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-line pt-3">
                    {cert.files.length === 1 ? (
                      <a
                        href={encodeURI(cert.files[0].path)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-slate transition-colors hover:text-ink hover:underline"
                      >
                        <span>{page.credentialsSection.viewCertificate}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ) : (
                      <>
                        <button
                          type="button"
                          onClick={() => setSelectedCert(cert)}
                          className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-bold text-slate transition-colors hover:text-ink hover:underline"
                        >
                          <span>{page.credentialsSection.viewCertificate}</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                        <span className="text-[11px] font-medium text-muted">
                          {cert.files.length} {lang === 'id' ? 'modul' : 'modules'}
                        </span>
                      </>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. ORGANIZATION & COMMITTEE ARCHIVE (COMPACT 3D CAROUSEL) */}
      <section className="mt-20">
        <div className="border-b border-line pb-5">
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-slate">
            {orgArchive.eyebrow}
          </p>
          <h2 className="mt-2 flex flex-wrap items-baseline gap-x-3 gap-y-1 leading-none">
            <span className="editorial-display text-3xl text-ink sm:text-4xl">
              {orgArchive.titleLead}
            </span>
            <span className="editorial-script text-3xl text-slate sm:text-5xl">
              {orgArchive.titleAccent}
            </span>
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-muted">
            {orgArchive.subtitle}
          </p>
        </div>

        <div className="mt-6">
          <PerspectiveCarousel
            compact
            items={hrOrgCertificates}
            onSelect={(item) => {
              const idx = hrOrgCertificates.findIndex((c) => c.id === item.id);
              setLightboxState({
                items: hrOrgCertificates,
                index: idx >= 0 ? idx : 0,
              });
            }}
            renderCard={(item, { isActive }) => (
              <article
                className={`group overflow-hidden rounded-2xl border bg-card transition-colors ${
                  isActive ? 'border-slate' : 'border-line'
                }`}
              >
                <div className="relative aspect-[16/11] w-full overflow-hidden bg-bg">
                  <img
                    src={encodeURI(item.image)}
                    alt={item.title[lang]}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute bottom-2.5 right-2.5 flex h-8 w-8 items-center justify-center rounded-full bg-[#332018]/80 text-[#F8F5EE] opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-100"
                    >
                      <ZoomIn className="h-4 w-4" />
                    </span>
                  )}
                </div>

                <div className="px-4 py-3 text-center">
                  <h3 className="line-clamp-2 text-xs font-semibold leading-snug text-ink sm:text-sm">
                    {item.title[lang]}
                  </h3>
                </div>
              </article>
            )}
          />
        </div>
      </section>

      {/* 7. ACADEMIC & RESEARCH ARCHIVE (COLLAPSIBLE) */}
      <section className="mt-16">
        <div className="rounded-2xl border border-line bg-card">
          <div className="flex flex-col justify-between gap-4 p-6 sm:flex-row sm:items-center sm:p-7">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-slate">
                {page.archiveSection.eyebrow}
              </p>
              <h2 className="editorial-display mt-1.5 text-2xl leading-none text-ink sm:text-3xl">
                {page.archiveSection.titleLead} {page.archiveSection.titleAccent}
              </h2>
              <p className="mt-2 text-sm text-muted">
                {page.archiveSection.subtitle}
              </p>
            </div>

            <button
              type="button"
              onClick={() => setArchiveOpen((prev) => !prev)}
              aria-expanded={archiveOpen}
              aria-controls="academic-archive-panel"
              className="inline-flex shrink-0 cursor-pointer items-center gap-2 self-start rounded-full border border-line bg-bg px-4 py-2 text-xs font-semibold uppercase tracking-[0.1em] text-ink transition-colors hover:border-slate hover:text-slate sm:self-center"
            >
              <BookOpen className="h-4 w-4 text-slate" aria-hidden="true" />
              <span>
                {archiveOpen
                  ? page.archiveSection.collapseLabel
                  : page.archiveSection.expandLabel}
              </span>
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-200 ${
                  archiveOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>
          </div>

          {archiveOpen && (
            <div
              id="academic-archive-panel"
              className="grid gap-4 border-t border-line p-6 sm:p-7 md:grid-cols-3"
            >
              {academicArchive.map((item) => (
                <article
                  key={item.id}
                  className="flex flex-col justify-between rounded-xl border border-line bg-bg p-5"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-slate">
                      <span>{item.type[lang]}</span>
                      <span className="text-muted">{item.year}</span>
                    </div>
                    <h3 className="mt-3 text-base font-bold leading-snug text-ink">
                      {item.title[lang]}
                    </h3>
                    <p className="mt-2.5 text-xs leading-relaxed text-muted sm:text-sm">
                      {item.summary[lang]}
                    </p>

                    {item.gallery?.length > 0 && (
                      <div className="mt-4 space-y-2">
                        <button
                          type="button"
                          onClick={() =>
                            setLightboxState({ items: item.gallery, index: 0 })
                          }
                          className="group relative block w-full cursor-pointer overflow-hidden rounded-lg border border-line bg-white p-1.5 transition-colors hover:border-slate"
                        >
                          <img
                            src={item.gallery[0].image}
                            alt={item.gallery[0].title[lang]}
                            loading="lazy"
                            className="h-28 w-full object-contain"
                          />
                          <span
                            aria-hidden="true"
                            className="pointer-events-none absolute bottom-1.5 right-1.5 flex h-6 w-6 items-center justify-center rounded-full bg-[#332018]/80 text-[#F8F5EE] opacity-0 transition-opacity group-hover:opacity-100"
                          >
                            <ZoomIn className="h-3.5 w-3.5" />
                          </span>
                        </button>

                        {item.gallery.length > 1 && (
                          <div className="grid grid-cols-2 gap-2">
                            {item.gallery.slice(1, 3).map((fig, figIdx) => {
                              const remaining = item.gallery.length - 3;
                              const showMoreBadge = figIdx === 1 && remaining > 0;
                              return (
                                <button
                                  key={fig.id}
                                  type="button"
                                  onClick={() =>
                                    setLightboxState({
                                      items: item.gallery,
                                      index: figIdx + 1,
                                    })
                                  }
                                  className="group relative block w-full cursor-pointer overflow-hidden rounded-lg border border-line bg-white p-1 transition-colors hover:border-slate"
                                >
                                  <img
                                    src={fig.image}
                                    alt={fig.title[lang]}
                                    loading="lazy"
                                    className="h-20 w-full object-contain"
                                  />
                                  {showMoreBadge ? (
                                    <span className="absolute inset-0 flex items-center justify-center bg-[#332018]/65 text-xs font-bold text-[#F8F5EE] backdrop-blur-[1px]">
                                      +{remaining} {lang === 'id' ? 'gambar' : 'more'}
                                    </span>
                                  ) : (
                                    <span
                                      aria-hidden="true"
                                      className="pointer-events-none absolute bottom-1 right-1 flex h-5 w-5 items-center justify-center rounded-full bg-[#332018]/80 text-[#F8F5EE] opacity-0 transition-opacity group-hover:opacity-100"
                                    >
                                      <ZoomIn className="h-3 w-3" />
                                    </span>
                                  )}
                                </button>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  <div className="mt-4 space-y-3 border-t border-line pt-3.5">
                    <div className="flex flex-wrap gap-1.5">
                      {item.methods.map((method) => (
                        <span
                          key={method}
                          className="rounded-full border border-line bg-card px-2.5 py-0.5 text-[11px] font-medium text-muted"
                        >
                          {method}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-medium text-ink">
                        {item.metrics[lang]}
                      </span>
                      {item.doiUrl && (
                        <a
                          href={item.doiUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-bold text-slate hover:underline"
                        >
                          <span>{page.archiveSection.readDoi}</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 8. BENTO CONTACT FOOTER */}
      <BentoFooter />

      {/* MODALS */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
      <CertificateListModal
        certificate={selectedCert}
        onClose={() => setSelectedCert(null)}
      />
      <LightboxModal
        items={lightboxState.items}
        activeIndex={lightboxState.index}
        onChangeIndex={(nextIdx) =>
          setLightboxState((prev) => ({ ...prev, index: nextIdx }))
        }
        onClose={() => setLightboxState({ items: [], index: null })}
      />
    </main>
  );
}
