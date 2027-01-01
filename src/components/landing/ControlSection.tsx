import { useState } from 'react';
import { AlertTriangle, Pause, Play, Receipt } from 'lucide-react';
import { useI18n } from '../../i18n/I18nContext';
import { Section } from './Section';
import { SectionHeading } from './SectionHeading';

export function ControlSection() {
  const { t } = useI18n();
  const c = t.landing.control;
  const [aiPaused, setAiPaused] = useState(false);

  return (
    <Section className="bg-ai-assistant text-surface-dark">
      <SectionHeading title={c.heading} subtitle={c.subtitle} tone="light" />

      <div className="grid grid-cols-1 gap-4 md:gap-6 lg:grid-cols-2">
        {/* Card 1: Reused Payment Screenshot Flag */}
        <div className="rounded-xl border border-line bg-surface p-6 text-ink-primary shadow-[var(--shadow-card)]">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-4">
            <div className="flex items-center gap-2">
              <Receipt className="h-4 w-4 text-primary" aria-hidden="true" />
              <h3 className="text-base font-bold text-ink-primary">{c.receiptCardTitle}</h3>
            </div>
            <span className="rounded-full bg-surface-mist px-2.5 py-0.5 text-xs font-semibold text-surface-dark">
              {c.sampleLabel}
            </span>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-12">
            {/* Sample Receipt Slip Mock */}
            <div className="rounded-lg border border-dashed border-line-strong bg-surface-tint p-4 sm:col-span-5">
              <div className="flex items-center justify-between text-[11px] font-semibold text-ink-secondary">
                <span>{c.receiptWallet}</span>
                <span>{c.sampleLabel}</span>
              </div>
              <p className="tabular-price mt-4 text-xl font-bold text-ink-primary">
                {c.receiptAmount}
              </p>
              <p className="mt-2 text-xs font-medium text-ink-secondary">{c.receiptRef}</p>
            </div>

            {/* Flag Details */}
            <div className="flex flex-col justify-center sm:col-span-7">
              <div className="inline-flex w-fit items-center gap-2 rounded-full border border-[#FCA5A5] bg-[#FEF2F2] px-3 py-1 text-xs font-bold text-[#B91C1C]">
                <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{c.receiptBadge}</span>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-ink-secondary">
                {c.receiptReason}
              </p>
            </div>
          </div>
        </div>

        {/* Card 2: Working Pause AI Toggle */}
        <div className="rounded-xl border border-line bg-surface p-6 text-ink-primary shadow-[var(--shadow-card)]">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line pb-4">
            <div>
              <h3 className="text-base font-bold text-ink-primary">{c.toggleCardTitle}</h3>
              <p className="mt-2 text-xs text-ink-secondary">{c.toggleHint}</p>
            </div>

            <button
              type="button"
              role="switch"
              aria-checked={aiPaused}
              onClick={() => setAiPaused((prev) => !prev)}
              className={`touch-target inline-flex items-center gap-2 rounded-lg border px-4 py-2 text-xs font-bold transition-colors active:scale-[0.99] cursor-pointer ${
                aiPaused
                  ? 'border-[#D97706] bg-[#FEF3C7] text-ink-primary'
                  : 'border-primary bg-surface-aqua text-surface-dark'
              }`}
            >
              {aiPaused ? (
                <>
                  <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{c.togglePausedLabel}</span>
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                  <span>{c.toggleActiveLabel}</span>
                </>
              )}
            </button>
          </div>

          <div className="mt-4 space-y-2 rounded-lg bg-surface-tint p-4 text-xs sm:text-[13px]">
            <div className="flex justify-end">
              <div className="max-w-[85%] rounded-2xl rounded-tr-sm bg-surface-mist px-3 py-2 font-medium text-ink-primary">
                {c.sampleBuyerMsg}
              </div>
            </div>
            <div className="flex justify-start">
              <div
                className={`max-w-[88%] rounded-2xl rounded-tl-sm border px-3 py-2 ${
                  aiPaused
                    ? 'border-primary/40 bg-surface-aqua/70 font-semibold text-ink-primary'
                    : 'border-line bg-surface text-ink-secondary'
                }`}
              >
                {aiPaused ? c.sampleSellerMsg : c.sampleAiMsg}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
