import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, Menu, MessageSquare, X } from 'lucide-react';
import { useI18n } from '../../i18n/I18nContext';

interface LandingNavbarProps {
  onSelectShopTab?: (tabId: string) => void;
}

export function LandingNavbar({ onSelectShopTab }: LandingNavbarProps) {
  const { locale, setLocale, t } = useI18n();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const shopTabs = t.landing.tabs.items;

  const handleShopClick = (id: string) => {
    setDropdownOpen(false);
    setMobileOpen(false);
    onSelectShopTab?.(id);
    const el = document.getElementById('see-it-work');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="sticky top-3 z-40 mx-auto max-w-[1140px] px-4 sm:px-6">
      <header className="rounded-xl border border-brand-border bg-brand-mint/95 px-4 py-2.5 backdrop-blur-xs">
        <div className="flex items-center justify-between gap-3">
          {/* Logo */}
          <a
            href="#top"
            className="touch-target inline-flex items-center gap-2 font-bold text-brand-text"
          >
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-brand-chat text-white">
              <MessageSquare className="h-4 w-4" aria-hidden="true" />
            </span>
            <span className="text-lg tracking-tight">{t.brand.name}</span>
          </a>

          {/* Desktop Navigation */}
          <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
            <a
              href="#top"
              className="touch-target inline-flex items-center rounded-lg px-3 text-sm font-medium text-brand-text hover:bg-white/60"
            >
              {t.nav.home}
            </a>

            <div className="relative">
              <button
                type="button"
                aria-expanded={dropdownOpen}
                onClick={() => setDropdownOpen((o) => !o)}
                className="touch-target inline-flex items-center gap-1 rounded-lg px-3 text-sm font-medium text-brand-text hover:bg-white/60 cursor-pointer"
              >
                <span>{t.nav.whoItsFor}</span>
                <ChevronDown className="h-4 w-4" aria-hidden="true" />
              </button>
              {dropdownOpen && (
                <div className="saas-card absolute left-0 top-full mt-2 w-52 p-1.5">
                  {shopTabs.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleShopClick(item.id)}
                      className="touch-target flex w-full items-center rounded-md px-3 py-2 text-left text-sm font-medium text-brand-text hover:bg-brand-mint/70 cursor-pointer"
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <a
              href="#how-it-works"
              className="touch-target inline-flex items-center rounded-lg px-3 text-sm font-medium text-brand-text hover:bg-white/60"
            >
              {t.nav.howItWorks}
            </a>
            <a
              href="#contact"
              className="touch-target inline-flex items-center rounded-lg px-3 text-sm font-medium text-brand-text hover:bg-white/60"
            >
              {t.nav.contact}
            </a>
          </nav>

          {/* Desktop Right Actions */}
          <div className="hidden items-center gap-2 lg:flex">
            <div
              role="group"
              aria-label={t.nav.langLabel}
              className="inline-flex rounded-lg border border-brand-border-strong bg-white/80 p-0.5"
            >
              <button
                type="button"
                onClick={() => setLocale('en')}
                aria-pressed={locale === 'en'}
                className={`min-h-[38px] rounded-md px-2.5 text-xs font-semibold cursor-pointer ${
                  locale === 'en'
                    ? 'bg-brand-deep text-white'
                    : 'text-brand-text hover:bg-brand-mint/60'
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLocale('ne')}
                aria-pressed={locale === 'ne'}
                className={`min-h-[38px] rounded-md px-2.5 text-xs font-semibold cursor-pointer ${
                  locale === 'ne'
                    ? 'bg-brand-deep text-white'
                    : 'text-brand-text hover:bg-brand-mint/60'
                }`}
              >
                ने
              </button>
            </div>

            <Link
              to="/app"
              className="touch-target inline-flex items-center justify-center rounded-lg border border-brand-border-strong bg-white px-4 text-sm font-semibold text-brand-text hover:bg-brand-sage"
            >
              {t.nav.login}
            </Link>
            <a
              href="#contact"
              className="touch-target inline-flex items-center justify-center rounded-lg bg-brand-green px-4 text-sm font-semibold text-brand-text hover:bg-brand-green-hover"
            >
              {t.nav.bookDemo}
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              type="button"
              onClick={() => setLocale(locale === 'en' ? 'ne' : 'en')}
              className="touch-target inline-flex items-center justify-center rounded-lg border border-brand-border-strong bg-white/80 px-2.5 text-xs font-bold text-brand-text cursor-pointer"
              aria-label={t.nav.langLabel}
            >
              {locale === 'en' ? 'ने' : 'EN'}
            </button>
            <button
              type="button"
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? t.nav.menuClose : t.nav.menuOpen}
              onClick={() => setMobileOpen((o) => !o)}
              className="touch-target inline-flex items-center justify-center rounded-lg border border-brand-border-strong bg-white px-2.5 text-brand-text cursor-pointer"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="mt-3 border-t border-brand-border pt-3 lg:hidden">
            <nav aria-label="Mobile" className="flex flex-col gap-1">
              <a
                href="#top"
                onClick={() => setMobileOpen(false)}
                className="touch-target flex items-center rounded-lg px-3 text-sm font-medium text-brand-text hover:bg-white/70"
              >
                {t.nav.home}
              </a>
              <a
                href="#who-its-for"
                onClick={() => setMobileOpen(false)}
                className="touch-target flex items-center rounded-lg px-3 text-sm font-medium text-brand-text hover:bg-white/70"
              >
                {t.nav.whoItsFor}
              </a>
              <a
                href="#how-it-works"
                onClick={() => setMobileOpen(false)}
                className="touch-target flex items-center rounded-lg px-3 text-sm font-medium text-brand-text hover:bg-white/70"
              >
                {t.nav.howItWorks}
              </a>
              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="touch-target flex items-center rounded-lg px-3 text-sm font-medium text-brand-text hover:bg-white/70"
              >
                {t.nav.contact}
              </a>
            </nav>
            <div className="mt-3 grid grid-cols-2 gap-2 border-t border-brand-border pt-3">
              <Link
                to="/app"
                onClick={() => setMobileOpen(false)}
                className="touch-target inline-flex items-center justify-center rounded-lg border border-brand-border-strong bg-white px-3 text-sm font-semibold text-brand-text"
              >
                {t.nav.login}
              </Link>
              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="touch-target inline-flex items-center justify-center rounded-lg bg-brand-green px-3 text-sm font-semibold text-brand-text"
              >
                {t.nav.bookDemo}
              </a>
            </div>
          </div>
        )}
      </header>
    </div>
  );
}
