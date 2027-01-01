import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { useI18n } from '../../i18n/I18nContext';
import { Section } from './Section';
import { SectionHeading } from './SectionHeading';

export function FaqSection() {
  const { t } = useI18n();
  const faq = t.landing.faq;
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <Section className="bg-surface-tint">
      <SectionHeading title={faq.heading} subtitle={faq.subtitle} />

      <div className="mx-auto max-w-3xl space-y-4">
        {faq.items.map((item, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div key={item.q} className="saas-card overflow-hidden">
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="touch-target flex w-full items-center justify-between gap-4 p-6 text-left text-base font-semibold text-ink-primary hover:bg-surface-mist/40 cursor-pointer"
              >
                <span>{item.q}</span>
                <ChevronDown
                  className={`h-5 w-5 shrink-0 text-ink-secondary transition-transform ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
              {isOpen && (
                <div className="border-t border-line p-6 text-sm leading-relaxed text-ink-secondary">
                  {item.a}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </Section>
  );
}
