import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { useI18n } from '../../i18n/I18nContext';

export function FaqSection() {
  const { t } = useI18n();
  const faq = t.landing.faq;
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="bg-brand-sage py-14 sm:py-20">
      <div className="mx-auto max-w-[1140px] px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-[36px] font-bold leading-[1.1] tracking-tight text-brand-text sm:text-[48px]">
            {faq.heading}
          </h2>
        </div>

        <div className="mx-auto mt-8 max-w-3xl space-y-3">
          {faq.items.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.q} className="saas-card overflow-hidden">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="touch-target flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-base font-semibold text-brand-text hover:bg-brand-sage/30 cursor-pointer"
                >
                  <span>{item.q}</span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-brand-muted transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <div className="border-t border-brand-border px-5 py-4 text-sm leading-relaxed text-brand-muted">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
