import { Link } from 'react-router-dom';
import { useI18n } from '../i18n/I18nContext';
import { ParchiButton } from '../components/parchi/ParchiButton';

export function LandingPlaceholderPage() {
  const { t } = useI18n();
  return (
    <main id="main-content" className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <div className="border border-ink bg-paper p-6">
        <p className="text-xs font-bold uppercase tracking-[0.1em] text-carbon">
          {t.brand.edition}
        </p>
        <h1 className="type-display-wide mt-2 text-2xl text-ink sm:text-3xl">
          {t.placeholders.landingTitle}
        </h1>
        <p className="mt-3 text-base text-ink-muted">{t.placeholders.landingDesc}</p>
        <div className="mt-6">
          <Link to="/styleguide">
            <ParchiButton variant="primary">{t.placeholders.goStyleguide}</ParchiButton>
          </Link>
        </div>
      </div>
    </main>
  );
}

export function DashboardPlaceholderPage() {
  const { t } = useI18n();
  return (
    <main id="main-content" className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <div className="border border-ink bg-duplicate p-6">
        <p className="text-xs font-bold uppercase tracking-[0.1em] text-ink">
          {t.brand.edition}
        </p>
        <h1 className="type-display-wide mt-2 text-2xl text-ink sm:text-3xl">
          {t.placeholders.dashboardTitle}
        </h1>
        <p className="mt-3 text-base text-ink">{t.placeholders.dashboardDesc}</p>
        <div className="mt-6">
          <Link to="/styleguide">
            <ParchiButton variant="secondary">{t.placeholders.goStyleguide}</ParchiButton>
          </Link>
        </div>
      </div>
    </main>
  );
}
