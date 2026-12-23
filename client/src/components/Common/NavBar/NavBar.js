"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import NavLinks from "./NavLinks";
import HamburgerIcon from "./HamburgerIcon";
import UtilityBar from "./UtilityBar";
import LanguageToggle from "@/i18n/LanguageToggle";
import { useLanguage } from "@/i18n/LanguageProvider";

const applyClass =
  "whitespace-nowrap rounded-full bg-crimson-700 px-[22px] py-2.5 text-[13px] font-bold uppercase text-white hover:bg-crimson-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy-700 focus-visible:ring-offset-2";

export default function Navbar() {
  const { t } = useLanguage();
  const [navOpen, setNavOpen] = useState(false);
  const pathname = usePathname();
  const closeNav = () => setNavOpen(false);

  useEffect(() => {
    setNavOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!navOpen) return undefined;

    const desktopQuery = window.matchMedia("(min-width: 1280px)");
    const handleResize = (event) => {
      if (event.matches) setNavOpen(false);
    };
    const handleKeyDown = (event) => {
      if (event.key === "Escape") setNavOpen(false);
    };

    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKeyDown);
    desktopQuery.addEventListener("change", handleResize);

    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", handleKeyDown);
      desktopQuery.removeEventListener("change", handleResize);
    };
  }, [navOpen]);

  return (
    <>
      {/* Tier 1 scrolls away. Tier 2 stays sticky. */}
      <UtilityBar />

      <header className="sticky top-0 z-50 w-full bg-white shadow-[0_2px_10px_rgba(0,24,88,0.08)]">
        <div className="mx-auto flex h-20 max-w-[1440px] items-center justify-between gap-2 px-3 sm:px-4">
          <Link
            href="/"
            onClick={closeNav}
            aria-label={t("brand.homeLabel")}
            className="flex min-w-0 items-center gap-2.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy-700"
          >
            <span className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full xl:h-14 xl:w-14">
              <Image
                src="https://ik.imagekit.io/sk67opnzi/collegelogonew.png"
                alt={t("brand.logo")}
                fill
                className="rounded-full object-contain"
                priority
                sizes="(max-width: 1279px) 44px, 56px"
              />
            </span>
            <span className="flex min-w-0 flex-col font-serif">
              <span className="text-[11px] leading-tight text-slate-600">
                {t("brand.trust")}
              </span>
              <span className="text-[13px] font-bold uppercase leading-tight text-navy-900 sm:text-base sm:leading-tight">
                <span className="block">{t("brand.line1")}</span>
                <span className="block">{t("brand.line2")}</span>
              </span>
              <span className="text-[11px] leading-tight text-slate-600">{t("brand.estd")}</span>
            </span>
          </Link>

          <nav aria-label={t("nav.primary")} className="hidden self-stretch xl:block">
            <ul className="flex h-full items-stretch">
              <NavLinks variant="desktop" />
            </ul>
          </nav>

          <Link href="/academics/Enquiry" className={`hidden shrink-0 xl:block ${applyClass}`}>
            {t("cta.apply")}
          </Link>

          <button
            type="button"
            className="flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-lg hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy-700 xl:hidden"
            onClick={() => setNavOpen((prev) => !prev)}
            aria-expanded={navOpen}
            aria-controls="navbar-links"
            aria-label={t(navOpen ? "nav.close" : "nav.open")}
          >
            <HamburgerIcon NavOpen={navOpen} />
          </button>
        </div>

        <nav
          id="navbar-links"
          data-open={navOpen}
          aria-label={t("nav.mobile")}
          className={`t-drawer absolute left-0 right-0 top-full max-h-[calc(100dvh-120px)] overflow-y-auto border-t border-slate-200 bg-white shadow-lg xl:hidden ${
            navOpen ? "visible" : "invisible"
          }`}
        >
          <ul className="divide-y divide-slate-100 px-3 py-2">
            <NavLinks variant="mobile" onNavigate={closeNav} />
          </ul>
          <div className="px-3 pb-4 pt-2">
            <div className="mb-3 flex justify-center">
              <LanguageToggle tone="light" />
            </div>
            <Link href="/academics/Enquiry" onClick={closeNav} className={`block text-center ${applyClass}`}>
              {t("cta.apply")}
            </Link>
          </div>
        </nav>
      </header>

      {navOpen && (
        <div
          className="t-modal-backdrop fixed inset-0 z-40 bg-slate-950/50 xl:hidden"
          onClick={closeNav}
          aria-hidden="true"
        />
      )}

      <div className="scroll-watcher" aria-hidden="true" />
    </>
  );
}
