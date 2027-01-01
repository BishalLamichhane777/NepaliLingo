import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  Inbox,
  Play,
  RotateCcw,
  Search,
  Send,
  Settings,
  ShoppingBag,
  Users,
  Zap,
} from 'lucide-react';
import instagramIcon from '../../assets/icons/instagram.svg';
import messengerIcon from '../../assets/icons/messenger.svg';
import viberIcon from '../../assets/icons/viber.svg';
import whatsappIcon from '../../assets/icons/whatsapp.svg';
import gmailIcon from '../../assets/icons/gmail.svg';
import { useI18n } from '../../i18n/I18nContext';
import { formatMoney } from '../../lib/format';
import { BrandMark } from '../common/BrandMark';
import { PlatformIcon } from './PlatformIcon';

const CHANNELS = [
  { id: 'instagram', label: 'Instagram', icon: instagramIcon },
  { id: 'messenger', label: 'Messenger', icon: messengerIcon },
  { id: 'viber', label: 'Viber', icon: viberIcon },
  { id: 'whatsapp', label: 'WhatsApp', icon: whatsappIcon },
  { id: 'gmail', label: 'Gmail', icon: gmailIcon },
] as const;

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
    <section id="top" className="relative overflow-hidden bg-surface-tint pb-12 md:pb-16">
      {/* Full-width dark atmospheric backdrop with smooth rounded bottom corners */}
      <div
        aria-hidden="true"
        className="bg-hero-dark pointer-events-none absolute inset-x-0 top-0 h-[890px] overflow-hidden rounded-b-[20px] sm:h-[740px] md:h-[818px] md:rounded-b-[40px] lg:rounded-b-[80px]"
      >
        <svg
          className="absolute inset-0 h-full w-full opacity-40"
          viewBox="0 0 1440 820"
          fill="none"
          preserveAspectRatio="none"
        >
          <path
            d="M-80 560C240 420 560 540 900 410C1140 318 1340 210 1520 260V820H-80V560Z"
            fill="url(#heroWaveLeft)"
          />
          <defs>
            <linearGradient id="heroWaveLeft" x1="0" y1="300" x2="1440" y2="700" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#0D9488" stopOpacity="0.34" />
              <stop offset="50%" stopColor="#040B14" stopOpacity="0" />
              <stop offset="100%" stopColor="#0D9488" stopOpacity="0.38" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      <div className="relative z-10 mx-auto max-w-[1140px] px-4 pt-28 md:px-6 md:pt-32">
        {/* Centered Header */}
        <div className="mx-auto max-w-5xl text-center">
          <h1 className="pt-2 text-[31px] font-bold leading-[1.08] tracking-tight text-white sm:text-[50px] md:text-[85px]">
            <span className="block">{h.title}</span>
            <span className="mt-1 block text-[#2DD4BF]">{h.titleAccent}</span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            {h.subtitle}
          </p>

          {/* CTA Buttons */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a
              href="#contact"
              className="touch-target inline-flex items-center justify-center gap-2 rounded-full bg-primary px-7 py-3 text-sm font-semibold text-white shadow-[0_8px_24px_rgba(13,148,136,0.35)] transition-colors hover:bg-[#0F766E] active:scale-[0.99] sm:text-base"
            >
              <span>{h.primaryCta}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="#demo-chat"
              className="touch-target inline-flex items-center justify-center gap-2.5 rounded-full border border-white/20 bg-white/5 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/10 sm:text-base"
            >
              <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-white text-[#050E1A]">
                <Play className="h-2.5 w-2.5 fill-current ml-0.5" aria-hidden="true" />
              </span>
              <span>{h.secondaryCta}</span>
            </a>
          </div>

          {/* 5 Official Channel Icons Row */}
          <div className="mx-auto mt-8 flex max-w-xl items-center justify-center gap-3">
            <span className="hidden h-px flex-1 bg-gradient-to-r from-transparent to-white/15 sm:block" aria-hidden="true" />
            <div className="flex flex-wrap items-center justify-center gap-3.5">
              {CHANNELS.map((ch) => (
                <PlatformIcon key={ch.id} name={ch.label} iconSrc={ch.icon} />
              ))}
            </div>
            <span className="hidden h-px flex-1 bg-gradient-to-l from-transparent to-white/15 sm:block" aria-hidden="true" />
          </div>
        </div>

        {/* Unified Inbox Product Preview Mockup */}
        <div id="demo-chat" className="mx-auto mt-10 max-w-[1040px] scroll-mt-24">
          <div className="overflow-hidden rounded-2xl border border-line/80 bg-white text-ink-primary shadow-[0_28px_70px_rgba(23,37,84,0.18)]">
            <div className="flex flex-col md:flex-row">
              {/* Left Dark Navy Sidebar (Desktop md+) */}
              <aside className="hidden w-[200px] shrink-0 flex-col justify-between bg-[#0B172A] p-4 text-white md:flex">
                <div>
                  <div className="flex items-center gap-2.5 px-2 pb-5">
                    <BrandMark className="h-7 w-7 shrink-0" />
                    <span className="text-sm font-bold tracking-tight">{t.brand.name}</span>
                  </div>

                  <div className="space-y-1 text-xs font-medium">
                    <div className="flex items-center justify-between rounded-lg bg-primary px-3 py-2 text-white">
                      <span className="flex items-center gap-2">
                        <Inbox className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Inbox</span>
                      </span>
                      <span className="rounded-full bg-white/20 px-1.5 py-0.5 text-[10px] font-bold">
                        12
                      </span>
                    </div>
                    <div className="flex items-center gap-2 rounded-lg px-3 py-2 text-slate-300">
                      <Users className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Contacts</span>
                    </div>
                    <div className="flex items-center gap-2 rounded-lg px-3 py-2 text-slate-300">
                      <Zap className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Automations</span>
                    </div>
                    <div className="flex items-center gap-2 rounded-lg px-3 py-2 text-slate-300">
                      <BarChart3 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Analytics</span>
                    </div>
                    <div className="flex items-center gap-2 rounded-lg px-3 py-2 text-slate-300">
                      <Settings className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Settings</span>
                    </div>
                  </div>
                </div>

                <div className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-[11px] text-slate-300">
                  {h.demoBadge}
                </div>
              </aside>

              {/* Right Main Workspace */}
              <div className="flex min-w-0 flex-1 flex-col bg-white">
                {/* Workspace Header & Channel Filter Pills */}
                <div className="border-b border-line px-4 py-3 md:px-5">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold text-surface-dark">Inbox</span>
                      <span className="rounded-full bg-surface-tint px-2 py-0.5 text-[11px] font-semibold text-primary md:hidden">
                        {h.demoBadge}
                      </span>
                    </div>
                    <div className="hidden items-center gap-2 rounded-lg border border-line bg-slate-50 px-3 py-1.5 text-xs text-ink-secondary sm:flex">
                      <Search className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Search conversations...</span>
                    </div>
                  </div>

                  {/* Channel Filter Bar */}
                  <div className="mt-3 flex items-center gap-2 overflow-x-auto pb-0.5">
                    <span className="shrink-0 rounded-full bg-primary px-3 py-1 text-[11px] font-semibold text-white">
                      All (24)
                    </span>
                    {CHANNELS.map((ch) => (
                      <span
                        key={ch.id}
                        className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-line bg-white px-2.5 py-1 text-[11px] font-medium text-ink-primary"
                      >
                        <img src={ch.icon} alt="" className="h-3.5 w-3.5 object-contain" aria-hidden="true" />
                        <span>{ch.label}</span>
                      </span>
                    ))}
                  </div>
                </div>

                {/* Split: Interactive Chat (Left) + Live Order Slip (Right) */}
                <div className="flex flex-col md:flex-row">
                  {/* Conversation Pane */}
                  <div className="flex flex-col bg-surface-tint/60 md:w-[60%]">
                    {/* Active Chat Header */}
                    <div className="flex items-center justify-between gap-3 border-b border-line bg-white px-4 py-2.5">
                      <div className="flex items-center gap-2.5">
                        <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-surface-dark text-xs font-bold text-accent">
                          PK
                        </span>
                        <div>
                          <p className="text-xs font-bold text-surface-dark sm:text-sm">
                            {h.chatHeaderTitle}
                          </p>
                          <p className="text-[11px] text-primary font-medium">{h.chatHeaderSub}</p>
                        </div>
                      </div>
                      <span className="rounded-full bg-surface-tint px-2.5 py-0.5 text-[10px] font-semibold text-primary">
                        AI Active
                      </span>
                    </div>

                    {/* Messages */}
                    <div
                      ref={messagesScrollRef}
                      className="max-h-[260px] space-y-3 overflow-y-auto overscroll-contain p-4 md:h-[260px] md:max-h-none"
                    >
                      {visiblePrompts.map((msg) => (
                        <div key={msg.id} className="space-y-2">
                          {/* Buyer Bubble */}
                          <div className="flex justify-end">
                            <div className="max-w-[85%] rounded-2xl rounded-tr-sm bg-surface-mist px-4 py-2 text-xs font-medium text-surface-dark sm:text-sm">
                              {msg.buyer}
                            </div>
                          </div>
                          {/* Shop AI Reply */}
                          <div className="flex justify-start">
                            <div className="max-w-[88%] rounded-2xl rounded-tl-sm border border-line bg-white px-4 py-2 text-xs text-ink-primary shadow-xs sm:text-sm">
                              {msg.reply}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Interactive Suggested Reply / Replay Bar */}
                    <div className="border-t border-line bg-white p-3 sm:px-4">
                      {nextPrompt ? (
                        <button
                          type="button"
                          onClick={() => setStepCount((c) => Math.min(h.prompts.length, c + 1))}
                          className="touch-target flex w-full items-center justify-between gap-2 rounded-xl border border-primary/30 bg-surface-tint px-4 py-2 text-left text-xs font-semibold text-primary transition-colors hover:bg-surface-mist/70 cursor-pointer sm:text-sm"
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
                            className="touch-target inline-flex items-center gap-2 rounded-lg border border-line-strong bg-white px-4 py-2 text-xs font-semibold text-ink-primary hover:bg-surface-tint cursor-pointer"
                          >
                            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                            {h.replay}
                          </button>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Live Order Slip */}
                  <div className="flex flex-col justify-between border-t border-line bg-white p-5 md:w-[40%] md:border-t-0 md:border-l">
                    <div>
                      <div className="flex items-center justify-between gap-2 border-b border-line pb-3">
                        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-surface-dark">
                          <ShoppingBag className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                          <span>{h.billTitle}</span>
                        </div>
                      </div>

                      {hasOrder && (
                        <div className="mt-3">
                          <span className="inline-flex rounded-full bg-surface-mist px-3 py-1 text-[11px] font-semibold text-surface-dark">
                            {billBuyer}
                          </span>
                        </div>
                      )}

                      <div className="mt-4 space-y-2.5 text-xs sm:text-sm">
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

                    <div className="mt-5 flex items-baseline justify-between gap-4 border-t border-line pt-4 text-sm">
                      <span className="font-bold text-surface-dark">{h.billTotalLabel}</span>
                      <span className="tabular-price text-base font-bold text-primary">
                        {formatMoney(total)}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <p className="mt-6 text-center text-sm font-medium text-ink-secondary">
            {h.caption}
          </p>
        </div>
      </div>
    </section>
  );
}
