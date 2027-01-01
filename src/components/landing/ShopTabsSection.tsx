import { Check } from 'lucide-react';
import { useI18n } from '../../i18n/I18nContext';
import { Section } from './Section';
import { SectionHeading } from './SectionHeading';

interface ShopTabsSectionProps {
  activeTabId: string;
  onTabChange: (id: string) => void;
}

export function ShopTabsSection({ activeTabId, onTabChange }: ShopTabsSectionProps) {
  const { t } = useI18n();
  const tabs = t.landing.tabs;
  const active = tabs.items.find((item) => item.id === activeTabId) ?? tabs.items[0];

  return (
    <Section id="see-it-work" className="bg-surface">
      <SectionHeading title={tabs.heading} subtitle={tabs.subtitle} />

      {/* Tab Bar — scrolls sideways on 360px */}
      <div
        role="tablist"
        aria-label={tabs.heading}
        className="flex gap-2 overflow-x-auto border-b border-line pb-2 sm:justify-center"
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
                  ? 'bg-surface-aqua text-surface-dark border border-primary/30'
                  : 'bg-surface-tint text-ink-secondary hover:bg-surface-mist hover:text-ink-primary'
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
        className="saas-card mt-6 grid grid-cols-1 items-center gap-6 p-6 lg:grid-cols-12"
      >
        <div className="lg:col-span-6">
          <span className="inline-flex rounded-full bg-surface-aqua px-3 py-1 text-xs font-semibold text-surface-dark">
            {active.label} · {tabs.badgeSuffix}
          </span>
          <h3 className="mt-4 text-xl font-bold text-ink-primary sm:text-2xl">
            {active.title}
          </h3>
          <p className="mt-2 text-sm text-ink-secondary sm:text-base">{active.desc}</p>

          <ul className="mt-6 space-y-2">
            {active.points.map((pt) => (
              <li key={pt} className="flex items-start gap-2 text-sm text-ink-primary">
                <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-surface-aqua text-primary-end">
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <span>{pt}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-6">
          <div className="overflow-hidden rounded-xl border border-line bg-surface-tint">
            <img
              src={active.image}
              alt={active.alt}
              loading="lazy"
              className="aspect-[16/10] w-full object-cover"
            />
          </div>
        </div>
      </div>
    </Section>
  );
}
