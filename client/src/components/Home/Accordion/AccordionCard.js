"use client";

import React, { useState, useId } from "react";
import { ChevronDown } from "lucide-react";

export default function AccordionCard({ title, description, defaultOpen = false }) {
  const [open, setOpen] = useState(defaultOpen);
  const panelId = useId();

  return (
    <div className="border border-slate-200 rounded-xl bg-white overflow-hidden">
      <h3>
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-controls={panelId}
          className="t-focus flex items-center justify-between gap-4 w-full px-5 py-4 text-left text-navy-950 font-semibold text-sm sm:text-base hover:bg-slate-50 transition-colors duration-fast ease-ui-out"
        >
          <span className="min-w-0 break-words">{title}</span>
          <ChevronDown
            className={`w-4 h-4 text-slate-500 shrink-0 transition-transform duration-enter ease-ui-out ${
              open ? "rotate-180" : ""
            }`}
            aria-hidden="true"
          />
        </button>
      </h3>
      <div id={panelId} data-open={open ? "true" : "false"} className="t-accordion-panel">
        <div className="t-accordion-inner">
          <div className="px-5 pb-4 pt-1 border-t border-slate-100 text-sm text-slate-600 leading-relaxed">
            {description}
          </div>
        </div>
      </div>
    </div>
  );
}
