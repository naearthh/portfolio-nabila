import { Link, useLocation } from 'react-router-dom';
import { Moon, Sun } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';

export default function Topbar() {
  const { pathname } = useLocation();
  const { lang, setLang, t } = useLanguage();
  const { isDark, toggleTheme } = useTheme();

  const isAnalytics = pathname === '/' || pathname === '/analytics';
  const isHrAdmin = pathname === '/hr-admin';

  const switcher = (
    <nav
      aria-label={t.nav.trackNavLabel}
      className="flex items-center rounded-full border border-line bg-card p-1"
    >
      <Link
        to="/analytics"
        aria-current={isAnalytics ? 'page' : undefined}
        className={`rounded-full px-3 py-1 text-xs font-semibold transition-colors sm:px-3.5 sm:text-sm ${
          isAnalytics ? 'bg-espresso text-cream' : 'text-muted hover:text-ink'
        }`}
      >
        {t.nav.dataAnalytics}
      </Link>
      <Link
        to="/hr-admin"
        aria-current={isHrAdmin ? 'page' : undefined}
        className={`rounded-full px-3 py-1 text-xs font-semibold transition-colors sm:px-3.5 sm:text-sm ${
          isHrAdmin ? 'bg-espresso text-cream' : 'text-muted hover:text-ink'
        }`}
      >
        {t.nav.hrAdmin}
      </Link>
    </nav>
  );

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/95 backdrop-blur-sm">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Main Row */}
        <div className="flex h-14 items-center justify-between gap-3 md:h-16">
          <Link
            to="/analytics"
            className="shrink-0 text-sm font-bold tracking-tight text-ink transition-colors hover:text-accent sm:text-base md:text-lg"
          >
            {t.brand.name}
          </Link>

          <div className="flex items-center gap-2.5 sm:gap-4 md:gap-5">
            {/* Desktop Switcher */}
            <div className="hidden md:block">{switcher}</div>

            <div className="hidden h-4 w-px bg-line md:block" aria-hidden="true" />

            <div
              role="group"
              aria-label={t.nav.languageLabel}
              className="flex items-center gap-1 text-xs font-semibold tracking-wide"
            >
              <button
                type="button"
                onClick={() => setLang('id')}
                aria-pressed={lang === 'id'}
                className={`cursor-pointer rounded px-1.5 py-1 transition-colors ${
                  lang === 'id' ? 'text-accent' : 'text-muted hover:text-ink'
                }`}
              >
                ID
              </button>
              <span className="text-line" aria-hidden="true">
                |
              </span>
              <button
                type="button"
                onClick={() => setLang('en')}
                aria-pressed={lang === 'en'}
                className={`cursor-pointer rounded px-1.5 py-1 transition-colors ${
                  lang === 'en' ? 'text-accent' : 'text-muted hover:text-ink'
                }`}
              >
                EN
              </button>
            </div>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isDark ? t.nav.switchToLight : t.nav.switchToDark}
              title={isDark ? t.nav.switchToLight : t.nav.switchToDark}
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-line bg-card text-ink transition-colors hover:border-accent hover:text-accent md:h-9 md:w-9"
            >
              {isDark ? (
                <Sun className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              ) : (
                <Moon className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Second Row: Centered Track Switcher */}
        <div className="flex justify-center pb-2.5 md:hidden">{switcher}</div>
      </div>
    </header>
  );
}
