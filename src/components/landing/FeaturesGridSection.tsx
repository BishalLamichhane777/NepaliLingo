import {
  BarChart3,
  Inbox,
  Kanban,
  Package,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { useI18n } from '../../i18n/I18nContext';
import { Section } from './Section';
import { SectionHeading } from './SectionHeading';

const FEATURE_ICONS = [
  Inbox,
  Kanban,
  ShieldCheck,
  Package,
  Users,
  BarChart3,
];

export function FeaturesGridSection() {
  const { t } = useI18n();
  const f = t.landing.features;

  return (
    <Section className="bg-surface">
      <SectionHeading title={f.heading} subtitle={f.subtitle} />

      <div className="grid grid-cols-1 gap-4 md:gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {f.items.map((item, idx) => {
          const Icon = FEATURE_ICONS[idx % FEATURE_ICONS.length];
          return (
            <div key={item.id} className="saas-card flex flex-col p-6">
              <div className="flex items-start justify-between gap-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-surface-aqua text-primary">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                {item.soon && (
                  <span className="rounded-full border border-line bg-surface-mist px-2.5 py-0.5 text-[11px] font-semibold text-surface-dark">
                    {f.comingSoon}
                  </span>
                )}
              </div>
              <h3 className="mt-4 text-base font-bold text-ink-primary">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                {item.desc}
              </p>
            </div>
          );
        })}
      </div>
    </Section>
  );
}
