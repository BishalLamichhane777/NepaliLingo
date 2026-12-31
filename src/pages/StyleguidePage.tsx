import { useState } from 'react';
import {
  AlertTriangle,
  Check,
  Copy,
  Loader2,
  Pause,
  Play,
  Receipt,
  RefreshCw,
} from 'lucide-react';
import { useI18n } from '../i18n/I18nContext';
import { formatMoney, isValidNepaliMobile } from '../lib/format';
import { ParchiButton } from '../components/parchi/ParchiButton';
import { ParchiStamp } from '../components/parchi/ParchiStamp';

const COLOR_TOKENS = [
  { key: 'paper', hex: '#FAFBF7', swatchClass: 'bg-paper border border-ink', textSample: 'text-ink' },
  { key: 'ink', hex: '#171C3A', swatchClass: 'bg-ink border border-ink', textSample: 'text-paper' },
  { key: 'carbon', hex: '#2638A8', swatchClass: 'bg-carbon border border-carbon', textSample: 'text-paper' },
  { key: 'duplicate', hex: '#F7CBD5', swatchClass: 'bg-duplicate border border-ink', textSample: 'text-ink' },
  { key: 'marigold', hex: '#F2A900', swatchClass: 'bg-marigold border border-ink', textSample: 'text-ink' },
  { key: 'stamp', hex: '#C4233F', swatchClass: 'bg-stamp border border-stamp', textSample: 'text-paper' },
  { key: 'confirmed', hex: '#1D7455', swatchClass: 'bg-confirmed border border-confirmed', textSample: 'text-paper' },
] as const;

