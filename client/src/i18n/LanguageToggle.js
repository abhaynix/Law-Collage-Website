"use client";

import React from "react";
import { useLanguage } from "./LanguageProvider";

const OPTIONS = [
  { code: "en", label: "EN", name: "English" },
  { code: "mr", label: "मराठी", name: "मराठी" },
];

export default function LanguageToggle({ tone = "dark" }) {
  const { lang, setLang } = useLanguage();
  const dark = tone === "dark";

  return (
    <div
      role="group"
      aria-label="Language / भाषा"
      className={`inline-flex shrink-0 rounded-full border p-0.5 ${dark ? "border-white/35" : "border-slate-300"}`}
    >
      {OPTIONS.map((option) => {
        const selected = lang === option.code;
        return (
          <button
            key={option.code}
            type="button"
            lang={option.code}
            aria-label={option.name}
            aria-pressed={selected}
            onClick={() => setLang(option.code)}
            className={`t-press rounded-full px-2 py-0.5 text-xs font-semibold focus-visible:outline-none focus-visible:ring-2 ${
              dark ? "focus-visible:ring-white" : "min-h-[36px] px-4 focus-visible:ring-navy-700"
            } ${
              selected
                ? dark ? "bg-white text-navy-950" : "bg-navy-900 text-white"
                : dark ? "text-white hover:bg-white/15" : "text-navy-900 hover:bg-slate-100"
            }`}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
