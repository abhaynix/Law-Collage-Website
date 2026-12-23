"use client";

import { useEffect, useState } from "react";
import { Download, FileText } from "lucide-react";

/** Links (and optionally previews) a PDF, but only once the file is confirmed to exist. */
export default function PdfDocument({ href, label, preview = false }) {
  const [status, setStatus] = useState("checking");

  useEffect(() => {
    let live = true;
    fetch(href, { method: "HEAD" })
      .then((res) => live && setStatus(res.ok ? "ok" : "missing"))
      .catch(() => live && setStatus("missing"));
    return () => {
      live = false;
    };
  }, [href]);

  if (status === "checking") return <div className="skeleton h-11 w-full max-w-xs" role="status" aria-label="Checking document" />;

  if (status === "missing") {
    return (
      <p className="rounded-md border border-dashed border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-700">
        {label} is not available online yet. Please ask the college office for a copy.
      </p>
    );
  }

  return (
    <div className="space-y-3">
      <a href={href} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
        <Download className="h-4 w-4" aria-hidden="true" /> {label} (PDF)
      </a>
      {preview && (
        <>
          <iframe src={href} title={`${label} preview`} className="hidden h-[75vh] w-full rounded-lg border sm:block" />
          <p className="flex items-center gap-2 text-sm text-slate-600 sm:hidden">
            <FileText className="h-4 w-4" aria-hidden="true" /> Open the PDF to read it on your phone.
          </p>
        </>
      )}
    </div>
  );
}
