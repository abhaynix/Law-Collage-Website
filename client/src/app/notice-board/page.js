"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { AlertCircle, Bell, CalendarDays, ExternalLink, FileText, RotateCcw, Search, X } from "lucide-react";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "/api";
const CATEGORIES = ["All", "General", "Academics", "Fees", "Examinations", "Events", "Admissions"];

const getCategory = (notice) => {
  if (notice.category && CATEGORIES.includes(notice.category)) return notice.category;
  const text = `${notice.title || ""} ${notice.details || notice.text || ""}`.toLowerCase();
  if (text.includes("fee") || text.includes("tuition")) return "Fees";
  if (text.includes("exam") || text.includes("semester")) return "Examinations";
  if (text.includes("admission") || text.includes("enquiry")) return "Admissions";
  if (text.includes("event") || text.includes("fest") || text.includes("day")) return "Events";
  if (text.includes("academic") || text.includes("syllabus")) return "Academics";
  return "General";
};

const getAttachmentUrl = (url) => {
  if (typeof url !== "string" || !url.trim()) return undefined;
  if (url.startsWith("/") && !url.startsWith("//")) return url;
  try {
    const parsed = new URL(url);
    return ["http:", "https:"].includes(parsed.protocol) ? url : undefined;
  } catch {
    return undefined;
  }
};

const normalizeNotice = (notice, index) => ({
  id: notice._id || notice.id || `notice-${index}`,
  title: notice.title || notice.text || "College notice",
  details:
    notice.details ||
    notice.description ||
    notice.text ||
    "Please contact the college office for more information.",
  category: getCategory(notice),
  createdAt: notice.createdAt || notice.publishedAt || null,
  important: Boolean(notice.important || notice.isImportant),
  attachmentUrl: getAttachmentUrl(notice.attachmentUrl || notice.attachment),
  attachmentName: notice.attachmentName || "Open PDF / Attachment",
});

const formatDate = (value) => {
  if (!value) return "Date unavailable";
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return "Date unavailable";
  return d.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
};

