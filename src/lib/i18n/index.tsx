'use client';

import { createContext, useContext, useMemo, useCallback, type ReactNode } from 'react';
import { useAppStore } from '@/lib/store/app-store';
import { en } from './translations/en';
import { fil } from './translations/fil';
import type { Translations, Language } from './types';

const translationsMap: Record<Language, Translations> = { en, fil };

interface I18nContextValue {
  t: Translations;
  language: Language;
  setLanguage: (lang: Language) => void;
  isFilipino: boolean;
  isEnglish: boolean;
}

const I18nContext = createContext<I18nContextValue | null>(null);

export function I18nProvider({ children }: { children: ReactNode }) {
  const language = useAppStore((s) => s.language);
  const setLanguage = useAppStore((s) => s.setLanguage);

  const t = useMemo(() => translationsMap[language] ?? en, [language]);

  const value = useMemo(
    () => ({
      t,
      language,
      setLanguage,
      isFilipino: language === 'fil',
      isEnglish: language === 'en',
    }),
    [t, language, setLanguage]
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useTranslation(): I18nContextValue {
  const ctx = useContext(I18nContext);
  if (!ctx) {
    // Fallback for components rendered outside the provider
    return {
      t: en,
      language: 'en',
      setLanguage: () => {},
      isFilipino: false,
      isEnglish: true,
    };
  }
  return ctx;
}

// Utility: get a nested value from an object by dot path
export function getNestedValue(obj: Record<string, unknown>, path: string): string | undefined {
  const keys = path.split('.');
  let current: unknown = obj;
  for (const key of keys) {
    if (current && typeof current === 'object' && key in (current as Record<string, unknown>)) {
      current = (current as Record<string, unknown>)[key];
    } else {
      return undefined;
    }
  }
  return typeof current === 'string' ? current : undefined;
}

// Re-export types
export type { Translations, Language };
export { en, fil };
