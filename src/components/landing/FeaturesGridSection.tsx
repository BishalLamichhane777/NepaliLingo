import {
  BarChart3,
  Inbox,
  Kanban,
  MapPinned,
  Package,
  PauseCircle,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { useI18n } from '../../i18n/I18nContext';

const FEATURE_ICONS = [
  Inbox,
  Kanban,
  ShieldCheck,
  Package,
  MapPinned,
  PauseCircle,
  Users,
  BarChart3,
];

export function FeaturesGridSection() {
  const { t } = useI18n();
  const f = t.landing.features;

  return (
    <section className="bg-white py-14 sm:py-20">
      <div className="mx-auto max-w-[1140px] px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-[36px] font-bold leading-[1.1] tracking-tight text-brand-text sm:text-[48px]">
            {f.heading}
          </h2>
          <p className="mt-3 text-sm text-brand-muted sm:text-base">{f.subtitle}</p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {f.items.map((item, idx) => {
            const Icon = FEATURE_ICONS[idx % FEATURE_ICONS.length];
            return (
              <div key={item.id} className="saas-card flex flex-col p-5">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-mint text-brand-chat">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  {item.soon && (
                    <span className="rounded-full border border-brand-border bg-brand-sage px-2.5 py-0.5 text-[11px] font-semibold text-brand-muted">
                      {f.comingSoon}
                    </span>
                  )}
                </div>
                <h3 className="mt-4 text-base font-bold text-brand-text">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-brand-muted">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
