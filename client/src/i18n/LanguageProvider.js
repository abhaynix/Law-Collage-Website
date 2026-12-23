"use client";

import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import en from "./locales/en.json";
import mr from "./locales/mr.json";

const DICTIONARIES = { en, mr };
export const STORAGE_KEY = "ssnlc-lang";

const LanguageContext = createContext(null);

export default function LanguageProvider({ children }) {
  // The server renders English. The stored choice applies after hydration.
  const [lang, setLangState] = useState("en");

  useEffect(() => {
    try {
      if (localStorage.getItem(STORAGE_KEY) === "mr") setLangState("mr");
    } catch {
      // Storage can be blocked. English stays.
    }
    const sync = (event) => {
      if (event.key === STORAGE_KEY) setLangState(event.newValue === "mr" ? "mr" : "en");
    };
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = useCallback((next) => {
    setLangState(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // The choice then lasts for this visit only.
    }
  }, []);

  // Missing Marathi falls back to English. Unknown keys (for example a server
  // error message) are shown unchanged.
  const t = useCallback((key) => DICTIONARIES[lang][key] || en[key] || key, [lang]);

  // For API records: title_mr, then title_en, then title.
  const localized = useCallback(
    (item, field) => item?.[`${field}_${lang}`]?.trim() || item?.[`${field}_en`]?.trim() || item?.[field] || "",
    [lang]
  );

  const value = useMemo(
    () => ({ lang, setLang, t, localized, locale: lang === "mr" ? "mr-IN" : "en-IN" }),
    [lang, setLang, t, localized]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useLanguage must be used inside LanguageProvider");
  return context;
}
