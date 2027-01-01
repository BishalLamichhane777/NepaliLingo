import { Link } from 'react-router-dom';
import { Globe, Mail, Phone } from 'lucide-react';
import { useI18n } from '../../i18n/I18nContext';
import { BrandMark } from '../common/BrandMark';

interface LandingFooterProps {
  onSelectShop?: (id: string) => void;
}

export function LandingFooter({ onSelectShop }: LandingFooterProps) {
  const { t } = useI18n();
  const f = t.landing.footer;
  const shopItems = t.landing.tabs.items;

  return (
    <footer className="border-t border-surface-dark bg-surface-dark pt-12 pb-8 text-white">
      <div className="mx-auto max-w-[1140px] px-4 md:px-6">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <a href="#top" className="inline-flex items-center gap-2 font-bold text-white">
              <BrandMark className="h-8 w-8 shrink-0" />
              <span className="text-lg">{t.brand.name}</span>
            </a>
            <p className="mt-3 max-w-xs text-sm text-slate-300">{f.tagline}</p>

            <div className="mt-4 flex items-center gap-2">
              <a
                href="#contact"
                aria-label="Email placeholder"
                className="touch-target inline-flex items-center justify-center rounded-lg border border-white/15 bg-white/10 text-white transition-colors hover:border-primary hover:bg-primary"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#contact"
                aria-label="Phone placeholder"
                className="touch-target inline-flex items-center justify-center rounded-lg border border-white/15 bg-white/10 text-white transition-colors hover:border-primary hover:bg-primary"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#top"
                aria-label="Website"
                className="touch-target inline-flex items-center justify-center rounded-lg border border-white/15 bg-white/10 text-white transition-colors hover:border-primary hover:bg-primary"
              >
                <Globe className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Company Column */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-bold text-white">{f.companyTitle}</h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-300">
              <li>
                <a href="#top" className="transition-colors hover:text-accent">
                  {t.nav.home}
                </a>
              </li>
              <li>
                <a href="#how-it-works" className="transition-colors hover:text-accent">
                  {t.nav.howItWorks}
                </a>
              </li>
              <li>
                <Link to="/app" className="transition-colors hover:text-accent">
                  {t.nav.login}
                </Link>
              </li>
            </ul>
          </div>

          {/* Who it's for Column */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-bold text-white">{f.whoTitle}</h3>
            <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-slate-300">
              {shopItems.map((item) => (
                <li key={item.id}>
                  <a
                    href="#see-it-work"
                    onClick={() => onSelectShop?.(item.id)}
                    className="transition-colors hover:text-accent"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-bold text-white">{f.contactTitle}</h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-300">
              <li>{f.emailPlaceholder}</li>
              <li>{f.phonePlaceholder}</li>
              <li>{f.addressPlaceholder}</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-white/15 pt-6 text-xs text-slate-300 sm:flex-row sm:items-center">
          <p>{f.copyright}</p>
          <div className="flex items-center gap-5">
            <Link to="/privacy" className="transition-colors hover:text-accent">
              {f.privacy}
            </Link>
            <Link to="/data-deletion" className="transition-colors hover:text-accent">
              {f.dataDeletion}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
