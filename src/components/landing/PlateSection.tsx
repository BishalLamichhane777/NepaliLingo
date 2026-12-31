import {
  BadgeDollarSign,
  ClipboardList,
  MapPin,
  PackageCheck,
  ReceiptText,
  UserCheck,
} from 'lucide-react';
import { useI18n } from '../../i18n/I18nContext';

const ICONS = [
  BadgeDollarSign,
  MapPin,
  ClipboardList,
  ReceiptText,
  UserCheck,
  PackageCheck,
];

export function PlateSection() {
  const { t } = useI18n();
  const p = t.landing.plate;

  return (
    <section id="how-it-works" className="scroll-mt-24 bg-brand-sage py-14 sm:py-20">
      <div className="mx-auto max-w-[1140px] px-4 sm:px-6">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left Sticky/Top Copy */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <h2 className="text-[36px] font-bold leading-[1.1] tracking-tight text-brand-text sm:text-[48px]">
              {p.heading}
            </h2>
            <div className="mt-6">
              <a
                href="#contact"
                className="touch-target inline-flex items-center justify-center rounded-lg bg-brand-green px-5 py-3 text-sm font-semibold text-brand-text hover:bg-brand-green-hover"
              >
                {p.cta}
              </a>
            </div>
          </div>

          {/* Right 6 Stacked Cards */}
          <div className="space-y-3.5 lg:col-span-7">
            {p.items.map((item, idx) => {
              const Icon = ICONS[idx % ICONS.length];
              return (
                <div
                  key={item.id}
                  className="saas-card flex items-start gap-4 p-4 sm:p-5"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-brand-mint text-brand-chat">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-brand-text">
                      {item.title}
                    </h3>
                    <p className="mt-0.5 text-sm text-brand-muted">{item.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
