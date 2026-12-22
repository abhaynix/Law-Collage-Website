"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Bell, ArrowRight } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageProvider";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "/api";

export default function ScrollingAnnouncements() {
  const { t, localized } = useLanguage();
  const [announcements, setAnnouncements] = useState([]);

  useEffect(() => {
    let active = true;
    fetch(`${API_BASE_URL}/announcements`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && data?.success && Array.isArray(data.announcements)) {
          setAnnouncements(data.announcements.filter((item) => item?.text?.trim()));
        }
      })
      .catch(() => {
        // Keep fallback message silently without noisy console errors
      });
    return () => {
      active = false;
    };
  }, []);

  const items = announcements.length > 0 ? announcements : [{ id: "default" }];

  return (
    <div
      className="t-ticker-wrapper w-full bg-navy-900 border-b border-navy-800 text-slate-100"
      role="region"
      aria-label={t("ticker.label")}
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-4 flex items-center gap-3 min-h-[38px]">
        <span className="inline-flex items-center gap-1.5 shrink-0 text-xs font-semibold uppercase tracking-wider text-crimson-300 py-1.5">
          <Bell className="w-3.5 h-3.5" aria-hidden="true" />
          <span className="hidden xs:inline sm:inline">{t("ticker.notices")}</span>
        </span>

        <div className="flex-1 min-w-0 overflow-hidden py-1.5">
          <div className="t-ticker-track items-center gap-8 text-xs sm:text-sm font-medium whitespace-nowrap">
            {items.map((item, idx) => (
              <span key={`a-${item.id || item._id || idx}`} className="inline-flex items-center gap-8">
                <span className="text-slate-100">{item.id === "default" ? t("ticker.fallback") : localized(item, "text")}</span>
                <span className="w-1 h-1 rounded-full bg-crimson-500 shrink-0" aria-hidden="true" />
              </span>
            ))}
            {/* Duplicate track for seamless horizontal loop on motion-enabled devices */}
            {items.map((item, idx) => (
              <span
                key={`b-${item.id || item._id || idx}`}
                className="inline-flex items-center gap-8 motion-reduce:hidden"
                aria-hidden="true"
              >
                <span className="text-slate-100">{item.id === "default" ? t("ticker.fallback") : localized(item, "text")}</span>
                <span className="w-1 h-1 rounded-full bg-crimson-500 shrink-0" />
              </span>
            ))}
          </div>
        </div>

        <Link
          href="/notice-board"
          className="t-press t-focus shrink-0 inline-flex items-center gap-1 text-xs font-semibold text-crimson-300 hover:text-white py-1 whitespace-nowrap"
        >
          <span>{t("ticker.viewAll")}</span>
          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
