import { Link } from 'react-router-dom';
import { Globe, Mail, MessageSquare, Phone } from 'lucide-react';
import { useI18n } from '../../i18n/I18nContext';

interface LandingFooterProps {
  onSelectShop?: (id: string) => void;
}

export function LandingFooter({ onSelectShop }: LandingFooterProps) {
  const { t } = useI18n();
  const f = t.landing.footer;
  const shopItems = t.landing.tabs.items;

  return (
    <footer className="border-t border-brand-border bg-white pt-12 pb-8">
      <div className="mx-auto max-w-[1140px] px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <a href="#top" className="inline-flex items-center gap-2 font-bold text-brand-text">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-brand-chat text-white">
                <MessageSquare className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="text-lg">{t.brand.name}</span>
            </a>
            <p className="mt-3 max-w-xs text-sm text-brand-muted">{f.tagline}</p>

            <div className="mt-4 flex items-center gap-2">
              <a
                href="#contact"
                aria-label="Email placeholder"
                className="touch-target inline-flex items-center justify-center rounded-lg border border-brand-border bg-brand-sage/60 text-brand-text hover:bg-brand-mint"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#contact"
                aria-label="Phone placeholder"
                className="touch-target inline-flex items-center justify-center rounded-lg border border-brand-border bg-brand-sage/60 text-brand-text hover:bg-brand-mint"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#top"
                aria-label="Website"
                className="touch-target inline-flex items-center justify-center rounded-lg border border-brand-border bg-brand-sage/60 text-brand-text hover:bg-brand-mint"
              >
                <Globe className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Company Column */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-bold text-brand-text">{f.companyTitle}</h3>
            <ul className="mt-3 space-y-2 text-sm text-brand-muted">
              <li>
                <a href="#top" className="hover:text-brand-text">
                  {t.nav.home}
                </a>
              </li>
              <li>
                <a href="#how-it-works" className="hover:text-brand-text">
                  {t.nav.howItWorks}
                </a>
              </li>
              <li>
                <Link to="/app" className="hover:text-brand-text">
                  {t.nav.login}
                </Link>
              </li>
            </ul>
          </div>

          {/* Who it's for Column */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-bold text-brand-text">{f.whoTitle}</h3>
            <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-brand-muted">
              {shopItems.map((item) => (
                <li key={item.id}>
                  <a
                    href="#see-it-work"
                    onClick={() => onSelectShop?.(item.id)}
                    className="hover:text-brand-text"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-bold text-brand-text">{f.contactTitle}</h3>
            <ul className="mt-3 space-y-2 text-sm text-brand-muted">
              <li>{f.emailPlaceholder}</li>
              <li>{f.phonePlaceholder}</li>
              <li>{f.addressPlaceholder}</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-brand-border pt-6 text-xs text-brand-muted sm:flex-row sm:items-center">
          <p>{f.copyright}</p>
          <div className="flex items-center gap-5">
            <Link to="/privacy" className="hover:text-brand-text">
              {f.privacy}
            </Link>
            <Link to="/data-deletion" className="hover:text-brand-text">
              {f.dataDeletion}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
