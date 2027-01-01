import { useEffect, useRef, useState } from 'react';
import { CheckCircle2, RotateCcw, Send, ShoppingBag } from 'lucide-react';
import { useI18n } from '../../i18n/I18nContext';
import { formatMoney } from '../../lib/format';
import { Section } from './Section';

export function HeroSection() {
  const { t } = useI18n();
  const h = t.landing.hero;
  const [stepCount, setStepCount] = useState(1);
  const messagesScrollRef = useRef<HTMLDivElement | null>(null);
  const isInitialMount = useRef(true);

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

  // Smoothly scroll only the internal message list when new messages are added
  useEffect(() => {
    if (isInitialMount.current) {
      isInitialMount.current = false;
      return;
    }
    const el = messagesScrollRef.current;
    if (!el) return;
    const reduceMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollTo({
      top: el.scrollHeight,
      behavior: reduceMotion ? 'auto' : 'smooth',
    });
  }, [stepCount]);

  return (
    <Section id="top" className="bg-hero-fade">
      {/* Centered Header */}
      <div className="mx-auto mb-8 max-w-5xl pt-8 text-center md:mb-12 md:pt-4">
        <div className="flex flex-wrap items-center justify-center gap-2">
          <span className="inline-flex items-center rounded-full border border-line bg-surface-aqua px-4 py-1 text-xs font-semibold text-surface-dark">
            {h.pill1}
          </span>
          <span className="inline-flex items-center rounded-full border border-line bg-surface-mist px-4 py-1 text-xs font-semibold text-surface-dark">
            {h.pill2}
          </span>
        </div>

        <h1 className="mt-6 text-[34px] font-bold leading-[1.08] tracking-tight text-ink-primary sm:text-[64px]">
          {h.title}
        </h1>

        <p className="mx-auto mt-4 max-w-2xl text-base text-ink-secondary sm:text-lg">
          {h.subtitle}
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <a
            href="#contact"
            className="touch-target inline-flex items-center justify-center rounded-lg bg-primary-gradient px-6 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-95 active:scale-[0.99] sm:text-base"
          >
            {h.primaryCta}
          </a>
          <a
            href="#demo-chat"
            className="touch-target inline-flex items-center justify-center rounded-lg border border-line-strong bg-surface-aqua px-6 py-3 text-sm font-semibold text-surface-dark transition-colors hover:bg-surface-mist sm:text-base"
          >
            {h.secondaryCta}
          </a>
        </div>
      </div>

      {/* Laptop Mockup (md+) / Simple Rounded Panel (< md) */}
      <div id="demo-chat" className="mx-auto max-w-[540px] scroll-mt-24 md:max-w-[900px]">
        {/* Lid / Frame */}
        <div className="overflow-hidden rounded-2xl border-2 border-surface-dark bg-surface shadow-sm md:rounded-t-[18px] md:rounded-b-none md:border-[10px] md:border-[#101828] md:bg-[#101828] md:shadow-[0_20px_50px_rgba(14,31,61,0.18)]">
          {/* Top Bezel Camera Dot (Desktop Laptop only) */}
          <div className="hidden items-center justify-center pb-2 md:flex" aria-hidden="true">
            <span className="h-1.5 w-1.5 rounded-full bg-white/30" />
          </div>

          {/* 16:10 Screen Area on Desktop */}
          <div className="flex flex-col overflow-hidden bg-surface md:aspect-[16/10] md:rounded-[6px]">
            {/* Top Chat Header */}
            <div className="bg-primary-gradient flex shrink-0 items-center justify-between gap-4 px-4 py-3 text-white md:px-6">
              <div className="flex items-center gap-2">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/15 text-xs font-bold">
                  PK
                </span>
                <div>
                  <p className="text-sm font-semibold leading-tight">{h.chatHeaderTitle}</p>
                  <p className="text-[11px] text-white/85">{h.chatHeaderSub}</p>
                </div>
              </div>
              <span className="shrink-0 whitespace-nowrap rounded-full bg-white/15 px-3 py-1 text-[10px] font-medium text-white sm:text-[11px]">
                {h.demoBadge}
              </span>
            </div>

            {/* Desktop Inbox Split: 65% Conversation (Left) | 35% Order Slip (Right) */}
            <div className="flex flex-col md:min-h-0 md:flex-1 md:flex-row">
              {/* Left: Conversation + Pinned Suggested Replies */}
              <div className="flex flex-col bg-surface-tint md:min-h-0 md:w-[65%]">
                <div
                  ref={messagesScrollRef}
                  className="max-h-[280px] space-y-4 overflow-y-auto overscroll-contain p-4 md:max-h-none md:min-h-0 md:flex-1 md:p-6"
                >
                  {visiblePrompts.map((msg) => (
                    <div key={msg.id} className="space-y-2">
                      {/* Buyer Bubble */}
                      <div className="flex justify-end">
                        <div className="max-w-[85%] rounded-2xl rounded-tr-sm bg-surface-mist px-4 py-2 text-sm font-medium text-ink-primary">
                          {msg.buyer}
                        </div>
                      </div>
                      {/* Shop AI Reply */}
                      <div className="flex justify-start">
                        <div className="max-w-[88%] rounded-2xl rounded-tl-sm border border-line bg-surface px-4 py-2 text-sm text-ink-primary">
                          {msg.reply}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Fixed Bottom Suggested Reply / Replay Bar */}
                <div className="shrink-0 border-t border-line bg-surface p-4 md:px-6">
                  {nextPrompt ? (
                    <button
                      type="button"
                      onClick={() => setStepCount((c) => Math.min(h.prompts.length, c + 1))}
                      className="touch-target flex w-full items-center justify-between gap-2 rounded-xl border border-primary/30 bg-surface-tint px-4 py-2 text-left text-sm font-semibold text-primary hover:bg-surface-mist/70 cursor-pointer"
                    >
                      <span>“{nextPrompt.buyer}”</span>
                      <Send className="h-4 w-4 shrink-0" aria-hidden="true" />
                    </button>
                  ) : (
                    <div className="flex items-center justify-between gap-4">
                      <span className="inline-flex items-center gap-2 text-xs font-semibold text-status-confirmed">
                        <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                        {h.billStatusReady}
                      </span>
                      <button
                        type="button"
                        onClick={() => setStepCount(1)}
                        className="touch-target inline-flex items-center gap-2 rounded-lg border border-line-strong bg-surface px-4 py-2 text-xs font-semibold text-ink-primary hover:bg-surface-tint cursor-pointer"
                      >
                        <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                        {h.replay}
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* Right: Live Order Slip */}
              <div className="border-t border-line bg-surface p-6 md:flex md:w-[35%] md:flex-col md:justify-between md:border-t-0 md:border-l">
                <div>
                  <div className="flex items-center justify-between gap-2 border-b border-line pb-4">
                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-ink-secondary">
                      <ShoppingBag className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                      <span>{h.billTitle}</span>
                    </div>
                  </div>

                  {hasOrder && (
                    <div className="mt-4">
                      <span className="inline-flex rounded-full bg-surface-aqua px-3 py-1 text-[11px] font-semibold text-surface-dark">
                        {billBuyer}
                      </span>
                    </div>
                  )}

                  <div className="mt-4 space-y-2 text-xs sm:text-sm">
                    <div className="flex items-baseline justify-between gap-4">
                      <span className="shrink-0 text-ink-secondary">{h.billItemLabel}</span>
                      <span className="text-right font-semibold text-ink-primary">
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

                    <div className="flex items-baseline justify-between gap-4">
                      <span className="shrink-0 text-ink-secondary">{h.billSizeLabel}</span>
                      <span className="text-right font-semibold text-ink-primary">
                        {hasSize ? billVariant : '—'}
                      </span>
                    </div>

                    <div className="flex items-baseline justify-between gap-4">
                      <span className="shrink-0 text-ink-secondary">{h.billDeliveryLabel}</span>
                      <span className="text-right font-semibold text-ink-primary">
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
                  </div>
                </div>

                <div className="mt-4 flex items-baseline justify-between gap-4 border-t border-line pt-4 text-sm">
                  <span className="font-bold text-ink-primary">{h.billTotalLabel}</span>
                  <span className="tabular-price text-base font-bold text-primary">
                    {formatMoney(total)}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Aluminium Laptop Base with Center Notch (Desktop md+ only) */}
        <div className="hidden md:block" aria-hidden="true">
          <div className="relative -mx-4 h-4 rounded-b-xl bg-gradient-to-b from-[#E5EAF0] via-[#CFD7E3] to-[#9AA7B8] shadow-[0_10px_24px_rgba(14,31,61,0.14)]">
            <div className="mx-auto h-1.5 w-24 rounded-b-md bg-[#8E9BAE]" />
          </div>
        </div>

        <p className="mt-4 text-center text-sm font-semibold text-ink-primary">
          {h.caption}
        </p>
      </div>
    </Section>
  );
}
