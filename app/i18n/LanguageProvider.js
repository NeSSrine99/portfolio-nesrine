"use client";

import { createContext, useContext, useState } from "react";
import en from "./en";
import fr from "./fr";

const translations = { en, fr };
const LanguageContext = createContext(null);

export function LanguageProvider({ initialLocale, children }) {
  const [locale, setLocale] = useState(initialLocale);

  const changeLocale = (nextLocale) => {
    if (nextLocale !== "en" && nextLocale !== "fr") return;

    setLocale(nextLocale);
    document.documentElement.lang = nextLocale;
    document.cookie = `portfolio-language=${nextLocale}; path=/; max-age=31536000; samesite=lax`;
  };

  return (
    <LanguageContext.Provider
      value={{ locale, setLocale: changeLocale, t: translations[locale] }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
