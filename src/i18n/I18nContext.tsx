import { createContext, useContext, useState, type ReactNode } from 'react';
import { en } from './en';
import { ne } from './ne';

export type Locale = 'en' | 'ne';

// Deep-widen string literal types so both `en` and `ne` satisfy the same interface
type DeepStringify<T> = T extends string
  ? string
  : T extends number
    ? number
    : T extends boolean
      ? boolean
      : T extends readonly (infer U)[]
        ? readonly DeepStringify<U>[]
        : T extends Record<string, unknown>
          ? { [K in keyof T]: DeepStringify<T[K]> }
          : T;

export type TranslationDict = DeepStringify<typeof en>;

interface I18nContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: TranslationDict;
}

const I18nContext = createContext<I18nContextValue | null>(null);

export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState<Locale>('en');
  const t: TranslationDict = locale === 'en' ? en : ne;

  return (
    <I18nContext.Provider value={{ locale, setLocale, t }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n(): I18nContextValue {
  const ctx = useContext(I18nContext);
  if (!ctx) {
    throw new Error('useI18n must be used inside I18nProvider');
  }
  return ctx;
}
