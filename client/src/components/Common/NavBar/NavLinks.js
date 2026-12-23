"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Dropdown from "./Dropdown";
import { NAV_LINKS, isActivePath } from "./links";
import { useLanguage } from "@/i18n/LanguageProvider";

function NavLinks({ variant, onNavigate }) {
  const { t } = useLanguage();
  const pathname = usePathname();
  const desktop = variant === "desktop";

  return NAV_LINKS.map((item) => {
    if (item.links) {
      return <Dropdown key={item.title} data={item} variant={variant} onNavigate={onNavigate} />;
    }

    const active = isActivePath(pathname, item.path);

    return (
      <li key={item.path} className={desktop ? "flex" : undefined}>
        <Link
          href={item.path}
          onClick={onNavigate}
          aria-current={active ? "page" : undefined}
          className={`flex items-center whitespace-nowrap text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-navy-700 ${
            desktop ? "border-b-2 px-1.5 text-[13px] min-[1440px]:px-2 min-[1440px]:text-sm" : "min-h-[44px] px-3"
          } ${
            active
              ? "border-crimson-700 font-bold text-navy-900"
              : "border-transparent font-medium text-slate-900 hover:text-navy-900"
          }`}
        >
          {t(item.title)}
        </Link>
      </li>
    );
  });
}

export default NavLinks;
