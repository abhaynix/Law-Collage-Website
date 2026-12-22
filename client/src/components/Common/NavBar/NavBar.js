"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import NavLinks from "./NavLinks";
import Link from "next/link";
import Image from "next/image";
import HamburgerIcon from "./HamburgerIcon";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const [navOpen, setNavOpen] = useState(false);
  const pathname = usePathname();
  const [hideHeader, setHideHeader] = useState(false);
  const lastScrollY = useRef(0);
  const headerRef = useRef(null);

  useEffect(() => {
    setNavOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (navOpen) {
      document.body.style.overflow = "hidden";
      setHideHeader(false);
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [navOpen]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape" && navOpen) setNavOpen(false);
    };
    const handleClickOutside = (e) => {
      if (navOpen && !e.target.closest("#navbar-container") && !e.target.closest("#navbar-links")) {
        setNavOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("touchstart", handleClickOutside);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("touchstart", handleClickOutside);
    };
  }, [navOpen]);

  const handleScroll = useCallback(() => {
    if (navOpen) {
      setHideHeader(false);
      return;
    }
    if (typeof window === "undefined") return;

    const currentScrollY = window.scrollY;
    const scrollThreshold = 160;
    if (currentScrollY > lastScrollY.current && currentScrollY > scrollThreshold) {
      setHideHeader(true);
    } else {
      setHideHeader(false);
    }
    lastScrollY.current = currentScrollY;
  }, [navOpen]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  return (
    <>
      <header
        id="navbar-container"
        ref={headerRef}
        className={`sticky top-0 z-50 w-full bg-white border-b border-slate-200 transition-transform duration-enter ease-ui-out motion-reduce:transition-none ${
          hideHeader ? "-translate-y-full" : "translate-y-0"
        }`}
        role="banner"
      >
        {/* Institutional Masthead */}
        <div className="bg-white py-2.5 md:py-3.5 px-3 sm:px-4">
          <div className="container mx-auto max-w-7xl flex items-center justify-center relative min-w-0">
            <Link
              href="/"
              className="t-focus flex flex-col sm:flex-row items-center justify-center sm:space-x-4 group max-w-5xl mx-auto pr-11 sm:pr-0 min-w-0 rounded-lg"
              aria-label="Shri Shivajirao Nagawade Law College home"
            >
              <div className="relative w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20 shrink-0 rounded-full overflow-hidden transition-transform duration-enter ease-ui-out group-hover:scale-[1.03]">
                <Image
                  src="https://ik.imagekit.io/sk67opnzi/collegelogonew.png"
                  alt="SSNLC Logo"
                  fill
                  className="object-contain rounded-full"
                  priority={true}
                  sizes="(max-width: 640px) 56px, (max-width: 768px) 64px, 80px"
                  fetchPriority="high"
                />
              </div>
              <div className="flex flex-col text-center sm:text-left min-w-0 mt-1 sm:mt-0">
                <p className="font-serif text-[11px] sm:text-xs md:text-sm text-slate-600 truncate">
                  Tuljabhavani Seva Pratishthan (TSP&apos;s)
                </p>
                <p className="font-bold font-serif text-sm sm:text-base md:text-xl text-navy-900 tracking-tight leading-snug break-words">
                  SHRI SHIVAJIRAO NAGAWADE LAW COLLEGE
                </p>
                <p className="font-serif text-[11px] sm:text-xs italic text-brass-700 font-medium">
                  &ldquo;सर्वे समाजस्तम्भाः धर्माधारेण धृताः&rdquo;
                </p>
                <p className="hidden md:block text-xs text-slate-500 mt-0.5">
                  Balaji Nagar, Mandavgaon Road, MH SH 55, Shrigonda, Ahilyanagar, Maharashtra 413701
                </p>
              </div>
            </Link>

            {/* Mobile menu toggle */}
            <button
              type="button"
              className="t-press t-focus md:hidden p-2.5 z-50 touch-manipulation absolute top-1/2 -translate-y-1/2 right-0 rounded-lg hover:bg-slate-100 active:bg-slate-200 min-w-[44px] min-h-[44px] flex items-center justify-center"
              onClick={() => setNavOpen((prev) => !prev)}
              aria-expanded={navOpen}
              aria-controls="navbar-links"
              aria-label={navOpen ? "Close navigation menu" : "Open navigation menu"}
            >
              <span className="sr-only">{navOpen ? "Close main menu" : "Open main menu"}</span>
              <HamburgerIcon NavOpen={navOpen} />
            </button>
          </div>
        </div>

        {/* Desktop Navigation Bar */}
        <nav
          className="hidden md:block bg-navy-950 border-t border-navy-900"
          role="navigation"
          aria-label="Primary navigation"
        >
          <div className="container mx-auto max-w-7xl px-4">
            <ul className="flex flex-row items-center justify-center w-full gap-1 lg:gap-2">
              <NavLinks setNavOpen={setNavOpen} />
            </ul>
          </div>
        </nav>

        {/* Mobile Drawer Navigation */}
        <nav
          id="navbar-links"
          data-open={navOpen ? "true" : "false"}
          aria-hidden={!navOpen}
          className={`t-drawer md:hidden absolute left-0 right-0 top-full max-h-[calc(100dvh-100%)] overflow-y-auto shadow-lg z-50 ${
            navOpen ? "visible" : "invisible"
          }`}
          role="navigation"
          aria-label="Mobile navigation"
        >
          <ul className="flex flex-col w-full divide-y divide-slate-100 px-3 py-2 text-left">
            <NavLinks setNavOpen={setNavOpen} />
          </ul>
        </nav>
      </header>

      {/* Mobile Menu Backdrop */}
      {navOpen && (
        <div
          className="t-modal-backdrop fixed inset-0 bg-slate-950/50 z-40 md:hidden"
          onClick={() => setNavOpen(false)}
          aria-hidden="true"
        />
      )}

      <div className="scroll-watcher" aria-hidden="true" />
    </>
  );
}
