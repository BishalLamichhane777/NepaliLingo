import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, MessageSquare, X } from 'lucide-react';
import { useI18n } from '../../i18n/I18nContext';

interface LandingNavbarProps {
  onSelectShopTab?: (tabId: string) => void;
}

export function LandingNavbar({ onSelectShopTab }: LandingNavbarProps) {
  const { locale, setLocale, t } = useI18n();
  const location = useLocation();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isNavHovered, setIsNavHovered] = useState(false);

  const dropdownRef = useRef<HTMLDivElement>(null);
  const closeTimerRef = useRef<number | null>(null);

  // ── Scroll detection (rAF-throttled, matches reference behaviour) ──────────
  useEffect(() => {
    let lastY = window.scrollY;
    let rafId = 0;

    const update = () => {
      rafId = 0;
      const y = window.scrollY;
      if (y <= 40) {
        setIsScrolled(false);
      } else if (y > lastY + 4) {
        setIsScrolled(true);
      } else if (y < lastY - 4) {
        setIsScrolled(false);
      }
      lastY = y;
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  // ── Close dropdown on outside click ───────────────────────────────────────
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  // ── Close dropdown on route change ────────────────────────────────────────
  useEffect(() => {
    setDropdownOpen(false);
    setMobileOpen(false);
  }, [location.pathname]);

  const isCompact = isScrolled && !isNavHovered;

  const shopTabs = t.landing.tabs.items;

  const openDropdown = () => {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setDropdownOpen(true);
  };

  const scheduleCloseDropdown = () => {
    if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    closeTimerRef.current = window.setTimeout(() => setDropdownOpen(false), 140);
  };

  const handleShopClick = (id: string) => {
    setDropdownOpen(false);
    setMobileOpen(false);
    onSelectShopTab?.(id);
    const el = document.getElementById('see-it-work');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header
      className={[
        'fixed top-0 left-0 right-0 z-50 flex justify-center px-4 sm:px-6 pointer-events-none',
        'transition-[padding] duration-[360ms] ease-[cubic-bezier(0.22,1,0.36,1)]',
        isCompact ? 'pt-3' : 'pt-5',
      ].join(' ')}
    >
      <nav
        onMouseEnter={() => setIsNavHovered(true)}
        onMouseLeave={() => setIsNavHovered(false)}
        className={[
          'pointer-events-auto relative w-full flex flex-col rounded-[9999px]',
          'border border-brand-border bg-white/95 backdrop-blur-xl',
          'transition-[max-width,box-shadow,padding] duration-[360ms] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-[max-width]',
          // Mobile: allow grow for the drawer (rounded-3xl when open)
          mobileOpen ? 'rounded-3xl' : 'rounded-full',
          isCompact
            ? 'max-w-4xl shadow-[0_14px_44px_rgba(11,43,32,0.18)]'
            : 'max-w-6xl shadow-[0_12px_36px_rgba(11,43,32,0.10)]',
        ].join(' ')}
      >
        {/* Mint glow blobs (purely decorative) */}
        <span aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-[inherit] overflow-hidden">
          <span className="absolute -left-8 -bottom-10 w-28 h-28 rounded-full bg-brand-green/20 blur-2xl" />
          <span className="absolute -right-8 -top-10 w-32 h-28 rounded-full bg-brand-mint/60 blur-2xl" />
        </span>

        {/* ── Top bar (always visible) ──────────────────────────── */}
        <div
          className={[
            'relative flex items-center justify-between gap-4',
            'transition-[height,padding] duration-[360ms] ease-[cubic-bezier(0.22,1,0.36,1)]',
            isCompact ? 'h-14 px-4 sm:px-5' : 'h-[70px] px-5 sm:px-7',
          ].join(' ')}
        >
          {/* Logo */}
          <a
            href="#top"
            className="relative z-10 inline-flex shrink-0 items-center gap-2 font-bold text-brand-text hover:opacity-90 transition-opacity"
          >
            <span
              className={[
                'inline-flex items-center justify-center rounded-full bg-brand-chat text-white',
                'transition-all duration-[360ms] ease-[cubic-bezier(0.22,1,0.36,1)]',
                isCompact ? 'h-7 w-7' : 'h-9 w-9',
              ].join(' ')}
            >
              <MessageSquare
                className={[
                  'transition-all duration-[360ms]',
                  isCompact ? 'h-3.5 w-3.5' : 'h-4 w-4',
                ].join(' ')}
                aria-hidden="true"
              />
            </span>
            <span
              className={[
                'tracking-tight font-display transition-all duration-[360ms] ease-[cubic-bezier(0.22,1,0.36,1)]',
                isCompact ? 'text-base' : 'text-lg',
              ].join(' ')}
            >
              {t.brand.name}
            </span>
          </a>

          {/* ── Desktop nav links ─────────────────────────────── */}
          <nav
            aria-label="Primary"
            className={[
              'relative z-10 hidden lg:flex items-center font-medium text-brand-text',
              'transition-[gap,font-size] duration-[360ms] ease-[cubic-bezier(0.22,1,0.36,1)]',
              isCompact ? 'gap-4 text-[13px]' : 'gap-5 text-sm',
            ].join(' ')}
          >
            <a
              href="#top"
              className="relative py-1 hover:text-brand-chat transition-colors whitespace-nowrap"
            >
              {t.nav.home}
            </a>

            <a
              href="#how-it-works"
              className="relative py-1 hover:text-brand-chat transition-colors whitespace-nowrap"
            >
              {t.nav.howItWorks}
            </a>

            {/* Who it's for — dropdown */}
            <div
              ref={dropdownRef}
              className="relative"
              onMouseEnter={openDropdown}
              onMouseLeave={scheduleCloseDropdown}
            >
              <button
                type="button"
                onClick={() => setDropdownOpen((o) => !o)}
                aria-expanded={dropdownOpen}
                aria-haspopup="menu"
                className="relative py-1 inline-flex items-center gap-1 hover:text-brand-chat transition-colors cursor-pointer whitespace-nowrap"
              >
                {t.nav.whoItsFor}
                <ChevronDown
                  className={[
                    'transition-transform duration-200',
                    isCompact ? 'w-3 h-3' : 'w-3.5 h-3.5',
                    dropdownOpen ? 'rotate-180' : '',
                  ].join(' ')}
                  aria-hidden="true"
                />
              </button>

              {dropdownOpen && (
                <div
                  role="menu"
                  className="absolute left-1/2 -translate-x-1/2 top-full mt-3 w-56 rounded-2xl border border-brand-border bg-white/98 backdrop-blur-xl shadow-[0_18px_45px_rgba(11,43,32,0.14)] p-1.5 z-50 nav-dropdown-enter"
                >
                  {shopTabs.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      role="menuitem"
                      onClick={() => handleShopClick(item.id)}
                      className="flex w-full items-center rounded-xl px-3 py-2.5 text-left text-sm font-medium text-brand-text hover:bg-brand-mint/70 transition-colors cursor-pointer"
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <a
              href="#contact"
              className="relative py-1 hover:text-brand-chat transition-colors whitespace-nowrap"
            >
              {t.nav.contact}
            </a>
          </nav>

          {/* ── Desktop right actions ─────────────────────────── */}
          <div className="relative z-10 hidden lg:flex items-center gap-2 shrink-0 pl-3 border-l border-brand-border">
            {/* Language toggle */}
            <div
              role="group"
              aria-label={t.nav.langLabel}
              className="inline-flex rounded-full border border-brand-border-strong bg-white/80 p-0.5"
            >
              <button
                type="button"
                onClick={() => setLocale('en')}
                aria-pressed={locale === 'en'}
                className={[
                  'rounded-full px-2.5 text-xs font-semibold cursor-pointer transition-all duration-[360ms] ease-[cubic-bezier(0.22,1,0.36,1)]',
                  isCompact ? 'min-h-[28px]' : 'min-h-[34px]',
                  locale === 'en'
                    ? 'bg-brand-deep text-white'
                    : 'text-brand-text hover:bg-brand-mint/60',
                ].join(' ')}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLocale('ne')}
                aria-pressed={locale === 'ne'}
                className={[
                  'rounded-full px-2.5 text-xs font-semibold cursor-pointer transition-all duration-[360ms] ease-[cubic-bezier(0.22,1,0.36,1)]',
                  isCompact ? 'min-h-[28px]' : 'min-h-[34px]',
                  locale === 'ne'
                    ? 'bg-brand-deep text-white'
                    : 'text-brand-text hover:bg-brand-mint/60',
                ].join(' ')}
              >
                ने
              </button>
            </div>

            <Link
              to="/app"
              className={[
                'inline-flex items-center justify-center rounded-full border border-brand-border-strong bg-white font-semibold text-brand-text hover:bg-brand-sage whitespace-nowrap',
                'transition-[padding,font-size,min-height] duration-[360ms] ease-[cubic-bezier(0.22,1,0.36,1)]',
                isCompact ? 'px-4 py-1.5 text-xs' : 'px-5 py-2.5 text-sm',
              ].join(' ')}
            >
              {t.nav.login}
            </Link>

            <a
              href="#contact"
              className={[
                'inline-flex items-center justify-center rounded-full bg-brand-green font-semibold text-brand-text hover:bg-brand-green-hover whitespace-nowrap',
                'transition-[padding,font-size] duration-[360ms] ease-[cubic-bezier(0.22,1,0.36,1)]',
                isCompact ? 'px-4 py-1.5 text-xs' : 'px-5 py-2.5 text-sm',
              ].join(' ')}
            >
              {t.nav.bookDemo}
            </a>
          </div>

          {/* ── Mobile right actions ──────────────────────────── */}
          <div className="relative z-10 flex items-center gap-2 lg:hidden">
            <button
              type="button"
              onClick={() => setLocale(locale === 'en' ? 'ne' : 'en')}
              className={[
                'inline-flex items-center justify-center rounded-full border border-brand-border-strong bg-white/80 px-2.5 text-xs font-bold text-brand-text cursor-pointer',
                'transition-all duration-[360ms] ease-[cubic-bezier(0.22,1,0.36,1)]',
                isCompact ? 'min-h-[32px]' : 'min-h-[40px]',
              ].join(' ')}
              aria-label={t.nav.langLabel}
            >
              {locale === 'en' ? 'ने' : 'EN'}
            </button>

            <button
              type="button"
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? t.nav.menuClose : t.nav.menuOpen}
              onClick={() => setMobileOpen((o) => !o)}
              className={[
                'inline-flex items-center justify-center rounded-full border border-brand-border-strong bg-white text-brand-text cursor-pointer',
                'transition-all duration-[360ms] ease-[cubic-bezier(0.22,1,0.36,1)]',
                isCompact ? 'min-h-[32px] px-2.5' : 'min-h-[40px] px-2.5',
              ].join(' ')}
            >
              {mobileOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* ── Mobile drawer ─────────────────────────────────────── */}
        {mobileOpen && (
          <div className="relative z-10 border-t border-brand-border mx-4 pb-4 pt-3 lg:hidden">
            <nav aria-label="Mobile" className="flex flex-col gap-0.5">
              <a
                href="#top"
                onClick={() => setMobileOpen(false)}
                className="flex items-center rounded-xl px-3 min-h-[44px] text-sm font-medium text-brand-text hover:bg-brand-mint/50 transition-colors"
              >
                {t.nav.home}
              </a>
              <a
                href="#how-it-works"
                onClick={() => setMobileOpen(false)}
                className="flex items-center rounded-xl px-3 min-h-[44px] text-sm font-medium text-brand-text hover:bg-brand-mint/50 transition-colors"
              >
                {t.nav.howItWorks}
              </a>
              <a
                href="#who-its-for"
                onClick={() => setMobileOpen(false)}
                className="flex items-center rounded-xl px-3 min-h-[44px] text-sm font-medium text-brand-text hover:bg-brand-mint/50 transition-colors"
              >
                {t.nav.whoItsFor}
              </a>
              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="flex items-center rounded-xl px-3 min-h-[44px] text-sm font-medium text-brand-text hover:bg-brand-mint/50 transition-colors"
              >
                {t.nav.contact}
              </a>
            </nav>

            <div className="mt-3 grid grid-cols-2 gap-2 border-t border-brand-border pt-3">
              <Link
                to="/app"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center rounded-full border border-brand-border-strong bg-white px-3 min-h-[44px] text-sm font-semibold text-brand-text"
              >
                {t.nav.login}
              </Link>
              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center rounded-full bg-brand-green px-3 min-h-[44px] text-sm font-semibold text-brand-text"
              >
                {t.nav.bookDemo}
              </a>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
