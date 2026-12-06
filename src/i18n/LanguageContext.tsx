import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { translations, type Dict, type Lang } from './translations';

type LangContextValue = {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: Dict;
};

const LangContext = createContext<LangContextValue | null>(null);

function detectInitialLang(): Lang {
  try {
    const stored = localStorage.getItem('lang');
    if (stored === 'kz' || stored === 'ru' || stored === 'en') return stored;
    const nav = navigator.language.toLowerCase();
    if (nav.startsWith('ru')) return 'ru';
    if (nav.startsWith('kk')) return 'kz';
  } catch {
    /* ignore */
  }
  return 'en';
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(detectInitialLang);

  const setLang = (next: Lang) => {
    setLangState(next);
    try {
      localStorage.setItem('lang', next);
    } catch {
      /* ignore */
    }
  };

  useEffect(() => {
    const htmlLang = { kz: 'kk', ru: 'ru', en: 'en' }[lang];
    document.documentElement.lang = htmlLang;
  }, [lang]);

  const value = useMemo(() => ({ lang, setLang, t: translations[lang] }), [lang]);

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export function useLang() {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error('useLang must be used within LanguageProvider');
  return ctx;
}
