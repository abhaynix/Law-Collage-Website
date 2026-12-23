"use client";

import React, { useState, useEffect, useRef, useId } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown } from "lucide-react";
import { isActivePath } from "./links";
import { useLanguage } from "@/i18n/LanguageProvider";

function Dropdown({ data, variant, onNavigate }) {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);
  const buttonRef = useRef(null);
  const hovering = useRef(false);
  const menuId = useId();
  const pathname = usePathname();
  const desktop = variant === "desktop";
  const active = data.links.some((link) => isActivePath(pathname, link.path));

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return undefined;

    const handleOutside = (event) => {
      if (!rootRef.current?.contains(event.target)) setOpen(false);
    };
    // Capture phase: close only this menu first, not the whole drawer.
    const handleKeyDown = (event) => {
      if (event.key !== "Escape") return;
      event.stopPropagation();
      if (rootRef.current?.contains(document.activeElement)) buttonRef.current?.focus();
      setOpen(false);
    };

    document.addEventListener("pointerdown", handleOutside);
    document.addEventListener("keydown", handleKeyDown, true);
    return () => {
      document.removeEventListener("pointerdown", handleOutside);
      document.removeEventListener("keydown", handleKeyDown, true);
    };
  }, [open]);

  const items = () => Array.from(rootRef.current?.querySelectorAll('[role="menuitem"]') ?? []);

  const handleArrows = (event) => {
    if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    const onButton = event.target === buttonRef.current;
    setOpen(true);
    // Wait one frame so that the menu is visible and can take focus.
    requestAnimationFrame(() => {
      const list = items();
      const current = list.indexOf(document.activeElement);
      let next;
      if (event.key === "Home") next = 0;
      else if (event.key === "End") next = list.length - 1;
      else if (event.key === "ArrowDown") next = onButton ? 0 : (current + 1) % list.length;
      else next = onButton || current <= 0 ? list.length - 1 : current - 1;
      list[next]?.focus();
    });
  };

  const handleSelect = () => {
    setOpen(false);
    onNavigate?.();
  };

  const menu = (
    <ul
      id={menuId}
      role="menu"
      aria-label={t(data.title)}
      className={
        desktop
          ? "rounded-lg border border-slate-200 bg-white py-1.5 text-sm shadow-lg"
          : "mb-2 space-y-0.5 rounded-lg bg-slate-50 px-2 py-1 text-sm"
      }
    >
      {data.links.map((link) => (
        <li key={link.path} role="none">
          <Link
            href={link.path}
            role="menuitem"
            onClick={handleSelect}
            aria-current={isActivePath(pathname, link.path) ? "page" : undefined}
            className={`flex items-center font-medium text-slate-700 hover:text-navy-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-navy-700 ${
              desktop ? "px-4 py-2 hover:bg-slate-50" : "min-h-[44px] rounded-md px-3 hover:bg-white"
            }`}
          >
            {t(link.title)}
          </Link>
        </li>
      ))}
    </ul>
  );

  return (
    <li
      ref={rootRef}
      className={desktop ? "relative flex" : undefined}
      onKeyDown={handleArrows}
      onPointerEnter={(event) => {
        if (desktop && event.pointerType === "mouse") {
          hovering.current = true;
          setOpen(true);
        }
      }}
      onPointerLeave={(event) => {
        if (desktop && event.pointerType === "mouse") {
          hovering.current = false;
          setOpen(false);
        }
      }}
      onBlur={(event) => {
        if (desktop && event.relatedTarget && !rootRef.current?.contains(event.relatedTarget)) {
          setOpen(false);
        }
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        // A mouse click after hover must not close the menu again.
        onClick={(event) => setOpen((prev) => (event.detail && hovering.current ? true : !prev))}
        aria-expanded={open}
        aria-haspopup="menu"
        aria-controls={menuId}
        className={`flex items-center gap-1 whitespace-nowrap text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-navy-700 ${
          desktop ? "border-b-2 px-1.5 text-[13px] min-[1440px]:px-2 min-[1440px]:text-sm" : "min-h-[44px] w-full justify-between px-3"
        } ${
          active
            ? "border-crimson-700 font-bold text-navy-900"
            : "border-transparent font-medium text-slate-900 hover:text-navy-900"
        }`}
      >
        {t(data.title)}
        <ChevronDown
          className={`h-3.5 w-3.5 shrink-0 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
          aria-hidden="true"
        />
      </button>

      {desktop ? (
        <div data-open={open} className="t-dropdown absolute left-0 top-full z-50 w-56">
          {menu}
        </div>
      ) : (
        <div data-open={open} className="t-accordion-panel">
          <div className="t-accordion-inner">{menu}</div>
        </div>
      )}
    </li>
  );
}

export default Dropdown;
