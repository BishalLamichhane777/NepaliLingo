import { CheckCircle2, Link2, MessageSquareText, ReceiptText } from 'lucide-react';
import { useI18n } from '../../i18n/I18nContext';
import { Section } from './Section';
import { SectionHeading } from './SectionHeading';

const STEP_ICONS = [Link2, MessageSquareText, ReceiptText];

export function HowItWorksSection() {
  const { t } = useI18n();
  const hw = t.landing.howItWorks;

  return (
    <Section id="how-it-works" className="bg-surface-tint">
      <SectionHeading title={hw.heading} subtitle={hw.subtitle} />

      <div className="grid grid-cols-1 gap-4 md:gap-6 lg:grid-cols-3">
        {hw.steps.map((st, idx) => {
          const Icon = STEP_ICONS[idx % STEP_ICONS.length];
          return (
            <div key={st.step} className="saas-card flex flex-col justify-between p-6">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-surface-aqua text-primary">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="tabular-price rounded-full bg-surface-mist px-2.5 py-0.5 text-xs font-bold text-surface-dark">
                    {st.step}
                  </span>
                </div>

                <h3 className="mt-4 text-lg font-bold text-ink-primary">{st.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">{st.desc}</p>
              </div>

              {/* Small Screen Preview */}
              <div className="mt-6 rounded-lg border border-line bg-surface-tint p-4">
                <div className="flex items-center justify-between border-b border-line pb-2 text-[11px] font-bold text-ink-primary">
                  <span>{st.previewTitle}</span>
                  <span className="h-2 w-2 rounded-full bg-primary" aria-hidden="true" />
                </div>
                <ul className="mt-2 space-y-2">
                  {st.previewItems.map((line) => (
                    <li
                      key={line}
                      className="flex items-center gap-2 text-xs text-ink-primary"
                    >
                      <CheckCircle2
                        className="h-3.5 w-3.5 shrink-0 text-primary-end"
                        aria-hidden="true"
                      />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          );
        })}
      </div>
    </Section>
  );
}
