"use client";

import { useId, useState } from "react";
import { ChevronDown } from "lucide-react";

export default function Disclosure({ summary, children, defaultOpen = false, className = "" }) {
  const [open, setOpen] = useState(defaultOpen);
  const id = useId();
  return (
    <div className={`card ${className}`}>
      <button type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen((v) => !v)} className="flex min-h-[52px] w-full items-center justify-between gap-3 px-4 py-3 text-left font-semibold sm:px-5">
        <span className="min-w-0">{summary}</span>
        <ChevronDown className={`h-5 w-5 shrink-0 transition-transform ${open ? "rotate-180" : ""}`} aria-hidden="true" />
      </button>
      <div id={id} className="disclosure" data-open={open}>
        <div>
          <div className="px-4 pb-4 sm:px-5">{children}</div>
        </div>
      </div>
    </div>
  );
}
