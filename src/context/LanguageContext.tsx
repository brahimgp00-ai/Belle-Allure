import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { en } from '../locales/en';
import { fr } from '../locales/fr';
import { ar } from '../locales/ar';

export type Language = 'en' | 'fr' | 'ar';

interface LanguageContextProps {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string, replacements?: Record<string, string | number>) => string;
  getLocalized: <T extends Record<string, any>>(obj: T, key: string) => any;
  isRtl: boolean;
}

const LanguageContext = createContext<LanguageContextProps | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() => {
    try {
      const stored = localStorage.getItem('ba_lang');
      if (stored === 'en' || stored === 'fr' || stored === 'ar') {
        return stored as Language;
      }
    } catch (e) {
      console.error('Error loading language state from localStorage:', e);
    }
    return 'fr'; // default to French since it is Casablanca's favorite
  });

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    try {
      localStorage.setItem('ba_lang', lang);
    } catch (e) {
      console.error('Error saving language state to localStorage:', e);
    }
  };

  useEffect(() => {
    const dir = language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.dir = dir;
    document.documentElement.lang = language;
  }, [language]);

  const t = (path: string, replacements?: Record<string, string | number>): string => {
    const keys = path.split('.');
    let dict: any = language === 'ar' ? ar : language === 'en' ? en : fr;
    for (const key of keys) {
      if (dict && dict[key] !== undefined) {
        dict = dict[key];
      } else {
        // fallback to French
        let fallbackDict: any = fr;
        for (const k of keys) {
          fallbackDict = fallbackDict ? fallbackDict[k] : undefined;
        }
        dict = fallbackDict || path;
        break;
      }
    }

    let result = typeof dict === 'string' ? dict : path;
    if (replacements) {
      Object.entries(replacements).forEach(([key, val]) => {
        result = result.replace(`{${key}}`, String(val));
      });
    }
    return result;
  };

  const getLocalized = <T extends Record<string, any>>(obj: T, key: string): any => {
    if (!obj) return '';
    const localizedKey = `${key}_${language}`;
    if (obj[localizedKey] !== undefined) {
      return obj[localizedKey];
    }
    return obj[key] || '';
  };

  const isRtl = language === 'ar';

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, getLocalized, isRtl }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
