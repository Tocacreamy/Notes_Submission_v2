import { useState, useEffect } from "react";
import { translations, type Language } from "../lib/translations";

const useLanguage = () => {
  const [language, setLanguage] = useState<Language>(() => {
    const savedLang = localStorage.getItem("language") as Language | null;
    return savedLang || "id";
  });

  useEffect(() => {
    localStorage.setItem("language", language);
    document.documentElement.setAttribute("lang", language);
  }, [language]);

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === "id" ? "en" : "id"));
  };

  const t = (key: string, params?: Record<string, string>): string => {
    const keys = key.split(".");
    let value = translations[language];

    for (const k of keys) {
      value = value?.[k];
    }

    if (typeof value === "string" && params) {
      return value.replace(/\{\{(\w+)\}\}/g, (_, key) => params[key] || "");
    }

    return value || key;
  };

  return { language, toggleLanguage, t };
};

export default useLanguage;
