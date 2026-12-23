"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import NavLinks from "./NavLinks";
import Link from "next/link";
import Image from "next/image";
import { Phone } from "lucide-react";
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
        className={`sticky top-0 z-50 w-full bg-white shadow-[0_2px_10px_rgba(11,44,107,0.08)] transition-transform duration-enter ease-ui-out motion-reduce:transition-none ${
          hideHeader ? "-translate-y-full" : "translate-y-0"
        }`}
        role="banner"
      >
        {/* Top Utility Bar */}
        <div className="w-full bg-[#0B2C6B] border-b-2 border-[#C59B27] text-white">
          <div className="mx-auto max-w-[1440px] px-4 sm:px-6 min-h-[38px] py-1.5 flex items-center justify-between gap-3">
            {/* Left Accreditation Text */}
            <p className="hidden lg:block text-[12px] text-white/90 leading-snug truncate">
              Affiliated to Savitribai Phule Pune University
              <span className="mx-2 text-white/40" aria-hidden="true">|</span>
              Approved by Bar Council of India (BCI)
              <span className="mx-2 text-white/40" aria-hidden="true">|</span>
              Estd. 2024
            </p>

            {/* Right Utility Links */}
            <div className="flex items-center justify-between lg:justify-end w-full lg:w-auto gap-2.5 sm:gap-3 text-[12px] whitespace-nowrap">
              <a
                href="tel:+919404449696"
                className="inline-flex items-center gap-1.5 text-white/95 hover:text-white transition-colors duration-150 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
              >
                <Phone className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>+91 94044 49696</span>
              </a>

              <span className="hidden sm:inline-block h-3.5 w-px bg-white/35" aria-hidden="true" />

              <Link
                href="/academics/Enquiry"
                className="inline-flex items-center rounded-[5px] bg-[#C4162A] hover:bg-[#A31222] text-white font-semibold text-[11px] sm:text-[12px] px-2.5 py-1 leading-none transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 whitespace-nowrap"
              >
                Admissions Open 2025-26
              </Link>

              <span className="hidden sm:inline-block h-3.5 w-px bg-white/35" aria-hidden="true" />

              <Link
                href="/admin/login"
                className="hidden sm:inline-flex items-center text-white/95 hover:text-white transition-colors duration-150 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
              >
                Student Login
              </Link>

              <span className="hidden sm:inline-block h-3.5 w-px bg-white/35" aria-hidden="true" />

              <Link
                href="/contact"
                className="hidden sm:inline-flex items-center text-white/95 hover:text-white transition-colors duration-150 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>

        {/* Main Navigation Bar */}
        <div className="bg-white">
          <div className="mx-auto max-w-[1440px] px-4 sm:px-6 min-h-[76px] xl:min-h-[82px] py-2 flex items-center justify-between gap-4">
            {/* Left Brand Lockup */}
            <Link
              href="/"
              className="flex items-center gap-2.5 sm:gap-3 shrink-0 min-w-0 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B2C6B] focus-visible:ring-offset-2"
              aria-label="Shri Shivajirao Nagawade Law College, Shrigonda home"
            >
              <div className="relative w-11 h-11 sm:w-12 sm:h-12 xl:w-[54px] xl:h-[54px] shrink-0 overflow-hidden">
                <Image
                  src="https://ik.imagekit.io/sk67opnzi/collegelogonew.png"
                  alt="SSNLC Shield Logo"
                  fill
                  className="object-contain"
                  priority={true}
                  sizes="(max-width: 640px) 44px, (max-width: 1280px) 48px, 54px"
                  fetchPriority="high"
                />
              </div>
              <div className="flex flex-col text-left min-w-0">
                <span className="text-[10.5px] sm:text-[11px] text-[#334155] leading-tight whitespace-nowrap">
                  Tuljabhavani Seva Pratisthan&apos;s
                </span>
                <span className="text-[13px] sm:text-[15px] xl:text-[16px] font-bold uppercase text-[#0B2C6B] leading-[1.15] tracking-tight whitespace-nowrap">
                  SHRI SHIVAJIRAO NAGAWADE
                  <br />
                  LAW COLLEGE, SHRIGONDA
                </span>
                <span className="text-[10.5px] sm:text-[11px] text-[#475569] leading-tight mt-0.5 whitespace-nowrap">
                  Estd. 2024
                </span>
              </div>
            </Link>

            {/* Desktop Primary Navigation (single non-wrapping row >= 1280px) */}
            <nav
              className="hidden xl:flex items-center min-w-0"
              aria-label="Primary"
            >
              <ul className="flex flex-row items-center gap-0.5 2xl:gap-1.5">
                <NavLinks setNavOpen={setNavOpen} />
              </ul>
            </nav>

            {/* Far Right Primary CTA (Desktop) */}
            <div className="hidden xl:flex items-center shrink-0">
              <Link
                href="/academics/Enquiry"
                className="inline-flex items-center justify-center rounded-full bg-[#C4162A] hover:bg-[#A31222] text-white font-bold uppercase text-[13px] tracking-wide px-[22px] py-[10px] whitespace-nowrap transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C4162A] focus-visible:ring-offset-2"
              >
                APPLY NOW
              </Link>
            </div>

            {/* Mobile / Tablet Hamburger Toggle (< 1280px) */}
            <button
              type="button"
              className="xl:hidden p-2.5 z-50 touch-manipulation rounded-lg hover:bg-slate-100 active:bg-slate-200 min-w-[44px] min-h-[44px] flex items-center justify-center shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B2C6B]"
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

        {/* Mobile / Tablet Drawer Navigation (< 1280px) */}
        <nav
          id="navbar-links"
          data-open={navOpen ? "true" : "false"}
          aria-hidden={!navOpen}
          className={`t-drawer xl:hidden absolute left-0 right-0 top-full max-h-[calc(100dvh-100%)] overflow-y-auto bg-white border-t border-slate-200 shadow-lg z-50 ${
            navOpen ? "visible" : "invisible"
          }`}
          aria-label="Mobile navigation"
        >
          <div className="px-4 py-3 space-y-3">
            <ul className="flex flex-col w-full divide-y divide-slate-100 text-left">
              <NavLinks setNavOpen={setNavOpen} />
            </ul>

            <div className="pt-3 border-t border-slate-200 flex flex-col gap-2">
              <div className="grid grid-cols-2 gap-2">
                <Link
                  href="/admin/login"
                  onClick={() => setNavOpen(false)}
                  className="flex items-center justify-center rounded-lg border border-slate-200 px-3 py-2.5 text-sm font-medium text-[#1E293B] hover:bg-slate-50 hover:text-[#0B2C6B] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B2C6B]"
                >
                  Student Login
                </Link>
                <Link
                  href="/contact"
                  onClick={() => setNavOpen(false)}
                  className="flex items-center justify-center rounded-lg border border-slate-200 px-3 py-2.5 text-sm font-medium text-[#1E293B] hover:bg-slate-50 hover:text-[#0B2C6B] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B2C6B]"
                >
                  Contact Us
                </Link>
              </div>
              <Link
                href="/academics/Enquiry"
                onClick={() => setNavOpen(false)}
                className="w-full inline-flex items-center justify-center rounded-full bg-[#C4162A] hover:bg-[#A31222] text-white font-bold uppercase text-[13px] tracking-wide px-5 py-3 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C4162A] focus-visible:ring-offset-2"
              >
                APPLY NOW
              </Link>
            </div>
          </div>
        </nav>
      </header>

      {/* Mobile Menu Backdrop */}
      {navOpen && (
        <div
          className="t-modal-backdrop fixed inset-0 bg-slate-950/50 z-40 xl:hidden"
          onClick={() => setNavOpen(false)}
          aria-hidden="true"
        />
      )}

      <div className="scroll-watcher" aria-hidden="true" />
    </>
  );
}
