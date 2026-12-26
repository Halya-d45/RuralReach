import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import en from '../translations/en';
import te from '../translations/te';

/**
 * Extensible language registry.
 * To add another Indian language (e.g., Hindi 'hi', Tamil 'ta'),
 * add its translation file under src/translations/ and register it here.
 */
export const SUPPORTED_LANGUAGES = [
  { code: 'en', label: 'English', nativeLabel: 'English', dict: en },
  { code: 'te', label: 'Telugu', nativeLabel: 'తెలుగు', dict: te },
];

const STORAGE_KEY = 'ruralreach_language';

const dictionaries = SUPPORTED_LANGUAGES.reduce((acc, lang) => {
  acc[lang.code] = lang.dict;
  return acc;
}, {});

function getNestedValue(obj, path) {
  return path.split('.').reduce((acc, key) => (acc && acc[key] !== undefined ? acc[key] : undefined), obj);
}

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [language, setLanguageState] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved && dictionaries[saved]) return saved;
    } catch {
      // Ignore storage access errors
    }
    return 'en';
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, language);
    } catch {
      // Ignore storage access errors
    }
    document.documentElement.lang = language;
  }, [language]);

  const setLanguage = useCallback((code) => {
    if (dictionaries[code]) {
      setLanguageState(code);
    }
  }, []);

  /**
   * Translates a dot-notation key with optional {variable} interpolation.
   * Falls back to English when a key is missing in the active language.
   */
  const t = useCallback(
    (key, params) => {
      const activeDict = dictionaries[language] || en;
      let value = getNestedValue(activeDict, key);
      if (value === undefined) {
        value = getNestedValue(en, key);
      }
      if (typeof value !== 'string') {
        return key;
      }
      if (!params) return value;
      return value.replace(/\{(\w+)\}/g, (_, token) =>
        params[token] !== undefined ? String(params[token]) : `{${token}}`
      );
    },
    [language]
  );

  /**
   * Picks localized text from sample data objects shaped like { en: '...', te: '...' }
   */
  const pickText = useCallback(
    (localizedObj) => {
      if (!localizedObj) return '';
      if (typeof localizedObj === 'string') return localizedObj;
      return localizedObj[language] || localizedObj.en || '';
    },
    [language]
  );

  const contextValue = useMemo(
    () => ({
      language,
      setLanguage,
      t,
      pickText,
      languages: SUPPORTED_LANGUAGES,
    }),
    [language, setLanguage, t, pickText]
  );

  return <LanguageContext.Provider value={contextValue}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
}

