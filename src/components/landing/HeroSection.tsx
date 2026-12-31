import { useState } from 'react';
import { CheckCircle2, RotateCcw, Send, ShoppingBag } from 'lucide-react';
import { useI18n } from '../../i18n/I18nContext';
import { formatMoney } from '../../lib/format';

export function HeroSection() {
  const { t } = useI18n();
  const h = t.landing.hero;
  const [stepCount, setStepCount] = useState(1);

  const visiblePrompts = h.prompts.slice(0, stepCount);
  const nextPrompt = h.prompts[stepCount];

  const hasPrice = stepCount >= 1;
  const hasSize = stepCount >= 2;
  const hasOrder = stepCount >= 3;

  const p0 = h.prompts[0]?.billUpdate;
  const p1 = h.prompts[1]?.billUpdate;
  const p2 = h.prompts[2]?.billUpdate;

  const billItem = p0 && 'item' in p0 ? p0.item : '';
  const billDelivery = p0 && 'delivery' in p0 ? p0.delivery : '';
  const billVariant = p1 && 'variant' in p1 ? p1.variant : '';
  const billBuyer = p2 && 'buyer' in p2 ? p2.buyer : '';

  const itemPrice = hasPrice ? 2450 : 0;
  const deliveryPrice = hasPrice ? 180 : 0;
  const total = itemPrice + deliveryPrice;

  return (
    <section id="top" className="bg-white pt-28 pb-14 sm:pt-32 sm:pb-20">
      <div className="mx-auto max-w-[1140px] px-4 sm:px-6">
        {/* Centered Header */}
        <div className="mx-auto max-w-5xl text-center">
          <div className="flex flex-wrap items-center justify-center gap-2">
            <span className="inline-flex items-center rounded-full bg-brand-mint px-3.5 py-1 text-xs font-semibold text-brand-text">
              {h.pill1}
            </span>
            <span className="inline-flex items-center rounded-full border border-brand-border bg-brand-sage px-3.5 py-1 text-xs font-semibold text-brand-text">
              {h.pill2}
            </span>
          </div>

          <h1 className="mt-5 text-[34px] font-bold leading-[1.08] tracking-tight text-brand-text sm:text-[72px]">
            {h.title}
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-base text-brand-muted sm:text-lg">
            {h.subtitle}
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#contact"
              className="touch-target inline-flex items-center justify-center rounded-lg bg-brand-green px-6 py-3 text-sm font-semibold text-brand-text hover:bg-brand-green-hover sm:text-base"
            >
              {h.primaryCta}
            </a>
            <a
              href="#demo-chat"
              className="touch-target inline-flex items-center justify-center rounded-lg bg-brand-mint px-6 py-3 text-sm font-semibold text-brand-text hover:bg-brand-sage sm:text-base"
            >
              {h.secondaryCta}
            </a>
          </div>
        </div>

        {/* Interactive Phone-style Chat Card */}
        <div id="demo-chat" className="mx-auto mt-10 max-w-[540px] scroll-mt-24">
          <div className="overflow-hidden rounded-2xl border-2 border-brand-deep bg-white shadow-sm">
            {/* Green Chat Header */}
            <div className="flex items-center justify-between gap-3 bg-brand-chat px-4 py-3 text-white">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/15 text-xs font-bold">
                  PK
                </span>
                <div>
                  <p className="text-sm font-semibold leading-tight">{h.chatHeaderTitle}</p>
                  <p className="text-[11px] text-white/85">{h.chatHeaderSub}</p>
                </div>
              </div>
              <span className="shrink-0 whitespace-nowrap rounded-full bg-white/15 px-2.5 py-0.5 text-[10px] font-medium text-white sm:text-[11px]">
                {h.demoBadge}
              </span>
            </div>

            {/* Chat Messages */}
            <div className="space-y-3 bg-[#F7FAF8] p-4">
              {visiblePrompts.map((msg) => (
                <div key={msg.id} className="space-y-2">
                  {/* Buyer Bubble */}
                  <div className="flex justify-end">
                    <div className="max-w-[85%] rounded-2xl rounded-tr-sm bg-brand-mint px-3.5 py-2.5 text-sm font-medium text-brand-text">
                      {msg.buyer}
                    </div>
                  </div>
                  {/* Shop AI Reply */}
                  <div className="flex justify-start">
                    <div className="max-w-[88%] rounded-2xl rounded-tl-sm border border-brand-border bg-white px-3.5 py-2.5 text-sm text-brand-text">
                      {msg.reply}
                    </div>
                  </div>
                </div>
              ))}

              {/* Suggested Buyer Message Tap Area */}
              <div className="border-t border-brand-border pt-3">
                {nextPrompt ? (
                  <button
                    type="button"
                    onClick={() => setStepCount((c) => Math.min(h.prompts.length, c + 1))}
                    className="touch-target flex w-full items-center justify-between gap-2 rounded-xl border border-brand-chat/30 bg-white px-3.5 py-2.5 text-left text-sm font-semibold text-brand-chat hover:bg-brand-mint/50 cursor-pointer"
                  >
                    <span>“{nextPrompt.buyer}”</span>
                    <Send className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </button>
                ) : (
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-chat">
                      <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                      {h.billStatusReady}
                    </span>
                    <button
                      type="button"
                      onClick={() => setStepCount(1)}
                      className="touch-target inline-flex items-center gap-1.5 rounded-lg border border-brand-border-strong bg-white px-3 py-1.5 text-xs font-semibold text-brand-text hover:bg-brand-sage cursor-pointer"
                    >
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                      {h.replay}
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Live Order Bill Strip */}
            <div className="border-t border-brand-border bg-white px-4 py-3.5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-muted">
                  <ShoppingBag className="h-3.5 w-3.5 text-brand-chat" aria-hidden="true" />
                  <span>{h.billTitle}</span>
                </div>
                {hasOrder && (
                  <span className="rounded-full bg-brand-mint px-2.5 py-0.5 text-[11px] font-semibold text-brand-text">
                    {billBuyer}
                  </span>
                )}
              </div>

              <div className="mt-2.5 space-y-1.5 text-xs sm:text-sm">
                <div className="flex items-baseline justify-between gap-3">
                  <span className="shrink-0 text-brand-muted">{h.billItemLabel}</span>
                  <span className="text-right font-semibold text-brand-text">
                    {hasPrice ? (
                      <span>
                        {billItem} ·{' '}
                        <span className="tabular-price whitespace-nowrap">
                          {formatMoney(itemPrice)}
                        </span>
                      </span>
                    ) : (
                      '—'
                    )}
                  </span>
                </div>

                <div className="flex items-baseline justify-between gap-3">
                  <span className="shrink-0 text-brand-muted">{h.billSizeLabel}</span>
                  <span className="text-right font-semibold text-brand-text">
                    {hasSize ? billVariant : '—'}
                  </span>
                </div>

                <div className="flex items-baseline justify-between gap-3">
                  <span className="shrink-0 text-brand-muted">{h.billDeliveryLabel}</span>
                  <span className="text-right font-semibold text-brand-text">
                    {hasPrice ? (
                      <span>
                        {billDelivery} ·{' '}
                        <span className="tabular-price whitespace-nowrap">
                          {formatMoney(deliveryPrice)}
                        </span>
                      </span>
                    ) : (
                      '—'
                    )}
                  </span>
                </div>

                <div className="flex items-baseline justify-between gap-3 border-t border-brand-border pt-1.5">
                  <span className="font-bold text-brand-text">{h.billTotalLabel}</span>
                  <span className="tabular-price font-bold text-brand-chat">
                    {formatMoney(total)}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <p className="mt-4 text-center text-sm font-semibold text-brand-text">
            {h.caption}
          </p>
        </div>
      </div>
    </section>
  );
}
