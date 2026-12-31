import { useI18n } from '../../i18n/I18nContext';

interface WhoItsForSectionProps {
  onSelectShop?: (id: string) => void;
}

export function WhoItsForSection({ onSelectShop }: WhoItsForSectionProps) {
  const { t } = useI18n();
  const w = t.landing.whoItsFor;
  const items = t.landing.tabs.items;

  return (
    <section id="who-its-for" className="scroll-mt-24 bg-white py-14 sm:py-20">
      <div className="mx-auto max-w-[1140px] px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-[36px] font-bold leading-[1.1] tracking-tight text-brand-text sm:text-[48px]">
            {w.heading}
          </h2>
          <p className="mt-3 text-sm text-brand-muted sm:text-base">{w.subtitle}</p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <a
              key={item.id}
              href="#see-it-work"
              onClick={() => onSelectShop?.(item.id)}
              className="saas-card group overflow-hidden transition-colors hover:border-brand-chat/40"
            >
              <div className="overflow-hidden bg-brand-sage">
                <img
                  src={item.image}
                  alt={item.alt}
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                />
              </div>
              <div className="px-4 py-3.5 text-center">
                <h3 className="text-base font-bold text-brand-text">{item.label}</h3>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
