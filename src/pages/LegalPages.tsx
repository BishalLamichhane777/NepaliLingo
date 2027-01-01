import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useI18n } from '../i18n/I18nContext';
import { LandingNavbar } from '../components/landing/LandingNavbar';
import { LandingFooter } from '../components/landing/LandingFooter';

export function PrivacyPage() {
  const { t } = useI18n();
  const l = t.landing.legal;

  return (
    <div className="min-h-screen bg-surface text-ink-primary">
      <LandingNavbar />
      <main id="main-content" className="mx-auto max-w-3xl px-4 pt-28 pb-16 sm:px-6">
        <span className="inline-flex rounded-full bg-surface-aqua px-3 py-1 text-xs font-semibold text-surface-dark">
          {l.notice}
        </span>
        <h1 className="mt-4 text-3xl font-bold text-ink-primary">{l.privacyTitle}</h1>
        <p className="mt-4 text-base leading-relaxed text-ink-secondary">
          {l.privacyBody}
        </p>
        <div className="mt-8">
          <Link
            to="/"
            className="touch-target inline-flex items-center gap-2 rounded-lg border border-line-strong px-4 py-2 text-sm font-semibold text-ink-primary hover:bg-surface-tint"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            {l.backHome}
          </Link>
        </div>
      </main>
      <LandingFooter />
    </div>
  );
}

export function DataDeletionPage() {
  const { t } = useI18n();
  const l = t.landing.legal;

  return (
    <div className="min-h-screen bg-surface text-ink-primary">
      <LandingNavbar />
      <main id="main-content" className="mx-auto max-w-3xl px-4 pt-28 pb-16 sm:px-6">
        <span className="inline-flex rounded-full bg-surface-aqua px-3 py-1 text-xs font-semibold text-surface-dark">
          {l.notice}
        </span>
        <h1 className="mt-4 text-3xl font-bold text-ink-primary">{l.deletionTitle}</h1>
        <p className="mt-4 text-base leading-relaxed text-ink-secondary">
          {l.deletionBody}
        </p>
        <div className="mt-8">
          <Link
            to="/"
            className="touch-target inline-flex items-center gap-2 rounded-lg border border-line-strong px-4 py-2 text-sm font-semibold text-ink-primary hover:bg-surface-tint"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            {l.backHome}
          </Link>
        </div>
      </main>
      <LandingFooter />
    </div>
  );
}
