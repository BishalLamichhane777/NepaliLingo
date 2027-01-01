import { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Link2,
  MessageSquareText,
  ReceiptText,
  ShoppingBag,
} from 'lucide-react';
import { useI18n } from '../../i18n/I18nContext';
import { Section } from './Section';
import { SectionHeading } from './SectionHeading';

const STEP_ICONS = [Link2, MessageSquareText, ReceiptText];
const STEP_DURATION_MS = 4500;

export function HowItWorksSection() {
  const { t } = useI18n();
  const hw = t.landing.howItWorks;
  const ph = hw.phone;

  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const [activeStep, setActiveStep] = useState(0);
  const [autoplayStopped, setAutoplayStopped] = useState(prefersReducedMotion);
  const [inViewport, setInViewport] = useState(false);
  const [progress, setProgress] = useState(prefersReducedMotion ? 100 : 0);

  // Per-step micro-sequence states
  const [checkedCount, setCheckedCount] = useState(prefersReducedMotion ? 3 : 1);
  const [typedLength, setTypedLength] = useState(
    prefersReducedMotion ? ph.step2Reply.length : 0
  );
  const [step3Confirmed, setStep3Confirmed] = useState(prefersReducedMotion);

  const sectionRef = useRef<HTMLDivElement | null>(null);

  // Track visibility so autoplay runs only while section is on screen
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setInViewport(true);
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        setInViewport(entries.some((e) => e.isIntersecting));
      },
      { threshold: 0.2 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  // Autoplay & thin gradient progress bar while visible and not stopped by click
  useEffect(() => {
    if (prefersReducedMotion || autoplayStopped || !inViewport) {
      if (autoplayStopped || prefersReducedMotion) {
        setProgress(100);
      }
      return;
    }

    const start = performance.now();
    setProgress(0);

    const tick = window.setInterval(() => {
      const elapsed = performance.now() - start;
      const pct = Math.min(100, (elapsed / STEP_DURATION_MS) * 100);
      setProgress(pct);
      if (elapsed >= STEP_DURATION_MS) {
        window.clearInterval(tick);
        setActiveStep((prev) => (prev + 1) % 3);
      }
    }, 50);

    return () => window.clearInterval(tick);
  }, [activeStep, autoplayStopped, inViewport, prefersReducedMotion]);

  // Step-internal micro-sequences (reset whenever activeStep changes)
  useEffect(() => {
    if (prefersReducedMotion) {
      setCheckedCount(3);
      setTypedLength(ph.step2Reply.length);
      setStep3Confirmed(true);
      return;
    }

    if (activeStep === 0) {
      setCheckedCount(1);
      const t1 = window.setTimeout(() => setCheckedCount(2), 550);
      const t2 = window.setTimeout(() => setCheckedCount(3), 1100);
      return () => {
        window.clearTimeout(t1);
        window.clearTimeout(t2);
      };
    }

    if (activeStep === 1) {
      setTypedLength(0);
      const fullLen = ph.step2Reply.length;
      let current = 0;
      const typer = window.setInterval(() => {
        current += 3;
        if (current >= fullLen) {
          setTypedLength(fullLen);
          window.clearInterval(typer);
        } else {
          setTypedLength(current);
        }
      }, 30);
      return () => window.clearInterval(typer);
    }

    if (activeStep === 2) {
      setStep3Confirmed(false);
    }
  }, [activeStep, ph.step2Reply.length, prefersReducedMotion]);

  const handleStepClick = (idx: number) => {
    setAutoplayStopped(true);
    setProgress(100);
    setActiveStep(idx);
  };

  const handleConfirmClick = () => {
    setAutoplayStopped(true);
    setProgress(100);
    setStep3Confirmed(true);
  };

  return (
    <Section id="how-it-works" className="bg-surface-tint">
      <div ref={sectionRef}>
        <SectionHeading title={hw.heading} subtitle={hw.subtitle} />

        <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
          {/* Left (Desktop) / Top (Mobile): 3 Clickable Steps */}
          <div className="flex flex-col gap-4 lg:col-span-6">
            {hw.steps.map((st, idx) => {
              const Icon = STEP_ICONS[idx % STEP_ICONS.length];
              const isActive = activeStep === idx;
              return (
                <button
                  key={st.step}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => handleStepClick(idx)}
                  className={`saas-card relative overflow-hidden flex w-full flex-col p-6 text-left transition-colors cursor-pointer ${
                    isActive
                      ? 'border-primary bg-surface ring-1 ring-primary/30'
                      : 'hover:bg-surface-mist/40'
                  }`}
                >
                  <div className="flex w-full items-center justify-between gap-2">
                    <span
                      className={`inline-flex h-10 w-10 items-center justify-center rounded-lg ${
                        isActive
                          ? 'bg-primary-gradient text-white'
                          : 'bg-surface-aqua text-primary'
                      }`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="tabular-price rounded-full bg-surface-mist px-2.5 py-0.5 text-xs font-bold text-surface-dark">
                      {st.step}
                    </span>
                  </div>

                  <h3 className="mt-4 text-lg font-bold text-ink-primary">{st.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-secondary">{st.desc}</p>

                  {/* Thin Gradient Progress Bar on Active Step */}
                  {isActive && (
                    <div
                      className="absolute inset-x-0 bottom-0 h-1 bg-surface-mist"
                      aria-hidden="true"
                    >
                      <div
                        className="bg-primary-gradient h-full transition-[width] duration-75"
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                  )}
                </button>
              );
            })}
          </div>

          {/* Right (Desktop) / Bottom (Mobile): Tall Smartphone Mockup (300 x 620px) */}
          <div className="flex justify-center lg:col-span-6">
            <div className="relative flex h-[620px] w-[300px] flex-col overflow-hidden rounded-[40px] border-[8px] border-[#101828] bg-[#101828] shadow-[0_24px_60px_rgba(14,31,61,0.22)]">
              {/* Inner Screen */}
              <div className="flex flex-1 flex-col overflow-hidden rounded-[32px] bg-surface">
                {/* Status Bar + Camera Cutout */}
                <div className="bg-primary-gradient shrink-0 px-4 pt-2 pb-3 text-white">
                  <div className="flex items-center justify-between text-[10px] font-semibold">
                    <span>9:41</span>
                    <div
                      className="h-3.5 w-16 rounded-full bg-[#101828]"
                      aria-hidden="true"
                    />
                    <div className="flex items-center gap-1" aria-hidden="true">
                      <span className="h-2 w-2 rounded-full bg-white/80" />
                      <span className="h-2 w-3 rounded-sm bg-white/90" />
                    </div>
                  </div>

                  {/* Gradient Shop Header */}
                  <div className="mt-3 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-white/20 text-[11px] font-bold">
                        PK
                      </span>
                      <span className="text-sm font-semibold">{ph.shopName}</span>
                    </div>
                    <span className="rounded-full bg-white/20 px-2.5 py-0.5 text-[10px] font-medium">
                      {ph.sampleBadge}
                    </span>
                  </div>
                </div>

                {/* Screen Content Area */}
                <div className="flex-1 overflow-hidden bg-surface-tint p-4">
                  {activeStep === 0 && (
                    <div
                      key="step-0"
                      className="phone-screen-enter flex h-full flex-col justify-between"
                    >
                      <div>
                        <p className="text-[11px] font-bold uppercase tracking-wider text-ink-secondary">
                          {ph.step1Heading}
                        </p>
                        <ul className="mt-4 space-y-3">
                          {hw.steps[0].previewItems.map((item, i) => {
                            const done = i < checkedCount;
                            return (
                              <li
                                key={item}
                                className={`flex items-center gap-2.5 rounded-xl border p-3 text-xs font-medium transition-colors ${
                                  done
                                    ? 'border-line bg-surface text-ink-primary'
                                    : 'border-dashed border-line bg-surface/50 text-ink-secondary'
                                }`}
                              >
                                <span
                                  className={`inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                                    done
                                      ? 'bg-surface-aqua text-status-confirmed'
                                      : 'bg-surface-mist text-ink-secondary'
                                  }`}
                                >
                                  <Check className="h-3 w-3" aria-hidden="true" />
                                </span>
                                <span>{item}</span>
                              </li>
                            );
                          })}
                        </ul>
                      </div>

                      <div className="flex items-center gap-2 rounded-xl bg-surface-aqua px-3 py-2.5 text-xs font-semibold text-surface-dark">
                        <CheckCircle2
                          className="h-4 w-4 shrink-0 text-status-confirmed"
                          aria-hidden="true"
                        />
                        <span>{ph.step1Done}</span>
                      </div>
                    </div>
                  )}

                  {activeStep === 1 && (
                    <div
                      key="step-1"
                      className="phone-screen-enter flex h-full flex-col justify-between"
                    >
                      <div className="space-y-3">
                        <div className="flex justify-end">
                          <div className="max-w-[88%] rounded-2xl rounded-tr-sm bg-surface-mist px-3.5 py-2.5 text-xs font-medium text-ink-primary">
                            {ph.step2Buyer}
                          </div>
                        </div>
                        <div className="flex justify-start">
                          <div className="max-w-[92%] rounded-2xl rounded-tl-sm border border-line bg-surface px-3.5 py-2.5 text-xs text-ink-primary">
                            {ph.step2Reply.slice(0, typedLength)}
                            {typedLength < ph.step2Reply.length && (
                              <span className="ml-0.5 inline-block h-3.5 w-0.5 animate-pulse bg-primary align-middle" />
                            )}
                          </div>
                        </div>
                      </div>

                      <div
                        className={`rounded-xl border border-line bg-surface p-3.5 transition-opacity duration-300 ${
                          typedLength >= Math.min(18, ph.step2Reply.length)
                            ? 'opacity-100'
                            : 'opacity-0'
                        }`}
                      >
                        <div className="flex items-center justify-between border-b border-line pb-2 text-[11px] font-bold uppercase tracking-wider text-ink-secondary">
                          <span className="inline-flex items-center gap-1.5">
                            <ShoppingBag className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                            {ph.step2DraftTitle}
                          </span>
                          <span className="tabular-price font-bold text-primary">
                            {ph.step2DraftTotal}
                          </span>
                        </div>
                        <p className="mt-2 text-xs font-medium text-ink-primary">
                          {ph.step2DraftItem}
                        </p>
                      </div>
                    </div>
                  )}

                  {activeStep === 2 && (
                    <div
                      key="step-2"
                      className="phone-screen-enter flex h-full flex-col justify-between"
                    >
                      <div>
                        <p className="text-[11px] font-bold uppercase tracking-wider text-ink-secondary">
                          {ph.step3Heading}
                        </p>

                        <div className="mt-4 rounded-xl border border-line bg-surface p-4">
                          <div className="flex items-center justify-between text-[11px] text-ink-secondary">
                            <span>eSewa / Khalti / Fonepay</span>
                            <span className="rounded-full bg-surface-mist px-2 py-0.5 font-semibold text-surface-dark">
                              {ph.sampleBadge}
                            </span>
                          </div>
                          <p className="tabular-price mt-3 text-2xl font-bold text-ink-primary">
                            {ph.step3Amount}
                          </p>
                          <p className="mt-1 text-xs font-medium text-ink-secondary">
                            {ph.step3Ref}
                          </p>
                        </div>

                        <div className="mt-4 flex items-center justify-between rounded-xl border border-line bg-surface p-3.5">
                          {step3Confirmed ? (
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E8F5EF] px-3 py-1 text-xs font-bold text-[#1D7455]">
                              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                              {ph.step3Confirmed}
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FEF3C7] px-3 py-1 text-xs font-bold text-[#B45309]">
                              <AlertCircle className="h-4 w-4" aria-hidden="true" />
                              {ph.step3NeedsCheck}
                            </span>
                          )}
                          <span className="text-[11px] font-semibold text-ink-secondary">
                            {ph.sampleBadge}
                          </span>
                        </div>
                      </div>

                      <div className="space-y-2">
                        {!step3Confirmed ? (
                          <button
                            type="button"
                            onClick={handleConfirmClick}
                            className="bg-primary-gradient touch-target w-full rounded-xl px-4 py-2.5 text-xs font-bold text-white hover:opacity-95 active:scale-[0.99] cursor-pointer"
                          >
                            {ph.step3ConfirmBtn}
                          </button>
                        ) : (
                          <div className="rounded-xl bg-[#E8F5EF] px-3 py-2.5 text-center text-xs font-semibold text-[#1D7455]">
                            {ph.step3Note}
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>

                {/* Home Indicator Bar */}
                <div className="flex shrink-0 justify-center bg-surface-tint py-2.5" aria-hidden="true">
                  <div className="h-1 w-24 rounded-full bg-ink-primary/25" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
