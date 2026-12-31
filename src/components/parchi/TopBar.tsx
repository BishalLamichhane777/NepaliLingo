import { NavLink } from 'react-router-dom';
import { useI18n } from '../../i18n/I18nContext';

export function TopBar() {
  const { locale, setLocale, t } = useI18n();

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `touch-target whitespace-nowrap inline-flex items-center px-2 text-[13px] font-semibold border-b-2 transition-colors sm:px-3 sm:text-sm ${
      isActive
        ? 'border-carbon text-carbon'
        : 'border-transparent text-ink hover:text-carbon'
    }`;

  return (
    <header className="border-b border-rule-strong bg-paper">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:inline-block focus:p-3 focus:bg-carbon focus:text-paper"
      >
        {t.nav.skipToContent}
      </a>
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-4 py-2 sm:px-6">
        <div className="flex items-center gap-3">
          <NavLink
            to="/styleguide"
            className="touch-target inline-flex items-center gap-2.5 pr-2"
          >
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-[2px] border border-ink bg-duplicate text-xs font-bold text-ink">
              NL
            </span>
            <span className="type-display-wide text-lg text-ink">
              {t.brand.name}
            </span>
          </NavLink>
          <span className="hidden border-l border-rule-strong pl-3 text-xs font-medium text-ink-muted sm:inline-block">
            {t.brand.edition}
          </span>
        </div>

        <nav aria-label="Primary" className="flex items-center gap-1 sm:gap-2">
          <NavLink to="/" end className={linkClass}>
            {t.nav.landing}
          </NavLink>
          <NavLink to="/styleguide" className={linkClass}>
            {t.nav.styleguide}
          </NavLink>
          <NavLink to="/app" className={linkClass}>
            {t.nav.dashboard}
          </NavLink>

          <div
            role="group"
            aria-label={t.nav.langLabel}
            className="ml-2 inline-flex rounded-[2px] border border-ink"
          >
            <button
              type="button"
              onClick={() => setLocale('en')}
              aria-pressed={locale === 'en'}
              className={`touch-target px-2.5 text-xs font-bold cursor-pointer ${
                locale === 'en'
                  ? 'bg-ink text-paper'
                  : 'bg-paper text-ink hover:bg-carbon-tint'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLocale('ne')}
              aria-pressed={locale === 'ne'}
              className={`touch-target border-l border-ink px-2.5 text-xs font-bold cursor-pointer ${
                locale === 'ne'
                  ? 'bg-ink text-paper'
                  : 'bg-paper text-ink hover:bg-carbon-tint'
              }`}
            >
              ने
            </button>
          </div>
        </nav>
      </div>
    </header>
  );
}
