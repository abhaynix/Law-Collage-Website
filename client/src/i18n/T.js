"use client";

import { useLanguage } from "./LanguageProvider";

// Lets server components show translated text.
export default function T({ k }) {
  return useLanguage().t(k);
}
