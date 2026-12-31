import { Check } from 'lucide-react';
import { useI18n } from '../../i18n/I18nContext';

export function WhySection() {
  const { t } = useI18n();
  const why = t.landing.why;

  return (
    <section className="bg-white py-14 sm:py-20">
      <div className="mx-auto max-w-[1140px] px-4 sm:px-6">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <div className="rounded-2xl bg-brand-sage p-3 sm:p-4">
              <img
                src={why.image}
                alt={why.alt}
                loading="lazy"
                className="aspect-[16/10] w-full rounded-xl object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6">
            <h2 className="text-[36px] font-bold leading-[1.1] tracking-tight text-brand-text sm:text-[48px]">
              {why.heading}
            </h2>
            <ul className="mt-6 space-y-3.5">
              {why.points.map((pt) => (
                <li key={pt} className="flex items-start gap-3 text-base text-brand-text">
                  <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-mint text-brand-chat">
                    <Check className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="font-medium">{pt}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
