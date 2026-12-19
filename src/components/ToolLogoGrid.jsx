import { useLanguage } from '../context/LanguageContext';

const TOOL_CATALOG = {
  sql: {
    name: 'SQL',
    detail: {
      analytics: 'GROUP BY, HAVING, CTE, Subquery',
      hr: 'People Analytics',
    },
    renderIcon: () => (
      <svg viewBox="0 0 32 32" className="h-7 w-7 sm:h-8 sm:w-8" aria-hidden="true">
        <ellipse cx="16" cy="7.5" rx="10.5" ry="4" fill="#3B82F6" />
        <path
          d="M5.5 7.5v6c0 2.2 4.7 4 10.5 4s10.5-1.8 10.5-4v-6c0 2.2-4.7 4-10.5 4S5.5 9.7 5.5 7.5z"
          fill="#2563EB"
        />
        <path
          d="M5.5 13.5v6c0 2.2 4.7 4 10.5 4s10.5-1.8 10.5-4v-6c0 2.2-4.7 4-10.5 4s-10.5-1.8-10.5-4z"
          fill="#1D4ED8"
        />
        <path
          d="M5.5 19.5v5c0 2.2 4.7 4 10.5 4s10.5-1.8 10.5-4v-5c0 2.2-4.7 4-10.5 4s-10.5-1.8-10.5-4z"
          fill="#1E40AF"
        />
        <ellipse cx="16" cy="7.5" rx="7.5" ry="2.2" fill="#93C5FD" opacity="0.55" />
      </svg>
    ),
  },
  excel: {
    name: 'Microsoft Excel',
    detail: {
      analytics: 'PivotTable, XLOOKUP/VLOOKUP, SUMIFS',
      hr: 'PivotTable, XLOOKUP/VLOOKUP, SUMIFS',
    },
    renderIcon: () => (
      <svg viewBox="0 0 32 32" className="h-7 w-7 sm:h-8 sm:w-8" aria-hidden="true">
        <rect x="10" y="4" width="18" height="24" rx="2.5" fill="#185C37" />
        <rect x="19" y="4" width="9" height="8" rx="1" fill="#33C481" />
        <rect x="19" y="12" width="9" height="8" fill="#21A366" />
        <rect x="10" y="12" width="9" height="8" fill="#107C41" />
        <rect x="4" y="8" width="14" height="16" rx="2.5" fill="#107C41" />
        <path
          d="M7.6 11.8h2.2l1.2 2.5 1.3-2.5h2.1l-2.3 4.2 2.4 4.2h-2.2l-1.3-2.6-1.3 2.6H7.5l2.4-4.2-2.3-4.2z"
          fill="#FFFFFF"
        />
      </svg>
    ),
  },
  sheets: {
    name: 'Google Sheets',
    detail: {
      analytics: 'Spreadsheet & Data Cleaning',
      hr: 'Google Sheets & Workspace',
    },
    renderIcon: () => (
      <svg viewBox="0 0 32 32" className="h-7 w-7 sm:h-8 sm:w-8" aria-hidden="true">
        <path
          d="M8.5 3h11l6.5 6.5V27a2 2 0 0 1-2 2h-15.5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"
          fill="#0F9D58"
        />
        <path d="M19.5 3v6.5H26L19.5 3z" fill="#87CEAC" />
        <rect x="10" y="14" width="12" height="10" rx="1" fill="#FFFFFF" />
        <path
          d="M10 17.5h12M10 20.8h12M15.5 14v10"
          stroke="#0F9D58"
          strokeWidth="1.4"
        />
      </svg>
    ),
  },
  powerbi: {
    name: 'Power BI',
    detail: {
      analytics: 'Interactive Dashboard & DAX',
      hr: 'HR & Compensation Dashboards',
    },
    renderIcon: () => (
      <svg viewBox="0 0 32 32" className="h-7 w-7 sm:h-8 sm:w-8" aria-hidden="true">
        <rect x="19" y="4" width="7" height="24" rx="2" fill="#E6AD10" />
        <rect x="12.5" y="10" width="7" height="18" rx="2" fill="#F2C811" />
        <rect x="6" y="16" width="7" height="12" rx="2" fill="#F9E589" />
      </svg>
    ),
  },
  looker: {
    name: 'Looker Studio',
    detail: {
      analytics: 'BI Reporting & Visualization',
      hr: 'HR Reporting & Visualization',
    },
    renderIcon: () => (
      <svg viewBox="0 0 32 32" className="h-7 w-7 sm:h-8 sm:w-8" aria-hidden="true">
        <rect x="6" y="7" width="14" height="5" rx="2.5" fill="#AECBFA" />
        <circle cx="19.5" cy="9.5" r="2.5" fill="#4285F4" />
        <rect x="6" y="14" width="19" height="5" rx="2.5" fill="#669DF6" />
        <circle cx="22.5" cy="16.5" r="2.5" fill="#1A73E8" />
        <rect x="6" y="21" width="11" height="5" rx="2.5" fill="#4285F4" />
        <circle cx="14.5" cy="23.5" r="2.5" fill="#1967D2" />
      </svg>
    ),
  },
  python: {
    name: 'Python',
    detail: {
      analytics: 'Pandas, Scikit-learn, XGBoost',
      hr: 'Data Processing',
    },
    renderIcon: () => (
      <svg viewBox="0 0 32 32" className="h-7 w-7 sm:h-8 sm:w-8" aria-hidden="true">
        <path
          d="M15.8 4C11.2 4 11.5 6 11.5 6v2.8h4.5v.9H8.8S5 9.3 5 14.1s3.3 4.6 3.3 4.6h2v-2.2s-.1-3.3 3.2-3.3h5.6s3.1.1 3.1-3V7.1S22.7 4 15.8 4zm-2.4 1.9a1.1 1.1 0 1 1 0 2.2 1.1 1.1 0 0 1 0-2.2z"
          fill="#3776AB"
        />
        <path
          d="M16.2 28c4.6 0 4.3-2 4.3-2v-2.8H16v-.9h7.2s3.8.4 3.8-4.4-3.3-4.6-3.3-4.6h-2v2.2s.1 3.3-3.2 3.3h-5.6s-3.1-.1-3.1 3v3.1S9.3 28 16.2 28zm2.4-1.9a1.1 1.1 0 1 1 0-2.2 1.1 1.1 0 0 1 0 2.2z"
          fill="#FFD43B"
        />
      </svg>
    ),
  },
  r: {
    name: 'R',
    detail: {
      analytics: 'Statistical Computing & Modeling',
      hr: 'Statistical Computing',
    },
    renderIcon: () => (
      <svg viewBox="0 0 32 32" className="h-7 w-7 sm:h-8 sm:w-8" aria-hidden="true">
        <ellipse cx="14.5" cy="15.5" rx="11" ry="7.8" fill="#B8BCC4" />
        <ellipse cx="16.2" cy="16.2" rx="7.2" ry="4.7" fill="#FFFFFF" opacity="0.88" />
        <path
          d="M14.2 10.5h6.2c2.8 0 4.6 1.4 4.6 3.7 0 1.8-1 3.1-2.8 3.6l3.3 6.7h-3.6l-2.9-6.1h-1.6v6.1h-3.2V10.5zm3.2 2.6v3h2.6c1.2 0 1.8-.6 1.8-1.5s-.6-1.5-1.8-1.5h-2.6z"
          fill="#276DC3"
        />
      </svg>
    ),
  },
  word: {
    name: 'Microsoft Word',
    detail: {
      analytics: 'Documentation & Reporting',
      hr: 'Surat-Menyurat, Notulensi & SOP',
    },
    renderIcon: () => (
      <svg viewBox="0 0 32 32" className="h-7 w-7 sm:h-8 sm:w-8" aria-hidden="true">
        <rect x="10" y="4" width="18" height="24" rx="2.5" fill="#185ABD" />
        <rect x="10" y="4" width="18" height="6" rx="2" fill="#41A5EE" />
        <rect x="10" y="10" width="18" height="6" fill="#2B7CD3" />
        <rect x="4" y="8" width="14" height="16" rx="2.5" fill="#185ABD" />
        <path
          d="M6.4 12h1.8l1.1 5.3 1.2-5.3h1.6l1.2 5.3 1.1-5.3h1.8l-1.9 8h-1.8l-1.2-5-1.2 5H8.3l-1.9-8z"
          fill="#FFFFFF"
        />
      </svg>
    ),
  },
  powerpoint: {
    name: 'Microsoft PowerPoint',
    detail: {
      analytics: 'Executive Presentations',
      hr: 'Presentasi Program & Laporan SDM',
    },
    renderIcon: () => (
      <svg viewBox="0 0 32 32" className="h-7 w-7 sm:h-8 sm:w-8" aria-hidden="true">
        <circle cx="19" cy="16" r="10" fill="#D24726" />
        <path d="M19 6a10 10 0 0 1 10 10H19V6z" fill="#F3704B" />
        <path d="M19 6A10 10 0 0 0 9 16h10V6z" fill="#ED6C47" />
        <rect x="4" y="8" width="14" height="16" rx="2.5" fill="#C43E1C" />
        <path
          d="M8.4 11.8h3.1c1.8 0 2.9 1 2.9 2.6s-1.1 2.7-2.9 2.7h-1.2v3.1H8.4v-8.4zm1.9 1.6v2.1h1.1c.7 0 1.2-.4 1.2-1.1 0-.6-.5-1-1.2-1h-1.1z"
          fill="#FFFFFF"
        />
      </svg>
    ),
  },
};