export function StyleguidePage() {
  const { t } = useI18n();
  const sg = t.styleguide;

  const [aiPaused, setAiPaused] = useState(false);
  const [shopName, setShopName] = useState('Patan Knitwear');
  const [phone, setPhone] = useState('9841002233');
  const [zone, setZone] = useState<'inside' | 'outside' | 'courier'>('outside');
  const [copiedToken, setCopiedToken] = useState<string | null>(null);

  const phoneValid = isValidNepaliMobile(phone);

  const handleCopyHex = (hex: string) => {
    navigator.clipboard?.writeText(hex).catch(() => {});
    setCopiedToken(hex);
    window.setTimeout(() => setCopiedToken(null), 1400);
  };

  return (
    <main id="main-content" className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
      {/* Page Header — Asymmetric bill-book cover block */}
      <section className="border-b-2 border-ink pb-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="text-xs font-bold tracking-[0.12em] uppercase text-carbon">
              {sg.eyebrow}
            </p>
            <h1 className="type-display-wide mt-2 text-3xl leading-[1.08] text-ink sm:text-5xl">
              {sg.title}
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">
              {sg.subtitle}
            </p>
          </div>

          <aside
            aria-label={sg.jumpTo}
            className="border-t border-rule-strong pt-4 lg:col-span-4 lg:border-t-0 lg:border-l lg:pl-6 lg:pt-0"
          >
            <p className="text-xs font-bold tracking-[0.1em] uppercase text-ink-muted">
              {sg.jumpTo}
            </p>
            <ul className="ruled-rows mt-2 border-y border-rule">
              {[
                { href: '#tokens', label: sg.sections.tokens },
                { href: '#typography', label: sg.sections.typography },
                { href: '#motifs', label: sg.sections.motifs },
                { href: '#controls', label: sg.sections.controls },
                { href: '#states', label: sg.sections.states },
              ].map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="touch-target flex items-center justify-between py-2 text-sm font-semibold text-ink hover:text-carbon"
                  >
                    <span>{item.label}</span>
                    <span aria-hidden="true" className="text-carbon">
                      →
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>

      {/* 01. COLOR TOKENS */}
      <section id="tokens" className="scroll-mt-6 border-b border-rule-strong py-10">
        <div className="mb-6 max-w-2xl">
          <p className="text-xs font-bold tracking-[0.1em] uppercase text-carbon">
            {sg.sections.tokens}
          </p>
          <h2 className="type-display-regular mt-1 text-2xl text-ink sm:text-3xl">
            {sg.tokens.heading}
          </h2>
          <p className="mt-2 text-sm text-ink-muted sm:text-base">{sg.tokens.lead}</p>
        </div>

        <div className="ruled-rows border-y border-rule-strong">
          {COLOR_TOKENS.map((tok) => {
            const info = sg.tokens.items[tok.key];
            return (
              <div
                key={tok.key}
                className="grid grid-cols-1 items-center gap-3 py-3 sm:grid-cols-12 sm:gap-4"
              >
                <div className="flex items-center gap-3 sm:col-span-4">
                  <div
                    className={`h-11 w-14 shrink-0 rounded-[2px] flex items-center justify-center text-[11px] font-bold ${tok.swatchClass} ${tok.textSample}`}
                  >
                    Aa
                  </div>
                  <div>
                    <div className="type-display-regular text-base text-ink">
                      --color-{info.name}
                    </div>
                    <div className="tabular-price text-xs font-semibold text-carbon">
                      {tok.hex}
                    </div>
                  </div>
                </div>

                <div className="text-sm text-ink sm:col-span-6">{info.role}</div>

                <div className="sm:col-span-2 sm:text-right">
                  <button
                    type="button"
                    onClick={() => handleCopyHex(tok.hex)}
                    className="touch-target inline-flex items-center gap-1.5 rounded-[2px] border border-rule-strong px-3 py-1.5 text-xs font-semibold text-ink hover:border-carbon hover:text-carbon cursor-pointer"
                  >
                    {copiedToken === tok.hex ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-confirmed" aria-hidden="true" />
                        <span>{tok.hex}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{tok.hex}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-4 flex items-start gap-2.5 border-l-4 border-marigold bg-marigold-tint px-4 py-3 text-sm text-ink">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-ink" aria-hidden="true" />
          <p>{sg.tokens.contrastNote}</p>
        </div>
      </section>

      {/* 02. TYPOGRAPHY & TABULAR NUMERALS */}
      <section id="typography" className="scroll-mt-6 border-b border-rule-strong py-10">
        <div className="mb-6 max-w-2xl">
          <p className="text-xs font-bold tracking-[0.1em] uppercase text-carbon">
            {sg.sections.typography}
          </p>
          <h2 className="type-display-regular mt-1 text-2xl text-ink sm:text-3xl">
            {sg.typography.heading}
          </h2>
          <p className="mt-2 text-sm text-ink-muted sm:text-base">{sg.typography.lead}</p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="ruled-rows border-y border-rule-strong lg:col-span-7">
            <div className="py-4">
              <span className="text-xs font-bold uppercase tracking-[0.08em] text-carbon">
                {sg.typography.wideLabel}
              </span>
              <p className="type-display-wide mt-1.5 text-2xl leading-tight text-ink sm:text-3xl">
                {sg.typography.sampleLatinHeadline}
              </p>
              <p className="type-display-wide mt-1.5 text-2xl leading-snug text-ink sm:text-3xl" lang="ne">
                {sg.typography.sampleDevaHeadline}
              </p>
            </div>

            <div className="py-4">
              <span className="text-xs font-bold uppercase tracking-[0.08em] text-carbon">
                {sg.typography.condensedLabel}
              </span>
              <p className="type-display-condensed mt-1.5 text-xl leading-tight text-ink sm:text-2xl">
                {sg.typography.sampleLatinHeadline}
              </p>
              <p className="type-display-condensed mt-1.5 text-xl leading-snug text-ink sm:text-2xl" lang="ne">
                {sg.typography.sampleDevaHeadline}
              </p>
            </div>

            <div className="py-4">
              <span className="text-xs font-bold uppercase tracking-[0.08em] text-carbon">
                {sg.typography.bodyLabel}
              </span>
              <p className="mt-1.5 text-base text-ink">{sg.typography.sampleSubline}</p>
              <p className="mt-1 text-base text-ink-muted" lang="ne">
                {sg.typography.sampleDevaSubline}
              </p>
            </div>
          </div>

          <div className="border border-ink bg-paper p-5 lg:col-span-5">
            <h3 className="type-display-regular border-b border-rule-strong pb-2 text-base text-ink">
              {sg.typography.numeralsTitle}
            </h3>
            <dl className="ruled-rows mt-2 text-sm">
              <div className="flex items-baseline justify-between py-2.5">
                <dt className="text-ink">{sg.typography.billItem1}</dt>
                <dd className="tabular-price font-semibold text-carbon">
                  {formatMoney(2450)}
                </dd>
              </div>
              <div className="flex items-baseline justify-between py-2.5">
                <dt className="text-ink">{sg.typography.billItem2}</dt>
                <dd className="tabular-price font-semibold text-carbon">
                  {formatMoney(180)}
                </dd>
              </div>
              <div className="flex items-baseline justify-between py-2.5">
                <dt className="text-ink">{sg.typography.billItem3}</dt>
                <dd className="tabular-price font-semibold text-confirmed">
                  -{formatMoney(150)}
                </dd>
              </div>
              <div className="flex items-baseline justify-between border-t-2 border-ink pt-3 pb-1 text-base font-bold">
                <dt className="text-ink">{sg.typography.billTotal}</dt>
                <dd className="tabular-price text-lg text-carbon">
                  {formatMoney(2480)}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* 03. BILL SHEET, CARBON INK & DUPLICATE COPY */}
      <section id="motifs" className="scroll-mt-6 border-b border-rule-strong py-10">
        <div className="mb-6 max-w-2xl">
          <p className="text-xs font-bold tracking-[0.1em] uppercase text-carbon">
            {sg.sections.motifs}
          </p>
          <h2 className="type-display-regular mt-1 text-2xl text-ink sm:text-3xl">
            {sg.motifs.heading}
          </h2>
          <p className="mt-2 text-sm text-ink-muted sm:text-base">{sg.motifs.lead}</p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Original Sheet */}
          <article className="border border-ink bg-paper lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-ink px-4 py-3">
              <div>
                <span className="text-xs font-bold uppercase tracking-[0.08em] text-ink-muted">
                  {sg.motifs.originalSheet}
                </span>
                <h3 className="type-display-wide text-lg text-ink">
                  {sg.motifs.billNo}
                </h3>
              </div>
              <ParchiStamp tone="confirmed" tilted>
                {sg.motifs.stampConfirmed}
              </ParchiStamp>
            </div>

            <div className="ruled-rows px-4 py-2 text-sm">
              <div className="grid grid-cols-3 gap-2 py-2.5">
                <span className="font-semibold text-ink-muted">{sg.motifs.dateLabel}</span>
                <span className="col-span-2 font-semibold text-carbon">
                  {sg.motifs.dateValue}
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2 py-2.5">
                <span className="font-semibold text-ink-muted">{sg.motifs.buyerLabel}</span>
                <span className="col-span-2 font-semibold text-carbon">
                  {sg.motifs.buyerValue}
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2 py-2.5">
                <span className="font-semibold text-ink-muted">{sg.motifs.phoneLabel}</span>
                <span className="col-span-2 tabular-price font-semibold text-carbon">
                  {sg.motifs.phoneValue}
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2 py-2.5">
                <span className="font-semibold text-ink-muted">{sg.motifs.channelLabel}</span>
                <span className="col-span-2 font-semibold text-ink">
                  {sg.motifs.channelValue}
                </span>
              </div>
            </div>

            <div className="perforation-line my-1" aria-hidden="true" />

            <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 text-sm">
              <span className="font-semibold text-ink">{sg.typography.billTotal}</span>
              <span className="tabular-price type-display-wide text-xl text-carbon">
                {formatMoney(2480)}
              </span>
            </div>
          </article>

          {/* Pink Duplicate Copy & Stamp Specimen */}
          <div className="flex flex-col gap-4 lg:col-span-5">
            <article className="border border-ink bg-duplicate px-4 py-4">
              <div className="flex items-start justify-between gap-2 border-b border-ink pb-2.5">
                <div>
                  <span className="text-xs font-bold uppercase tracking-[0.08em] text-ink">
                    {sg.motifs.duplicateSheet}
                  </span>
                  <h3 className="type-display-wide text-lg text-ink">
                    {sg.motifs.billNo}
                  </h3>
                </div>
                <Receipt className="h-5 w-5 text-ink" aria-hidden="true" />
              </div>

              <div className="mt-3 space-y-2 text-sm text-ink">
                <p className="font-semibold">
                  {sg.typography.billItem1} —{' '}
                  <span className="tabular-price">{formatMoney(2450)}</span>
                </p>
                <p>
                  {sg.motifs.buyerValue} ·{' '}
                  <span className="tabular-price font-semibold">{sg.motifs.phoneValue}</span>
                </p>
              </div>
            </article>

            <div className="border border-rule-strong bg-paper p-4">
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.08em] text-ink-muted">
                Rubber Stamp Specimen
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <ParchiStamp tone="stamp" tilted>
                  {sg.motifs.stampDuplicate}
                </ParchiStamp>
                <ParchiStamp tone="confirmed">
                  {sg.motifs.stampConfirmed}
                </ParchiStamp>
                <ParchiStamp tone="marigold">
                  {sg.motifs.stampReview}
                </ParchiStamp>
                <ParchiStamp tone="carbon" tilted>
                  {sg.motifs.stampReceived}
                </ParchiStamp>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 04. CONTROLS & INPUTS */}
      <section id="controls" className="scroll-mt-6 border-b border-rule-strong py-10">
        <div className="mb-6 max-w-2xl">
          <p className="text-xs font-bold tracking-[0.1em] uppercase text-carbon">
            {sg.sections.controls}
          </p>
          <h2 className="type-display-regular mt-1 text-2xl text-ink sm:text-3xl">
            {sg.controls.heading}
          </h2>
          <p className="mt-2 text-sm text-ink-muted sm:text-base">{sg.controls.lead}</p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Buttons & AI Toggle */}
          <div className="space-y-8 lg:col-span-6">
            <div>
              <h3 className="type-display-regular mb-3 text-base text-ink">
                {sg.controls.buttonsTitle}
              </h3>
              <div className="flex flex-wrap gap-3">
                <ParchiButton variant="primary">{sg.controls.primaryBtn}</ParchiButton>
                <ParchiButton variant="secondary">{sg.controls.secondaryBtn}</ParchiButton>
                <ParchiButton variant="duplicate">{sg.controls.duplicateBtn}</ParchiButton>
                <ParchiButton variant="danger">{sg.controls.dangerBtn}</ParchiButton>
                <ParchiButton variant="primary" disabled>
                  {sg.controls.disabledBtn}
                </ParchiButton>
              </div>
            </div>

            <div className="border border-ink bg-paper p-4">
              <h3 className="type-display-regular text-base text-ink">
                {sg.controls.toggleTitle}
              </h3>
              <p className="mt-1 text-sm text-ink-muted">{sg.controls.toggleHint}</p>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-rule pt-4">
                <div className="flex items-center gap-2.5">
                  {aiPaused ? (
                    <Pause className="h-4 w-4 text-ink" aria-hidden="true" />
                  ) : (
                    <Play className="h-4 w-4 text-confirmed" aria-hidden="true" />
                  )}
                  <span className="text-sm font-bold text-ink">
                    {aiPaused ? sg.controls.toggleOffLabel : sg.controls.toggleOnLabel}
                  </span>
                </div>

                <button
                  type="button"
                  role="switch"
                  aria-checked={aiPaused}
                  onClick={() => setAiPaused((prev) => !prev)}
                  className={`touch-target relative inline-flex w-20 shrink-0 items-center rounded-[2px] border border-ink p-1 transition-colors cursor-pointer ${
                    aiPaused ? 'bg-marigold justify-end' : 'bg-carbon-tint justify-start'
                  }`}
                >
                  <span className="sr-only">{sg.controls.toggleTitle}</span>
                  <span
                    aria-hidden="true"
                    className={`h-8 w-8 rounded-[2px] border border-ink ${
                      aiPaused ? 'bg-ink' : 'bg-carbon'
                    }`}
                  />
                </button>
              </div>
            </div>
          </div>

          {/* Blank Bill Form Controls */}
          <form
            onSubmit={(e) => e.preventDefault()}
            className="border border-ink bg-paper p-5 lg:col-span-6"
          >
            <h3 className="type-display-regular border-b border-rule-strong pb-2 text-base text-ink">
              {sg.controls.formTitle}
            </h3>

            <div className="mt-4 space-y-4">
              <div>
                <label
                  htmlFor="sg-shop-name"
                  className="block text-xs font-bold uppercase tracking-[0.06em] text-ink"
                >
                  {sg.controls.shopNameLabel}
                </label>
                <input
                  id="sg-shop-name"
                  type="text"
                  value={shopName}
                  onChange={(e) => setShopName(e.target.value)}
                  placeholder={sg.controls.shopNamePlaceholder}
                  className="touch-target mt-1 w-full rounded-[2px] border-0 border-b-2 border-rule-strong bg-carbon-tint px-3 py-2 text-base font-semibold text-carbon placeholder:text-ink-muted/60 focus:border-carbon focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="sg-phone"
                  className="block text-xs font-bold uppercase tracking-[0.06em] text-ink"
                >
                  {sg.controls.phoneLabel}
                </label>
                <input
                  id="sg-phone"
                  type="tel"
                  inputMode="numeric"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder={sg.controls.phonePlaceholder}
                  aria-invalid={!phoneValid}
                  className={`touch-target tabular-price mt-1 w-full rounded-[2px] border-0 border-b-2 bg-carbon-tint px-3 py-2 text-base font-semibold focus:outline-none ${
                    phoneValid
                      ? 'border-confirmed text-carbon'
                      : 'border-stamp text-stamp bg-stamp-tint'
                  }`}
                />
                <p
                  className={`mt-1.5 text-xs font-semibold ${
                    phoneValid ? 'text-confirmed' : 'text-stamp'
                  }`}
                >
                  {phoneValid ? sg.controls.phoneValid : sg.controls.phoneInvalid}
                </p>
              </div>

              <div>
                <label
                  htmlFor="sg-zone"
                  className="block text-xs font-bold uppercase tracking-[0.06em] text-ink"
                >
                  {sg.controls.zoneLabel}
                </label>
                <select
                  id="sg-zone"
                  value={zone}
                  onChange={(e) =>
                    setZone(e.target.value as 'inside' | 'outside' | 'courier')
                  }
                  className="touch-target mt-1 w-full rounded-[2px] border border-rule-strong bg-paper px-3 py-2 text-base font-semibold text-carbon focus:border-carbon"
                >
                  <option value="inside">{sg.controls.zoneOptions.inside}</option>
                  <option value="outside">{sg.controls.zoneOptions.outside}</option>
                  <option value="courier">{sg.controls.zoneOptions.courier}</option>
                </select>
              </div>
            </div>
          </form>
        </div>
      </section>

      {/* 05. ORDER STATUSES & DATA STATES */}
      <section id="states" className="scroll-mt-6 py-10">
        <div className="mb-6 max-w-2xl">
          <p className="text-xs font-bold tracking-[0.1em] uppercase text-carbon">
            {sg.sections.states}
          </p>
          <h2 className="type-display-regular mt-1 text-2xl text-ink sm:text-3xl">
            {sg.states.heading}
          </h2>
          <p className="mt-2 text-sm text-ink-muted sm:text-base">{sg.states.lead}</p>
        </div>

        <div className="space-y-8">
          <div>
            <h3 className="type-display-regular mb-3 text-base text-ink">
              {sg.states.orderStatesTitle}
            </h3>
            <div className="flex flex-wrap gap-2.5 border-y border-rule-strong py-4">
              <span className="inline-flex items-center rounded-[2px] border border-rule-strong bg-paper px-3 py-1.5 text-xs font-semibold text-ink">
                {sg.states.statuses.browsing}
              </span>
              <span className="inline-flex items-center rounded-[2px] border border-carbon bg-carbon-tint px-3 py-1.5 text-xs font-semibold text-carbon">
                {sg.states.statuses.collecting}
              </span>
              <span className="inline-flex items-center rounded-[2px] border border-ink bg-paper px-3 py-1.5 text-xs font-semibold text-ink">
                {sg.states.statuses.pending}
              </span>
              <span className="inline-flex items-center rounded-[2px] border border-ink bg-marigold px-3 py-1.5 text-xs font-bold text-ink">
                {sg.states.statuses.verification}
              </span>
              <ParchiStamp tone="confirmed">{sg.states.statuses.confirmed}</ParchiStamp>
              <span className="inline-flex items-center rounded-[2px] border border-rule-strong bg-paper px-3 py-1.5 text-xs font-semibold text-ink-muted line-through">
                {sg.states.statuses.cancelled}
              </span>
              <ParchiStamp tone="stamp">{sg.states.statuses.disputed}</ParchiStamp>
              <span className="inline-flex items-center gap-1.5 rounded-[2px] border border-ink bg-duplicate px-3 py-1.5 text-xs font-bold text-ink">
                <Pause className="h-3 w-3" aria-hidden="true" />
                {sg.states.statuses.takeover}
              </span>
            </div>
          </div>

          <div>
            <h3 className="type-display-regular mb-3 text-base text-ink">
              {sg.states.dataStatesTitle}
            </h3>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="flex items-start gap-3 border border-rule-strong bg-paper p-4">
                <Loader2
                  className="mt-0.5 h-5 w-5 shrink-0 animate-spin text-carbon"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-sm font-bold text-ink">{sg.states.loadingTitle}</p>
                  <p className="mt-0.5 text-sm text-ink-muted">{sg.states.loadingDesc}</p>
                </div>
              </div>

              <div className="border border-dashed border-rule-strong bg-paper p-4">
                <p className="text-sm font-bold text-ink">{sg.states.emptyTitle}</p>
                <p className="mt-0.5 text-sm text-ink-muted">{sg.states.emptyDesc}</p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-l-4 border-stamp border-y border-r border-y-rule-strong border-r-rule-strong bg-stamp-tint p-4">
                <div>
                  <p className="text-sm font-bold text-stamp">{sg.states.errorTitle}</p>
                  <p className="mt-0.5 text-sm text-ink">{sg.states.errorDesc}</p>
                </div>
                <ParchiButton variant="secondary" className="text-xs">
                  <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                  {sg.states.retryBtn}
                </ParchiButton>
              </div>

              <div className="flex items-start gap-3 border-l-4 border-confirmed border-y border-r border-y-rule-strong border-r-rule-strong bg-confirmed-tint p-4">
                <Check className="mt-0.5 h-5 w-5 shrink-0 text-confirmed" aria-hidden="true" />
                <div>
                  <p className="text-sm font-bold text-confirmed">{sg.states.successTitle}</p>
                  <p className="mt-0.5 text-sm text-ink">{sg.states.successDesc}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
