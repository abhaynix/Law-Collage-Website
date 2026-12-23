"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import Dialog from "@/components/ui/Dialog";
import SmartImage from "@/components/ui/SmartImage";
import { APPLY_HREF, LINKS } from "./links";

const isActive = (pathname, item) =>
  item.links
    ? item.links.some((l) => pathname === l.path)
    : item.path === "/"
      ? pathname === "/"
      : pathname.startsWith(item.path);

function DesktopMenu({ item, pathname }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const close = (e) => {
      if (e.type === "keydown" ? e.key === "Escape" : !ref.current?.contains(e.target)) setOpen(false);
    };
    document.addEventListener("keydown", close);
    document.addEventListener("pointerdown", close);
    return () => {
      document.removeEventListener("keydown", close);
      document.removeEventListener("pointerdown", close);
    };
  }, [open]);

  return (
    <li
      ref={ref}
      className="relative"
      onPointerEnter={(e) => e.pointerType === "mouse" && setOpen(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setOpen(false)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setOpen(false)}
    >
      <button type="button" aria-expanded={open} onClick={() => setOpen((v) => !v)} className="nav-item" data-active={isActive(pathname, item)}>
        {item.title}
        <ChevronDown className={`h-3.5 w-3.5 transition-transform ${open ? "rotate-180" : ""}`} aria-hidden="true" />
      </button>
      <ul className="nav-menu" data-open={open}>
        {item.links.map((l) => (
          <li key={l.path}>
            <Link href={l.path} onClick={() => setOpen(false)} aria-current={pathname === l.path ? "page" : undefined} className="block px-4 py-2.5 text-sm hover:bg-slate-100 aria-[current=page]:font-bold">
              {l.title}
            </Link>
          </li>
        ))}
      </ul>
    </li>
  );
}

function MobileNav({ pathname, open, onClose }) {
  return (
    <Dialog drawer open={open} onClose={onClose} label="Site menu">
      <nav aria-label="Mobile navigation" className="flex h-full flex-col overflow-y-auto overscroll-contain bg-white">
        <div className="flex items-center justify-between border-b px-4 py-2">
          <span className="font-serif font-bold">Menu</span>
          <button type="button" onClick={onClose} aria-label="Close menu" className="flex h-11 w-11 items-center justify-center rounded-md">
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
        <div className="border-b p-4">
          <Link href={APPLY_HREF} onClick={onClose} className="btn btn-primary w-full">Admission Enquiry</Link>
        </div>
        <ul className="pb-8">
          {LINKS.map((item) => (
            <li key={item.title} className="border-b border-slate-100">
              {item.links ? (
                <MobileGroup item={item} pathname={pathname} onClose={onClose} />
              ) : (
                <Link href={item.path} onClick={onClose} aria-current={isActive(pathname, item) ? "page" : undefined} className="mobile-item">
                  {item.title}
                </Link>
              )}
            </li>
          ))}
        </ul>
      </nav>
    </Dialog>
  );
}

function MobileGroup({ item, pathname, onClose }) {
  const [open, setOpen] = useState(() => isActive(pathname, item));
  return (
    <>
      <button type="button" aria-expanded={open} onClick={() => setOpen((v) => !v)} className="mobile-item">
        {item.title}
        <ChevronDown className={`h-4 w-4 transition-transform ${open ? "rotate-180" : ""}`} aria-hidden="true" />
      </button>
      <div className="disclosure" data-open={open}>
        <div>
          <ul className="bg-[var(--wash)] py-1">
            {item.links.map((l) => (
              <li key={l.path}>
                <Link href={l.path} onClick={onClose} aria-current={pathname === l.path ? "page" : undefined} className="mobile-item pl-8 font-normal">
                  {l.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <>
      {/* Masthead scrolls away; only the navigation row stays pinned */}
      <header className="border-b bg-white" style={{ borderColor: "var(--rule)" }}>
        <div className="shell py-3 sm:py-4">
          <Link href="/" className="flex items-center gap-3 sm:justify-center sm:gap-5" aria-label="Shri Shivajirao Nagawade Law College home">
            <span className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full sm:h-20 sm:w-20">
              <SmartImage src="https://ik.imagekit.io/sk67opnzi/collegelogonew.png" alt="SSNLC logo" priority sizes="80px" className="object-contain" fallback={<span className="font-serif text-xs font-bold">SSNLC</span>} />
            </span>
            <span className="min-w-0 sm:text-center">
              <span className="block text-xs text-slate-600">Tuljabhavani Seva Pratishthan (TSP&rsquo;s)</span>
              <span className="block font-serif text-base font-bold leading-snug sm:text-2xl">Shri Shivajirao Nagawade Law College</span>
              <span lang="sa" className="block text-xs italic text-[var(--accent)] sm:text-sm">&ldquo;सर्वे समाजस्तम्भाः धर्माधारेण धृताः&rdquo;</span>
              <span className="hidden text-xs text-slate-600 md:block">Balaji Nagar, Mandavgaon Road, MH SH 55, Shrigonda, Ahilyanagar, Maharashtra 413701</span>
            </span>
          </Link>
        </div>
      </header>

      <div className="sticky top-0 z-40 bg-[var(--ink)] text-white">
        <nav aria-label="Primary navigation" className="mx-auto hidden max-w-7xl px-2 lg:block">
          <ul className="flex flex-wrap items-center justify-center">
            {LINKS.map((item) =>
              item.links ? (
                <DesktopMenu key={item.title} item={item} pathname={pathname} />
              ) : (
                <li key={item.title}>
                  <Link href={item.path} aria-current={isActive(pathname, item) ? "page" : undefined} data-active={isActive(pathname, item)} className="nav-item">
                    {item.title}
                  </Link>
                </li>
              ),
            )}
          </ul>
        </nav>
        <div className="flex items-center justify-between gap-2 px-3 py-1.5 lg:hidden">
          <button type="button" onClick={() => setOpen(true)} aria-haspopup="dialog" aria-expanded={open} className="flex min-h-[44px] items-center gap-2 px-1 font-semibold">
            <Menu className="h-5 w-5" aria-hidden="true" /> Menu
          </button>
          <div className="flex items-center gap-1 text-sm font-semibold">
            <Link href="/notice-board" className="flex min-h-[44px] items-center px-2">Notices</Link>
            <Link href={APPLY_HREF} className="flex min-h-[36px] items-center rounded-md bg-white px-3 text-[var(--ink)]">Apply</Link>
          </div>
        </div>
      </div>

      <MobileNav pathname={pathname} open={open} onClose={close} />
    </>
  );
}
