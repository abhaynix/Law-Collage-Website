"use client";

import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { ExternalLink, FileText, ArrowRight, AlertCircle, RotateCcw } from "lucide-react";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "/api";

const fallbackLinks = [
  { _id: "1", title: "Academic Calendar", url: "/documents/academic-calendar.pdf", isExternal: false },
  { _id: "2", title: "Document for Admission Form", url: "/documents/admission-form-document.pdf", isExternal: false },
  { _id: "3", title: "Academic Bank of Credits", url: "https://www.abc.gov.in", isExternal: true },
  { _id: "4", title: "University Exam Form", url: "https://exam.unipune.ac.in", isExternal: true },
  { _id: "5", title: "University Exam Timetables", url: "https://timetable.unipune.ac.in", isExternal: true },
  { _id: "6", title: "Ph. D. Interview Result", url: "/documents/phd-interview-result.pdf", isExternal: false },
];

export default function ImportantLinks() {
  const [links, setLinks] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchLinks = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await fetch(`${API_BASE_URL}/important-links`, { cache: "no-store" });
      if (!response.ok) throw new Error(`Failed to fetch important links (${response.status})`);
      const data = await response.json();
      setLinks(Array.isArray(data.links) ? data.links : []);
    } catch {
      setError("Unable to load live important links right now.");
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchLinks();
  }, [fetchLinks]);

  const displayLinks = links.length > 0 ? links : fallbackLinks;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8">
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold font-serif text-navy-950 tracking-tight">
            Important Links
          </h2>
          <p className="mt-2 text-slate-600 text-[15px] max-w-2xl">
            Official university portals, examination forms, timetables, and downloadable student documents.
          </p>
        </div>
        <Link
          href="/important-links"
          className="t-focus inline-flex items-center gap-1.5 text-sm font-semibold text-navy-800 hover:text-navy-950 shrink-0"
        >
          <span>All links</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </Link>
      </div>

      {error && (
        <div
          role="alert"
          className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900"
        >
          <span className="inline-flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
            {error} Showing standard reference links below.
          </span>
          <button
            type="button"
            onClick={fetchLinks}
            className="t-press t-focus inline-flex items-center gap-1.5 font-semibold underline underline-offset-2"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            Retry
          </button>
        </div>
      )}

      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4" role="status" aria-label="Loading important links">
          <span className="sr-only">Loading important links</span>
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <div key={n} className="t-skeleton h-20 rounded-xl border border-slate-200" aria-hidden="true" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {displayLinks.map((link) => {
            const key = link.id || link._id || link.url;
            const isPdf = !link.isExternal && typeof link.url === "string" && link.url.toLowerCase().endsWith(".pdf");
            const cardClass =
              "t-press t-focus group flex items-center justify-between gap-4 bg-white hover:bg-slate-50 border border-slate-200 hover:border-navy-700/40 rounded-xl p-4 sm:p-5 min-w-0";

            const content = (
              <>
                <div className="flex items-start gap-3 min-w-0">
                  <span className="mt-0.5 text-navy-800 shrink-0" aria-hidden="true">
                    {link.isExternal ? (
                      <ExternalLink className="w-4 h-4" />
                    ) : (
                      <FileText className="w-4 h-4" />
                    )}
                  </span>
                  <div className="min-w-0">
                    <p className="font-semibold text-sm sm:text-[15px] text-navy-950 group-hover:text-navy-800 leading-snug break-words">
                      {link.title}
                    </p>
                    <p className="text-xs text-slate-500 mt-1">
                      {link.isExternal ? "External portal" : isPdf ? "PDF document" : "Campus page"}
                    </p>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-navy-800 shrink-0 transition-colors duration-fast ease-ui-out" aria-hidden="true" />
              </>
            );

            return link.isExternal || isPdf ? (
              <a
                key={key}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className={cardClass}
              >
                {content}
              </a>
            ) : (
              <Link key={key} href={link.url} className={cardClass}>
                {content}
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
