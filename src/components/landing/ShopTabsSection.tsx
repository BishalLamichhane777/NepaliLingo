import { Check } from 'lucide-react';
import { useI18n } from '../../i18n/I18nContext';

interface ShopTabsSectionProps {
  activeTabId: string;
  onTabChange: (id: string) => void;
}

export function ShopTabsSection({ activeTabId, onTabChange }: ShopTabsSectionProps) {
  const { t } = useI18n();
  const tabs = t.landing.tabs;
  const active = tabs.items.find((item) => item.id === activeTabId) ?? tabs.items[0];

  return (
    <section id="see-it-work" className="scroll-mt-24 bg-white py-14 sm:py-20">
      <div className="mx-auto max-w-[1140px] px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-[36px] font-bold leading-[1.1] tracking-tight text-brand-text sm:text-[48px]">
            {tabs.heading}
          </h2>
          <p className="mt-3 text-sm text-brand-muted sm:text-base">{tabs.subtitle}</p>
        </div>

        {/* Tab Bar — scrolls sideways on 360px */}
        <div
          role="tablist"
          aria-label={tabs.heading}
          className="mt-8 flex gap-2 overflow-x-auto border-b border-brand-border pb-2 sm:justify-center"
        >
          {tabs.items.map((item) => {
            const isSelected = item.id === active.id;
            return (
              <button
                key={item.id}
                role="tab"
                type="button"
                aria-selected={isSelected}
                onClick={() => onTabChange(item.id)}
                className={`touch-target shrink-0 rounded-lg px-4 py-2 text-sm font-semibold transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-brand-mint text-brand-text border border-brand-chat/30'
                    : 'bg-brand-sage/60 text-brand-muted hover:bg-brand-sage hover:text-brand-text'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        {/* Tab Panel */}
        <div
          role="tabpanel"
          className="saas-card mt-6 grid grid-cols-1 items-center gap-8 p-5 sm:p-8 lg:grid-cols-12"
        >
          <div className="lg:col-span-6">
            <span className="inline-flex rounded-full bg-brand-mint px-3 py-1 text-xs font-semibold text-brand-text">
              {active.label} · {tabs.badgeSuffix}
            </span>
            <h3 className="mt-3 text-xl font-bold text-brand-text sm:text-2xl">
              {active.title}
            </h3>
            <p className="mt-2 text-sm text-brand-muted sm:text-base">{active.desc}</p>

            <ul className="mt-5 space-y-2.5">
              {active.points.map((pt) => (
                <li key={pt} className="flex items-start gap-2.5 text-sm text-brand-text">
                  <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-mint text-brand-chat">
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-xl border border-brand-border bg-brand-sage">
              <img
                src={active.image}
                alt={active.alt}
                loading="lazy"
                className="aspect-[16/10] w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
