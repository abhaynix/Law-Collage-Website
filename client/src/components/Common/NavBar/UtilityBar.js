"use client";

import React from "react";
import LanguageToggle from "@/i18n/LanguageToggle";
import Link from "next/link";
import { Phone } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageProvider";

const focusRing =
  "rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white";

export default function UtilityBar() {
  const { t } = useLanguage();
  return (
    <div className="w-full border-b-2 border-gold-500 bg-navy-950 text-xs text-white">
      <div className="mx-auto flex h-10 max-w-[1440px] items-center justify-center gap-2 px-2 sm:gap-4 sm:px-4 md:justify-between">
        <p className="hidden whitespace-nowrap md:block xl:hidden">
          {t("top.short")}
        </p>
        <p className="hidden whitespace-nowrap xl:block">
          {t("top.long")}
        </p>
        <div className="flex items-center gap-2 sm:gap-3">
        <ul className="flex items-center divide-x divide-white/35 whitespace-nowrap">
          <li className="pr-2 sm:pr-3">
            <a href="tel:+919404449696" className={`flex items-center gap-1.5 py-1 hover:underline ${focusRing}`}>
              <Phone className="h-3.5 w-3.5" aria-hidden="true" />
              +91 94044 49696
            </a>
          </li>
          <li className="pl-2 sm:pl-3 sm:pr-3">
            <Link
              href="/academics/AdmissionProcedure"
              className={`block bg-crimson-700 px-2 py-1 font-semibold hover:bg-crimson-800 ${focusRing}`}
            >
              {t("top.admissionsOpen")}
            </Link>
          </li>
          <li className="hidden pl-3 sm:block">
            <Link href="/contact" className={`block py-1 hover:underline ${focusRing}`}>
              {t("top.contactUs")}
            </Link>
          </li>
        </ul>
        <LanguageToggle />
        </div>
      </div>
    </div>
  );
}
