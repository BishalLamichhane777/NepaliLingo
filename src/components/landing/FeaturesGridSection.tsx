import { useEffect, useRef, useState } from 'react';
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

interface FeatureScreenWindowProps {
  windowTitle: string;
  sampleBadge: string;
  screenTitle: string;
  comingSoonLabel: string;
  soon: boolean;
  rows: readonly { label: string; value: string; badge: string }[];
  animKey: string;
}

function FeatureScreenWindow({
  windowTitle,
  sampleBadge,
  screenTitle,
  comingSoonLabel,
  soon,
  rows,
  animKey,
}: FeatureScreenWindowProps) {
  return (
    <div className="overflow-hidden rounded-xl border border-line-strong bg-surface shadow-[0_12px_32px_rgba(14,31,61,0.08)]">
      {/* Plain App Window Top Bar */}
      <div className="flex items-center justify-between gap-2 border-b border-line bg-surface-tint px-4 py-3">
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-line-strong" />
            <span className="h-2.5 w-2.5 rounded-full bg-line-strong" />
            <span className="h-2.5 w-2.5 rounded-full bg-line-strong" />
          </div>
          <span className="ml-2 text-xs font-semibold text-ink-secondary">
            {windowTitle}
          </span>
        </div>

        <div className="flex items-center gap-2">
          {soon && (
            <span className="rounded-full border border-line bg-surface-mist px-2.5 py-0.5 text-[11px] font-semibold text-surface-dark">
              {comingSoonLabel}
            </span>
          )}
          <span className="rounded-full bg-surface-aqua px-2.5 py-0.5 text-[11px] font-semibold text-surface-dark">
            {sampleBadge}
          </span>
        </div>
      </div>

      {/* Screen Content */}
      <div key={animKey} className="phone-screen-enter p-6">
        <div className="flex items-center justify-between border-b border-line pb-3">
          <h4 className="text-sm font-bold text-ink-primary">{screenTitle}</h4>
          <span className="text-[11px] font-medium text-ink-secondary">{sampleBadge}</span>
        </div>

        <div className="mt-4 space-y-3">
          {rows.map((row) => (
            <div
              key={row.label}
              className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-line bg-surface-tint px-4 py-3"
            >
              <div>
                <p className="text-xs font-bold text-ink-primary">{row.label}</p>
                <p className="mt-1 text-xs text-ink-secondary">{row.value}</p>
              </div>
              <span className="rounded-full bg-surface-aqua px-2.5 py-0.5 text-[11px] font-semibold text-surface-dark">
                {row.badge}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function FeaturesGridSection() {
  const { t } = useI18n();
  const f = t.landing.features;
  const [activeIndex, setActiveIndex] = useState(0);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const idx = Number((entry.target as HTMLElement).dataset.featureIndex);
            if (!Number.isNaN(idx)) {
              setActiveIndex(idx);
            }
          }
        }
      },
      {
        rootMargin: '-42% 0px -42% 0px',
        threshold: 0,
      }
    );

    for (const el of itemRefs.current) {
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  const activeFeature = f.items[activeIndex] ?? f.items[0];

  return (
    <Section className="bg-surface">
      <SectionHeading title={f.heading} subtitle={f.subtitle} />

      {/* Desktop (≥ 1024px): Sticky App Window Left + Scroll-to-Play Features Right */}
      <div className="hidden lg:grid lg:grid-cols-12 lg:items-start lg:gap-12">
        {/* Left: Sticky Plain App Window */}
        <div className="lg:sticky lg:top-28 lg:col-span-6">
          <FeatureScreenWindow
            windowTitle={f.windowTitle}
            sampleBadge={f.sampleBadge}
            screenTitle={activeFeature.screenTitle}
            comingSoonLabel={f.comingSoon}
            soon={activeFeature.soon}
            rows={activeFeature.screenRows}
            animKey={activeFeature.id}
          />
        </div>

        {/* Right: 6 Feature Blocks (~60vh each, normal scroll) */}
        <div className="lg:col-span-6">
          {f.items.map((item, idx) => {
            const Icon = FEATURE_ICONS[idx % FEATURE_ICONS.length];
            const isActive = idx === activeIndex;
            return (
              <div
                key={item.id}
                ref={(el) => {
                  itemRefs.current[idx] = el;
                }}
                data-feature-index={idx}
                className="flex min-h-[60vh] items-center"
              >
                <div
                  className={`saas-card w-full p-6 transition-opacity duration-200 ${
                    isActive
                      ? 'border-primary opacity-100 ring-1 ring-primary/25'
                      : 'opacity-45'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-lg ${
                        isActive
                          ? 'bg-primary-gradient text-white'
                          : 'bg-surface-aqua text-primary'
                      }`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    {item.soon && (
                      <span className="rounded-full border border-line bg-surface-mist px-2.5 py-0.5 text-[11px] font-semibold text-surface-dark">
                        {f.comingSoon}
                      </span>
                    )}
                  </div>
                  <h3 className="mt-4 text-xl font-bold text-ink-primary">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-base leading-relaxed text-ink-secondary">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Below 1024px: No sticky effect, each feature with its screen directly under it */}
      <div className="space-y-6 lg:hidden">
        {f.items.map((item, idx) => {
          const Icon = FEATURE_ICONS[idx % FEATURE_ICONS.length];
          return (
            <div key={item.id} className="saas-card p-6">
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

              <div className="mt-4">
                <FeatureScreenWindow
                  windowTitle={f.windowTitle}
                  sampleBadge={f.sampleBadge}
                  screenTitle={item.screenTitle}
                  comingSoonLabel={f.comingSoon}
                  soon={item.soon}
                  rows={item.screenRows}
                  animKey={`${item.id}-mobile`}
                />
              </div>
            </div>
          );
        })}
      </div>
    </Section>
  );
}