export default function ToolLogoGrid({
  tools = [],
  track = 'analytics',
  onSlate = false,
}) {
  const { lang } = useLanguage();

  return (
    <div className="mt-4 grid w-fit max-w-full grid-cols-4 gap-3 sm:gap-3.5">
      {tools.map((key) => {
        const tool = TOOL_CATALOG[key];
        if (!tool) return null;

        const detail =
          tool.detail[track] ??
          tool.detail.analytics ??
          '';
        const tooltipText = detail ? `${tool.name} — ${detail}` : tool.name;

        return (
          <div
            key={key}
            tabIndex={0}
            aria-label={tooltipText}
            className={`group relative flex h-12 w-12 cursor-default items-center justify-center p-2.5 transition-all duration-200 hover:-translate-y-0.5 focus-visible:-translate-y-0.5 sm:h-14 sm:w-14 ${
              onSlate
                ? 'rounded-full bg-[#FFFDF9] shadow-sm ring-1 ring-white/25 hover:ring-mustard'
                : 'rounded-xl border border-line bg-bg hover:border-accent focus-visible:border-accent'
            }`}
          >
            {tool.renderIcon()}

            <span
              role="tooltip"
              className="pointer-events-none absolute -top-11 left-1/2 z-30 max-w-[200px] -translate-x-1/2 whitespace-normal rounded-lg bg-[#332018] px-2.5 py-1.5 text-center text-[11px] font-medium text-[#F8F5EE] opacity-0 shadow-lg transition-all duration-150 group-hover:-top-12 group-hover:opacity-100 group-focus-visible:-top-12 group-focus-visible:opacity-100 sm:max-w-none sm:whitespace-nowrap"
            >
              {lang === 'en' && key === 'word'
                ? 'Microsoft Word — Official Docs, Minutes & SOPs'
                : lang === 'en' && key === 'powerpoint'
                ? 'Microsoft PowerPoint — HR Programs & Reports'
                : tooltipText}
            </span>
          </div>
        );
      })}
    </div>
  );
}
