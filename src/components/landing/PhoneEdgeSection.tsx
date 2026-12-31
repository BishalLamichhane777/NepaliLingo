import { Smartphone } from 'lucide-react';
import { useI18n } from '../../i18n/I18nContext';

export function PhoneEdgeSection() {
  const { t } = useI18n();
  const pe = t.landing.phoneEdge;

  return (
    <section className="bg-white py-14 sm:py-20">
      <div className="mx-auto max-w-[1140px] px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-[36px] font-bold leading-[1.1] tracking-tight text-brand-text sm:text-[48px]">
            {pe.heading}
          </h2>
          <p className="mt-3 text-sm text-brand-muted sm:text-base">{pe.subtitle}</p>
        </div>

        <div className="mt-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h3 className="text-xl font-bold text-brand-text sm:text-2xl">
              {pe.leftTitle}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-brand-muted sm:text-base">
              {pe.leftDesc}
            </p>
            <div className="mt-6">
              <a
                href="#contact"
                className="touch-target inline-flex items-center justify-center rounded-lg bg-brand-green px-5 py-3 text-sm font-semibold text-brand-text hover:bg-brand-green-hover"
              >
                {pe.cta}
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl bg-brand-deep p-6 text-white sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/15 pb-4">
                <div className="flex items-center gap-2 text-sm font-semibold">
                  <Smartphone className="h-4 w-4 text-brand-green" aria-hidden="true" />
                  <span>{pe.panelHeader}</span>
                </div>
                <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-brand-mint">
                  {pe.sampleBadge}
                </span>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {pe.stats.map((st) => (
                  <div
                    key={st.label}
                    className="rounded-xl border border-white/15 bg-white/5 p-4"
                  >
                    <p className="text-xs font-medium text-white/80">{st.label}</p>
                    <p className="tabular-price mt-2 text-3xl font-bold text-brand-green">
                      {st.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
