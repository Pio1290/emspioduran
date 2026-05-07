'use client';

import { createContext, useContext, useMemo, useCallback, type ReactNode } from 'react';
import { useAppStore } from '@/lib/store/app-store';
import { useMounted } from '@/hooks/use-mounted';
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
  mounted: boolean;
}

const I18nContext = createContext<I18nContextValue | null>(null);

export function I18nProvider({ children }: { children: ReactNode }) {
  const language = useAppStore((s) => s.language);
  const setLanguage = useAppStore((s) => s.setLanguage);
  const mounted = useMounted();

  // During SSR and initial hydration, always use English to prevent mismatch.
  // After mount, switch to the persisted language from localStorage.
  const effectiveLanguage: Language = mounted ? language : 'en';

  const t = useMemo(() => translationsMap[effectiveLanguage] ?? en, [effectiveLanguage]);

  const value = useMemo(
    () => ({
      t,
      language: effectiveLanguage,
      setLanguage,
      isFilipino: effectiveLanguage === 'fil',
      isEnglish: effectiveLanguage === 'en',
      mounted,
    }),
    [t, effectiveLanguage, setLanguage, mounted]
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
      mounted: false,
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