export default function NoticeBoardPage() {
  const [notices, setNotices] = useState([]);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedNotice, setSelectedNotice] = useState(null);

  const fetchNotices = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const responses = await Promise.allSettled([
        fetch(`${API_BASE_URL}/notices`, { cache: "no-store" }),
        fetch(`${API_BASE_URL}/announcements`, { cache: "no-store" }),
      ]);
      const payloads = await Promise.all(
        responses.map(async (result) => {
          if (result.status !== "fulfilled" || !result.value.ok) return null;
          return result.value.json();
        })
      );
      const items = [
        ...(Array.isArray(payloads[0]?.notices) ? payloads[0].notices : []),
        ...(Array.isArray(payloads[1]?.announcements) ? payloads[1].announcements : []),
      ];
      const hasUnavailableSource = responses.some(
        (result) => result.status !== "fulfilled" || !result.value.ok
      );
      if (items.length === 0 && hasUnavailableSource) {
        throw new Error("Unable to load notices right now. Please try again.");
      }
      setNotices(
        items
          .map(normalizeNotice)
          .sort((a, b) => {
            if (a.important !== b.important) return a.important ? -1 : 1;
            const aDate = new Date(a.createdAt).getTime();
            const bDate = new Date(b.createdAt).getTime();
            return (Number.isNaN(bDate) ? 0 : bDate) - (Number.isNaN(aDate) ? 0 : aDate);
          })
      );
      setError(hasUnavailableSource ? "Some notice sources are temporarily unavailable." : "");
    } catch (fetchError) {
      setError(fetchError.message || "Unable to load notices right now.");
      setNotices([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchNotices();
  }, [fetchNotices]);

  useEffect(() => {
    if (!selectedNotice) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setSelectedNotice(null);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [selectedNotice]);

  const filteredNotices = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return notices.filter((notice) => {
      const matchesCategory = category === "All" || notice.category === category;
      const matchesQuery =
        !normalizedQuery ||
        `${notice.title} ${notice.details} ${notice.category}`
          .toLowerCase()
          .includes(normalizedQuery);
      return matchesCategory && matchesQuery;
    });
  }, [category, notices, query]);

  const clearFilters = () => {
    setQuery("");
    setCategory("All");
  };

  return (
    <section className="min-h-screen bg-slate-50 px-4 py-10 sm:py-14 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        {/* Page Header */}
        <header className="mb-8 rounded-xl bg-navy-950 px-6 py-8 text-white sm:px-10 border border-navy-900">
          <div className="flex items-start gap-4">
            <Bell className="h-6 w-6 text-crimson-300 mt-1 shrink-0" aria-hidden="true" />
            <div className="min-w-0">
              <h1 className="text-2xl font-bold font-serif sm:text-4xl tracking-tight">
                Notice Board
              </h1>
              <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-slate-200 sm:text-base">
                Official academic, examination, fee, admission, and campus circulars from Shri Shivajirao Nagawade Law College.
              </p>
            </div>
          </div>
        </header>

        {/* Search & Category Controls */}
        <div className="mb-7 rounded-xl border border-slate-200 bg-white p-4 sm:p-5 space-y-4">
          <div className="flex flex-col sm:flex-row gap-3 sm:items-center">
            <label className="relative block flex-1 min-w-0">
              <span className="sr-only">Search notices</span>
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                type="search"
                placeholder="Search notices by title or keyword..."
                className="w-full rounded-lg border border-slate-300 py-2.5 pl-10 pr-4 text-sm text-slate-900 placeholder-slate-400 outline-none focus:border-navy-700 focus:ring-2 focus:ring-navy-700/15 transition-colors duration-fast ease-ui-out"
              />
            </label>
            {(query || category !== "All") && (
              <button
                type="button"
                onClick={clearFilters}
                className="t-press t-focus shrink-0 text-xs font-semibold text-navy-800 hover:text-navy-950 px-3 py-2 rounded-lg border border-slate-200 bg-slate-50"
              >
                Clear filters
              </button>
            )}
          </div>

          <div className="flex flex-wrap gap-2" role="group" aria-label="Notice categories">
            {CATEGORIES.map((item) => {
              const active = category === item;
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => setCategory(item)}
                  aria-pressed={active}
                  className={`t-press t-focus rounded-lg px-3 py-1.5 text-xs sm:text-sm font-medium border ${
                    active
                      ? "bg-navy-900 text-white border-navy-900"
                      : "bg-slate-50 text-slate-700 border-slate-200 hover:border-slate-300 hover:bg-slate-100"
                  }`}
                >
                  {item}
                </button>
              );
            })}
          </div>
        </div>

        {/* Error Alert */}
        {error && (
          <div
            role="alert"
            className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900"
          >
            <span className="flex items-center gap-2 min-w-0">
              <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="break-words">{error}</span>
            </span>
            <button
              type="button"
              onClick={fetchNotices}
              className="t-press t-focus inline-flex items-center gap-1.5 font-semibold underline underline-offset-2 shrink-0"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Retry
            </button>
          </div>
        )}

        {/* Loading Skeletons */}
        {loading ? (
          <div className="grid gap-5 md:grid-cols-2" role="status" aria-label="Loading notices">
            <span className="sr-only">Loading notices</span>
            {[1, 2, 3, 4].map((item) => (
              <div
                key={item}
                aria-hidden="true"
                className="rounded-xl border border-slate-200 bg-white p-5 space-y-4"
              >
                <div className="flex justify-between">
                  <div className="t-skeleton h-5 w-24 rounded" />
                  <div className="t-skeleton h-5 w-16 rounded" />
                </div>
                <div className="t-skeleton h-6 w-3/4 rounded" />
                <div className="space-y-2">
                  <div className="t-skeleton h-4 w-full rounded" />
                  <div className="t-skeleton h-4 w-5/6 rounded" />
                </div>
                <div className="pt-3 border-t border-slate-100 flex justify-between">
                  <div className="t-skeleton h-4 w-28 rounded" />
                  <div className="t-skeleton h-4 w-20 rounded" />
                </div>
              </div>
            ))}
          </div>
        ) : filteredNotices.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center">
            <FileText className="mx-auto mb-3 h-9 w-9 text-slate-400" aria-hidden="true" />
            <h2 className="text-lg font-semibold text-navy-950">No notices found</h2>
            <p className="mt-1.5 text-sm text-slate-600 max-w-md mx-auto">
              {notices.length === 0
                ? "There are no active notices published at the moment. Please check back later."
                : "No notices match your current search or category filter."}
            </p>
            {(query || category !== "All") && (
              <button
                type="button"
                onClick={clearFilters}
                className="t-press t-focus mt-5 inline-flex items-center gap-2 bg-navy-900 text-white text-sm font-semibold px-4 py-2 rounded-lg hover:bg-navy-800"
              >
                Show all notices
              </button>
            )}
          </div>
        ) : (
          <div className="grid gap-5 md:grid-cols-2">
            {filteredNotices.map((notice) => (
              <article
                key={notice.id}
                className={`flex h-full flex-col rounded-xl bg-white p-5 border min-w-0 ${
                  notice.important ? "t-border-beam border-crimson-300" : "border-slate-200"
                }`}
              >
                <div className="mb-3 flex items-center justify-between gap-2 flex-wrap">
                  <span className="rounded bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-navy-900">
                    {notice.category}
                  </span>
                  {notice.important && (
                    <span className="inline-flex items-center gap-1.5 rounded bg-red-50 border border-red-200 px-2.5 py-0.5 text-xs font-semibold text-red-800">
                      <span className="w-1.5 h-1.5 rounded-full bg-red-600" aria-hidden="true" />
                      Important
                    </span>
                  )}
                </div>

                <h2 className="text-lg font-bold leading-snug text-navy-950 break-words">
                  {notice.title}
                </h2>
                <p className="mt-2.5 flex-1 whitespace-pre-line text-sm leading-relaxed text-slate-600 line-clamp-4 break-words">
                  {notice.details}
                </p>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-3.5 text-xs">
                  <span className="inline-flex items-center gap-1.5 text-slate-500">
                    <CalendarDays className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    {formatDate(notice.createdAt)}
                  </span>

                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setSelectedNotice(notice)}
                      className="t-focus font-semibold text-navy-800 hover:text-navy-950 underline underline-offset-2"
                    >
                      Read notice
                    </button>
                    {notice.attachmentUrl && (
                      <a
                        href={notice.attachmentUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="t-press t-focus inline-flex items-center gap-1 font-semibold bg-navy-900 text-white hover:bg-navy-800 px-2.5 py-1.5 rounded-md"
                      >
                        <FileText className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>PDF</span>
                        <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {/* Notice Detail Modal */}
      {selectedNotice && (
        <div
          className="t-modal-backdrop fixed inset-0 z-50 bg-slate-950/60 flex items-center justify-center p-4"
          onClick={() => setSelectedNotice(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="notice-modal-title"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="t-modal-panel relative w-full max-w-2xl max-h-[88vh] flex flex-col bg-white rounded-xl border border-slate-200 shadow-2xl overflow-hidden"
          >
            <div className="flex items-start justify-between gap-4 px-6 py-4 border-b border-slate-200 bg-slate-50">
              <div className="min-w-0">
                <div className="flex items-center gap-2 flex-wrap mb-1.5">
                  <span className="rounded bg-white border border-slate-200 px-2 py-0.5 text-xs font-semibold text-navy-900">
                    {selectedNotice.category}
                  </span>
                  {selectedNotice.important && (
                    <span className="rounded bg-red-50 border border-red-200 px-2 py-0.5 text-xs font-semibold text-red-800">
                      Important
                    </span>
                  )}
                  <span className="text-xs text-slate-500">
                    {formatDate(selectedNotice.createdAt)}
                  </span>
                </div>
                <h2
                  id="notice-modal-title"
                  className="text-lg sm:text-xl font-bold text-navy-950 leading-snug break-words"
                >
                  {selectedNotice.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSelectedNotice(null)}
                aria-label="Close notice details"
                className="t-focus p-2 rounded-lg text-slate-500 hover:text-navy-950 hover:bg-slate-200/70 shrink-0"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto text-sm sm:text-[15px] leading-relaxed text-slate-700 whitespace-pre-line break-words">
              {selectedNotice.details}
            </div>

            <div className="px-6 py-4 border-t border-slate-200 bg-slate-50 flex flex-wrap items-center justify-end gap-3">
              {selectedNotice.attachmentUrl && (
                <a
                  href={selectedNotice.attachmentUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="t-press t-focus inline-flex items-center gap-2 bg-navy-900 hover:bg-navy-800 text-white text-sm font-semibold px-4 py-2 rounded-lg"
                >
                  <FileText className="w-4 h-4" aria-hidden="true" />
                  <span className="truncate max-w-[200px]">{selectedNotice.attachmentName}</span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                </a>
              )}
              <button
                type="button"
                onClick={() => setSelectedNotice(null)}
                className="t-press t-focus border border-slate-300 bg-white hover:bg-slate-100 text-slate-800 text-sm font-semibold px-4 py-2 rounded-lg"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
