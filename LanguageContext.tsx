'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { Language, LANGUAGE_STORAGE_KEY } from '@/lib/i18n';

interface LanguageContextValue {
  language: Language | null;
  setLanguage: (lang: Language) => void;
  hasChosen: boolean;
}

const LanguageContext = createContext<LanguageContextValue>({
  language: null,
  setLanguage: () => {},
  hasChosen: false,
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language | null>(null);
  const [hasChosen, setHasChosen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem(LANGUAGE_STORAGE_KEY) as Language | null;
    if (stored) {
      setLanguageState(stored);
      setHasChosen(true);
    }
    setMounted(true);
  }, []);

  const setLanguage = useCallback((lang: Language) => {
    localStorage.setItem(LANGUAGE_STORAGE_KEY, lang);
    setLanguageState(lang);
    setHasChosen(true);
  }, []);

  if (!mounted) return null;

  return (
    <LanguageContext.Provider value={{ language, setLanguage, hasChosen }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
