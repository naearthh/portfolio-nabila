import { useState } from 'react';
import {
  ArrowUpRight,
  Award,
  Briefcase,
  FileText,
  Github,
  ZoomIn,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import {
  hrAdminCertifications,
  hrAdminProjects,
  hrOrgCertificates,
} from '../data/projects';
import PerspectiveCarousel from '../components/PerspectiveCarousel';
import ProjectModal from '../components/ProjectModal';
import CertificateListModal from '../components/CertificateListModal';
import LightboxModal from '../components/LightboxModal';
import EducationShowcase from '../components/EducationShowcase';
import EditorialFrame from '../components/EditorialFrame';
import ToolLogoGrid from '../components/ToolLogoGrid';
import BentoFooter from '../components/BentoFooter';

const HR_TOOL_KEYS = ['excel', 'sheets', 'word', 'powerpoint', 'powerbi', 'looker', 'sql'];

export default function HrAdminPage() {
  const { lang, t } = useLanguage();
  const page = t.pages.hrAdmin;

  const [selectedProject, setSelectedProject] = useState(null);
  const [selectedCert, setSelectedCert] = useState(null);
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [portraitSrc, setPortraitSrc] = useState('/images/nabila_semiformal.jpeg');
  const [portraitError, setPortraitError] = useState(false);

  const handlePortraitError = () => {
    if (portraitSrc !== '/images/nabila_formal.jpeg') {
      setPortraitSrc('/images/nabila_formal.jpeg');
    } else {
      setPortraitError(true);
    }
  };

  return (
    <main className="mx-auto max-w-6xl overflow-x-hidden px-4 pb-16 pt-6 sm:px-6 sm:pt-12 lg:px-8">
      {/* 1. EDITORIAL HERO — BALANCED 2-COLUMN */}
      <section className="grid grid-cols-1 items-center gap-6 md:gap-8 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <span className="inline-flex max-w-full flex-wrap items-center rounded-full bg-slate px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-cream sm:px-4 sm:text-[11px] sm:tracking-[0.2em]">
            {lang === 'id'
              ? 'KEPEMIMPINAN HRD · ADMINISTRASI · PEOPLE ANALYTICS'
              : 'HRD LEADERSHIP · ADMINISTRATION · PEOPLE ANALYTICS'}
          </span>

          <h1 className="editorial-display mt-4 break-words text-4xl leading-tight tracking-tight text-ink sm:text-6xl sm:leading-[0.9] lg:text-[5.25rem]">
            HR &amp; ADMIN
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
              href="/docs/CV_NurNabila_HR_DenganFoto.pdf"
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
                src={portraitSrc}
                alt={page.portraitAlt}
                onError={handlePortraitError}
                className="h-full w-full origin-[54%_58%] scale-[1.28] object-cover object-[54%_72%]"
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
        aria-label="Key HR metrics"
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

      {/* 3. HR & PEOPLE ANALYTICS CASE STUDIES — WARM MUSTARD YELLOW BENTO BLOCK */}
      <section className="mt-8 overflow-hidden rounded-3xl bg-mustard p-5 text-[#332018] sm:p-8">
        <div className="border-b border-[#332018]/15 pb-5">
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#332018]/75">
            {page.projectsSection.eyebrow}
          </p>
          <h2 className="editorial-display mt-1.5 text-3xl leading-none text-[#332018] sm:text-4xl">
            {page.projectsSection.titleLead} {page.projectsSection.titleAccent}
          </h2>
        </div>

        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {hrAdminProjects.map((project) => (
            <article
              key={project.id}
              onClick={() => setSelectedProject(project)}
              className="group flex cursor-pointer flex-col justify-between rounded-2xl bg-[#FFFDF9] p-3.5 text-[#332018] shadow-sm transition-transform duration-200 hover:-translate-y-1"
            >
              <div>
                {project.image && (
                  <div className="aspect-[16/10] w-full overflow-hidden rounded-xl border border-[#332018]/10 bg-[#F8F5EE]">
                    <img
                      src={project.image}
                      alt={project.title[lang]}
                      className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>
                )}

                <div className="mt-3.5 flex items-start gap-2.5">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#332018] text-[11px] font-bold text-[#F8F5EE]">
                    {project.indexLabel}
                  </span>
                  <div className="min-w-0">
                    <h3 className="line-clamp-2 text-sm font-bold leading-snug text-[#332018]">
                      {project.title[lang]}
                    </h3>
                    <p className="mt-0.5 text-[11px] font-medium text-[#6B584E]">
                      {project.categoryLabel[lang]}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between gap-2 border-t border-[#332018]/10 pt-3">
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

      {/* 4. SPLIT BENTO: TOOLS (SLATE BLUE) + HOW I MANAGE WORK (DEEP ESPRESSO) */}
      <section className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-5">
        {/* Left: Dusty Slate Blue Tools & HR Skills */}
        <div className="flex flex-col justify-between overflow-hidden rounded-3xl bg-slate p-5 text-cream sm:p-8 lg:col-span-5">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-cream/80">
              {page.skillsSection.eyebrow}
            </p>
            <h2 className="editorial-display mt-1.5 text-3xl leading-none text-cream">
              {page.skillsSection.toolsLabel}
            </h2>

            <ToolLogoGrid tools={HR_TOOL_KEYS} track="hr" onSlate />
          </div>

          <div className="mt-7 border-t border-cream/20 pt-5">
            <h3 className="text-[11px] font-bold uppercase tracking-[0.16em] text-cream/85">
              {page.skillsSection.hrLabel}
            </h3>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {page.skillsSection.hrSkills.map((skill) => (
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

        {/* Right: Deep Espresso 4-Step Operational Flow */}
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

      {/* 5. LEADERSHIP, HR & ADMINISTRATION EXPERIENCE (WARM CREAM CLEAN ZONE) */}
      <section id="hr-experience" className="mt-20 scroll-mt-24">
        <div className="border-b border-line pb-5">
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-slate">
            {page.experienceSection.eyebrow}
          </p>
          <h2 className="mt-2 flex flex-wrap items-baseline gap-x-3 gap-y-1 leading-none">
            <span className="editorial-display text-4xl text-ink sm:text-5xl">
              {page.experienceSection.titleLead}
            </span>
            <span className="editorial-script text-4xl text-slate sm:text-6xl">
              {page.experienceSection.titleAccent}
            </span>
          </h2>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {page.experienceSection.items.map((item) => (
            <article
              key={item.id}
              className="flex flex-col rounded-2xl border border-line bg-card p-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-mustard px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#332018]">
                  <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{item.badge}</span>
                </span>
                <span className="text-xs font-medium text-muted">{item.period}</span>
              </div>

              <h3 className="mt-4 text-base font-bold text-ink sm:text-lg">
                {item.role}
              </h3>
              <p className="mt-1 text-sm font-semibold text-slate">{item.org}</p>

              <ul className="mt-4 space-y-2.5 text-sm text-muted">
                {item.bullets.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-2.5">
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-mustard"
                      aria-hidden="true"
                    />
                    <span className="leading-relaxed">{bullet}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      {/* 6. EDUCATION & CERTIFICATIONS */}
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
          <EducationShowcase
            heading={page.credentialsSection.educationHeading}
            education={page.credentialsSection.education}
          />

          <div className="w-full pt-2">
            <div className="mb-4 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-slate">
              <Award className="h-4 w-4" aria-hidden="true" />
              <span>{page.credentialsSection.certificationsHeading}</span>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {hrAdminCertifications.map((cert) => (
                <article
                  key={cert.id}
                  className={`flex flex-col justify-between rounded-2xl border p-5 ${
                    cert.featured
                      ? 'border-mustard bg-mustard/20 sm:col-span-2'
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
                          {cert.files.length}{' '}
                          {lang === 'id' ? 'dokumen' : 'documents'}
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

      {/* 7. ORGANIZATION & COMMITTEE ARCHIVE (COMPACT 3D CAROUSEL) */}
      <section className="mt-20">
        <div className="border-b border-line pb-5">
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-slate">
            {page.orgArchiveSection.eyebrow}
          </p>
          <h2 className="mt-2 flex flex-wrap items-baseline gap-x-3 gap-y-1 leading-none">
            <span className="editorial-display text-3xl text-ink sm:text-4xl">
              {page.orgArchiveSection.titleLead}
            </span>
            <span className="editorial-script text-3xl text-slate sm:text-5xl">
              {page.orgArchiveSection.titleAccent}
            </span>
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-muted">
            {page.orgArchiveSection.subtitle}
          </p>
        </div>

        <div className="mt-6">
          <PerspectiveCarousel
            compact
            items={hrOrgCertificates}
            onSelect={(item) => {
              const idx = hrOrgCertificates.findIndex((c) => c.id === item.id);
              setLightboxIndex(idx >= 0 ? idx : 0);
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

      {/* 8. BENTO CONTACT FOOTER */}
      <BentoFooter cutoutSrc="/images/nabila_semiformal_cutout.png" />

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
        items={hrOrgCertificates}
        activeIndex={lightboxIndex}
        onChangeIndex={setLightboxIndex}
        onClose={() => setLightboxIndex(null)}
      />
    </main>
  );
}
