import { useState, type FormEvent } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { useI18n } from '../../i18n/I18nContext';
import { isValidNepaliMobile } from '../../lib/format';

interface FormState {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  shopName: string;
  shopType: string;
  helpWith: string;
  message: string;
}

export function ContactSection() {
  const { t } = useI18n();
  const c = t.landing.contact;
  const shopTypes = t.landing.tabs.items;

  const [form, setForm] = useState<FormState>({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    shopName: '',
    shopType: shopTypes[0].id,
    helpWith: c.helpOptions[0],
    message: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = (): boolean => {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (!form.firstName.trim()) next.firstName = c.errors.required;
    if (!form.lastName.trim()) next.lastName = c.errors.required;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = c.errors.email;
    }
    if (!isValidNepaliMobile(form.phone)) {
      next.phone = c.errors.phone;
    }
    if (!form.shopName.trim()) next.shopName = c.errors.required;
    if (!form.message.trim()) next.message = c.errors.required;

    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (validate()) {
      setSubmitted(true);
    }
  };

  const inputClass = (hasErr: boolean) =>
    `touch-target mt-1 w-full rounded-lg border px-3 py-2.5 text-sm text-brand-text bg-white placeholder:text-brand-muted/60 ${
      hasErr ? 'border-[#B91C1C]' : 'border-brand-border-strong'
    }`;

  return (
    <section id="contact" className="scroll-mt-24 bg-white py-14 sm:py-20">
      <div className="mx-auto max-w-[1140px] px-4 sm:px-6">
        <div className="rounded-2xl bg-brand-deep p-6 sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left Heading */}
            <div className="text-white lg:col-span-5">
              <h2 className="text-[36px] font-bold leading-[1.1] tracking-tight sm:text-[48px]">
                {c.heading}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-white/80 sm:text-base">
                {c.subtitle}
              </p>
            </div>

            {/* Right White Form */}
            <div className="saas-card p-5 sm:p-7 lg:col-span-7">
              {submitted ? (
                <div className="py-6 text-center">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-brand-mint text-brand-chat">
                    <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 text-xl font-bold text-brand-text">
                    {c.successTitle}
                  </h3>
                  <p className="mx-auto mt-2 max-w-md text-sm text-brand-muted">
                    {c.successDesc}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setErrors({});
                    }}
                    className="touch-target mt-6 inline-flex items-center justify-center rounded-lg bg-brand-mint px-5 py-2.5 text-sm font-semibold text-brand-text hover:bg-brand-sage cursor-pointer"
                  >
                    {c.sendAnother}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  <h3 className="text-lg font-bold text-brand-text">{c.formTitle}</h3>

                  <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="c-first" className="block text-xs font-semibold text-brand-text">
                        {c.firstName} *
                      </label>
                      <input
                        id="c-first"
                        type="text"
                        value={form.firstName}
                        onChange={(e) => setForm({ ...form, firstName: e.target.value })}
                        className={inputClass(Boolean(errors.firstName))}
                      />
                      {errors.firstName && (
                        <p className="mt-1 text-xs font-medium text-[#B91C1C]">
                          {errors.firstName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="c-last" className="block text-xs font-semibold text-brand-text">
                        {c.lastName} *
                      </label>
                      <input
                        id="c-last"
                        type="text"
                        value={form.lastName}
                        onChange={(e) => setForm({ ...form, lastName: e.target.value })}
                        className={inputClass(Boolean(errors.lastName))}
                      />
                      {errors.lastName && (
                        <p className="mt-1 text-xs font-medium text-[#B91C1C]">
                          {errors.lastName}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="c-email" className="block text-xs font-semibold text-brand-text">
                        {c.email} *
                      </label>
                      <input
                        id="c-email"
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className={inputClass(Boolean(errors.email))}
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs font-medium text-[#B91C1C]">{errors.email}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="c-phone" className="block text-xs font-semibold text-brand-text">
                        {c.phone} *
                      </label>
                      <input
                        id="c-phone"
                        type="tel"
                        inputMode="numeric"
                        placeholder={c.phonePlaceholder}
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        className={`tabular-price ${inputClass(Boolean(errors.phone))}`}
                      />
                      {errors.phone && (
                        <p className="mt-1 text-xs font-medium text-[#B91C1C]">{errors.phone}</p>
                      )}
                    </div>
                  </div>

                  <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="c-shop" className="block text-xs font-semibold text-brand-text">
                        {c.shopName} *
                      </label>
                      <input
                        id="c-shop"
                        type="text"
                        value={form.shopName}
                        onChange={(e) => setForm({ ...form, shopName: e.target.value })}
                        className={inputClass(Boolean(errors.shopName))}
                      />
                      {errors.shopName && (
                        <p className="mt-1 text-xs font-medium text-[#B91C1C]">
                          {errors.shopName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="c-type" className="block text-xs font-semibold text-brand-text">
                        {c.shopType}
                      </label>
                      <select
                        id="c-type"
                        value={form.shopType}
                        onChange={(e) => setForm({ ...form, shopType: e.target.value })}
                        className={inputClass(false)}
                      >
                        {shopTypes.map((st) => (
                          <option key={st.id} value={st.id}>
                            {st.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="mt-4">
                    <label htmlFor="c-help" className="block text-xs font-semibold text-brand-text">
                      {c.helpWith}
                    </label>
                    <select
                      id="c-help"
                      value={form.helpWith}
                      onChange={(e) => setForm({ ...form, helpWith: e.target.value })}
                      className={inputClass(false)}
                    >
                      {c.helpOptions.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="mt-4">
                    <label htmlFor="c-msg" className="block text-xs font-semibold text-brand-text">
                      {c.message} *
                    </label>
                    <textarea
                      id="c-msg"
                      rows={3}
                      placeholder={c.messagePlaceholder}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className={inputClass(Boolean(errors.message))}
                    />
                    {errors.message && (
                      <p className="mt-1 text-xs font-medium text-[#B91C1C]">{errors.message}</p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="touch-target mt-5 w-full rounded-lg bg-brand-green px-6 py-3 text-sm font-bold text-brand-text hover:bg-brand-green-hover cursor-pointer"
                  >
                    {c.submit}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
