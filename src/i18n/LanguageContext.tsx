/**
 * HealthWay Language Context
 * Provides English (en) localization and Web Speech API codes.
 * Strictly zero unicode emojis.
 */

import React, { createContext, useContext, useEffect, useMemo, useCallback } from 'react';
import en from './translations/en';

// Runtime is strictly locked to 'en'; (string & {}) preserves compatibility for
// unedited legacy UI branches until downstream milestones remove them.
export type Language = 'en' | (string & {});

export interface LanguageMeta {
  code: 'en';
  name: string;
  nativeName: string;
  flagText: string;
  speechCode: string;
  dir: 'ltr' | 'rtl';
  font: string;
}

export const SUPPORTED_LANGUAGES: LanguageMeta[] = [
  {
    code: 'en',
    name: 'English',
    nativeName: 'English',
    flagText: 'EN',
    speechCode: 'en-IN',
    dir: 'ltr',
    font: 'Inter, system-ui, -apple-system, sans-serif'
  }
];

const TRANSLATIONS: Record<'en', any> = { en };

export interface LanguageContextType {
  language: Language;
  lang: Language;
  langConfig: LanguageMeta;
  changeLanguage: (code: Language) => void;
  setLang: (code: Language) => void;
  t: (key: string, replacements?: Record<string, string | number>) => string;
  tr: (enText: string, _unused1?: string, _unused2?: string) => string;
  pick: <T>(options: { en: T; [k: string]: T | undefined }) => T;
  isRTL: boolean;
  supportedLanguages: LanguageMeta[];
  speechCode: string;
  isEnglish: boolean;
}

const ENGLISH_META = SUPPORTED_LANGUAGES[0];

const LanguageContext = createContext<LanguageContextType>({
  language: 'en',
  lang: 'en',
  langConfig: ENGLISH_META,
  changeLanguage: () => {},
  setLang: () => {},
  t: (key: string) => key,
  tr: (enText: string) => enText,
  pick: <T,>(options: { en: T; [k: string]: T | undefined }) => options.en,
  isRTL: false,
  supportedLanguages: SUPPORTED_LANGUAGES,
  speechCode: 'en-IN',
  isEnglish: true
});

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const language: 'en' = 'en';

  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('preferredLanguage', 'en');
      localStorage.setItem('hw_lang', 'en');

      document.documentElement.lang = 'en';
      document.documentElement.dir = ENGLISH_META.dir;

      document.body.className = document.body.className
        .split(/\s+/)
        .filter((cls) => cls && !cls.startsWith('lang-'))
        .concat('lang-en')
        .join(' ');
    }
  }, []);

  const changeLanguage = useCallback((_langCode: Language) => {
    // English-only platform: active language remains 'en'.
  }, []);

  const setLang = useCallback((langCode: Language) => {
    changeLanguage(langCode);
  }, [changeLanguage]);

  const t = useCallback((key: string, replacements: Record<string, string | number> = {}): string => {
    if (!key) return '';

    const keys = key.split('.');
    let value: any = TRANSLATIONS.en;

    for (const k of keys) {
      value = value?.[k];
      if (value === undefined) break;
    }

    if (value === undefined) {
      value = TRANSLATIONS.en?.[key];
    }

    if (typeof value === 'string' && Object.keys(replacements).length > 0) {
      return Object.entries(replacements).reduce(
        (str, [k, val]) => str.replace(new RegExp('\\{\\{' + k + '\\}\\}', 'g'), String(val)),
        value
      );
    }

    if (typeof value === 'string') {
      return value;
    }

    return key;
  }, []);

  const tr = useCallback((enText: string, _unused1?: string, _unused2?: string): string => {
    return enText;
  }, []);

  const pick = useCallback(<T,>(options: { en: T; [k: string]: T | undefined }): T => {
    return options.en;
  }, []);

  const value = useMemo<LanguageContextType>(() => ({
    language,
    lang: language,
    langConfig: ENGLISH_META,
    changeLanguage,
    setLang,
    t,
    tr,
    pick,
    isRTL: false,
    supportedLanguages: SUPPORTED_LANGUAGES,
    speechCode: ENGLISH_META.speechCode,
    isEnglish: true
  }), [changeLanguage, setLang, t, tr, pick]);

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return context;
};

export default LanguageContext;
