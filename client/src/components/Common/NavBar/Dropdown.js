"use client";

import React, { useState, useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import { ChevronDown } from "lucide-react";

function Dropdown({ data, setNavOpen }) {
  const [dropDownOpen, setDropDownOpen] = useState(false);
  const dropdownRef = useRef(null);
  const pathname = usePathname();
  const router = useRouter();

  const isActive = data.links.some((link) => {
    const clean = link.path.split("#")[0].replace(/\/$/, "");
    const current = (pathname || "").replace(/\/$/, "");
    return clean && current === clean;
  });

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropDownOpen(false);
      }
    };
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setDropDownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("touchstart", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("touchstart", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  useEffect(() => {
    setDropDownOpen(false);
  }, [pathname]);

  const handleDropdownToggle = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDropDownOpen((prev) => !prev);
  };

  const handleLinkClick = (path, customOnClick = null) => (e) => {
    if (customOnClick) {
      customOnClick(e);
      return;
    }
    e.preventDefault();
    setDropDownOpen(false);
    if (setNavOpen) setNavOpen(false);
    router.push(path);
  };

  return (
    <li
      className="relative"
      ref={dropdownRef}
      onMouseEnter={() => {
        if (typeof window !== "undefined" && window.innerWidth >= 768) {
          setDropDownOpen(true);
        }
      }}
      onMouseLeave={() => {
        if (typeof window !== "undefined" && window.innerWidth >= 768) {
          setDropDownOpen(false);
        }
      }}
    >
      <button
        type="button"
        onClick={handleDropdownToggle}
        className={`t-press t-focus flex items-center justify-between w-full md:w-auto gap-1.5 text-sm font-medium px-3 py-3 md:py-2.5 min-h-[44px] md:min-h-0 whitespace-nowrap transition-colors duration-fast ease-ui-out ${
          isActive
            ? "text-navy-900 md:text-crimson-300"
            : "text-navy-900 md:text-slate-100 hover:text-navy-700 md:hover:text-white"
        }`}
        aria-expanded={dropDownOpen}
        aria-haspopup="menu"
      >
        <span>{data.title}</span>
        <ChevronDown
          className={`w-4 h-4 shrink-0 transition-transform duration-fast ease-ui-out ${
            dropDownOpen ? "rotate-180" : ""
          }`}
          aria-hidden="true"
        />
      </button>

      {/* Desktop origin-aware dropdown */}
      <div
        data-open={dropDownOpen ? "true" : "false"}
        role="menu"
        className="t-dropdown hidden md:block absolute top-full left-0 pt-1 w-56 z-50"
      >
        <ul className="bg-white border border-slate-200 rounded-lg shadow-lg py-1.5 text-sm">
          {data.links.map((el) => (
            <li key={el.path || el.title} role="none">
              <button
                type="button"
                role="menuitem"
                onClick={handleLinkClick(el.path, el.onClick)}
                className="t-focus block w-full text-left px-4 py-2 text-slate-700 hover:bg-slate-50 hover:text-navy-900 font-medium transition-colors duration-fast ease-ui-out"
              >
                {el.title}
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Mobile smooth accordion disclosure */}
      <div
        data-open={dropDownOpen ? "true" : "false"}
        className="t-accordion-panel md:hidden"
      >
        <div className="t-accordion-inner">
          <ul className="bg-slate-50 rounded-lg mb-2 py-1 px-2 space-y-0.5 text-sm">
            {data.links.map((el) => (
              <li key={el.path || el.title}>
                <button
                  type="button"
                  onClick={handleLinkClick(el.path, el.onClick)}
                  className="t-focus block w-full text-left px-3 py-2.5 text-slate-700 hover:bg-white hover:text-navy-900 rounded-md font-medium min-h-[44px] transition-colors duration-fast ease-ui-out"
                >
                  {el.title}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </li>
  );
}

export default Dropdown;
