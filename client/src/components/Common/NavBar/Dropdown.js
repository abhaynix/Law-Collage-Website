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
        if (typeof window !== "undefined" && window.innerWidth >= 1280) {
          setDropDownOpen(true);
        }
      }}
      onMouseLeave={() => {
        if (typeof window !== "undefined" && window.innerWidth >= 1280) {
          setDropDownOpen(false);
        }
      }}
    >
      <button
        type="button"
        onClick={handleDropdownToggle}
        className={`relative flex items-center justify-between w-full xl:w-auto gap-1 text-[14px] xl:text-[13px] 2xl:text-[14px] font-medium px-3 xl:px-2 2xl:px-2.5 py-3 xl:py-2 min-h-[44px] xl:min-h-0 whitespace-nowrap rounded transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B2C6B] ${
          isActive
            ? "text-[#0B2C6B] font-semibold xl:after:content-[''] xl:after:absolute xl:after:left-2 xl:after:right-2 xl:after:bottom-0 xl:after:h-[2px] xl:after:bg-[#0B2C6B]"
            : "text-[#1E293B] hover:text-[#0B2C6B]"
        }`}
        aria-expanded={dropDownOpen}
        aria-haspopup="menu"
      >
        <span>{data.title}</span>
        <ChevronDown
          className={`w-3.5 h-3.5 shrink-0 text-[#475569] transition-transform duration-150 ${
            dropDownOpen ? "rotate-180" : ""
          }`}
          aria-hidden="true"
        />
      </button>

      {/* Desktop origin-aware dropdown */}
      <div
        data-open={dropDownOpen ? "true" : "false"}
        role="menu"
        className={`t-dropdown hidden xl:block absolute top-full pt-2 w-56 z-50 ${
          data.alignRight ? "right-0 origin-top-right" : "left-0"
        }`}
      >
        <ul className="bg-white border border-slate-200 border-t-2 border-t-[#C59B27] rounded-lg shadow-lg py-1.5 text-sm">
          {data.links.map((el) => (
            <li key={el.path || el.title} role="none">
              <button
                type="button"
                role="menuitem"
                onClick={handleLinkClick(el.path, el.onClick)}
                className="block w-full text-left px-4 py-2 text-[#1E293B] hover:bg-slate-50 hover:text-[#0B2C6B] font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0B2C6B]"
              >
                {el.title}
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Mobile / Tablet smooth accordion disclosure */}
      <div
        data-open={dropDownOpen ? "true" : "false"}
        className="t-accordion-panel xl:hidden"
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
