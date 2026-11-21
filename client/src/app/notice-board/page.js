"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { AlertCircle, Bell, CalendarDays, ChevronRight, FileText, Search } from "lucide-react";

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
  details: notice.details || notice.description || notice.text || "Please contact the college office for more information.",
  category: getCategory(notice),
  createdAt: notice.createdAt || notice.publishedAt || null,
  important: Boolean(notice.important || notice.isImportant),
  attachmentUrl: getAttachmentUrl(notice.attachmentUrl || notice.attachment),
  attachmentName: notice.attachmentName || "View attachment",
});

export default function NoticeBoardPage() {
  const [notices, setNotices] = useState([]);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchNotices = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const responses = await Promise.allSettled([
        fetch(`${API_BASE_URL}/notices`, { cache: "no-store" }),
        fetch(`${API_BASE_URL}/announcements`, { cache: "no-store" }),
      ]);
      const payloads = await Promise.all(responses.map(async (result) => {
        if (result.status !== "fulfilled" || !result.value.ok) return null;
        return result.value.json();
      }));
      const items = [
        ...(Array.isArray(payloads[0]?.notices) ? payloads[0].notices : []),
        ...(Array.isArray(payloads[1]?.announcements) ? payloads[1].announcements : []),
      ];
      const hasUnavailableSource = responses.some((result) => result.status !== "fulfilled" || !result.value.ok);
      if (items.length === 0 && hasUnavailableSource) {
        throw new Error("Unable to load notices right now.");
      }
      setNotices(items.map(normalizeNotice).sort((a, b) => {
        const aDate = new Date(a.createdAt).getTime();
        const bDate = new Date(b.createdAt).getTime();
        return (Number.isNaN(bDate) ? 0 : bDate) - (Number.isNaN(aDate) ? 0 : aDate);
      }));
      setError(hasUnavailableSource ? "Some notices may be unavailable right now." : "");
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

  const filteredNotices = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return notices.filter((notice) => {
      const matchesCategory = category === "All" || notice.category === category;
      const matchesQuery = !normalizedQuery || `${notice.title} ${notice.details}`.toLowerCase().includes(normalizedQuery);
      return matchesCategory && matchesQuery;
    });
  }, [category, notices, query]);

  return (
    <section className="min-h-screen bg-gradient-to-b from-blue-50 via-white to-white px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <header className="mb-8 rounded-3xl bg-blue-950 px-6 py-8 text-white shadow-xl sm:px-10">
          <div className="flex items-start gap-4">
            <span className="rounded-2xl bg-white/10 p-3" aria-hidden="true"><Bell className="h-7 w-7" /></span>
            <div>
              <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-blue-200">SSNLC updates</p>
              <h1 className="text-3xl font-bold sm:text-4xl">Notice Board</h1>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-blue-100 sm:text-base">Find the latest academic, administrative, examination, event, and admission updates from the college.</p>
            </div>
          </div>
        </header>

        <div className="mb-8 grid gap-4 rounded-2xl border border-blue-100 bg-white p-4 shadow-sm sm:p-5 lg:grid-cols-[1fr_auto]">
          <label className="relative block">
            <span className="sr-only">Search notices</span>
            <Search className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" aria-hidden="true" />
            <input value={query} onChange={(event) => setQuery(event.target.value)} type="search" placeholder="Search by title or content" className="w-full rounded-xl border border-gray-200 py-3 pl-10 pr-4 text-sm text-gray-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200" />
          </label>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Notice categories">
            {CATEGORIES.map((item) => (
              <button key={item} type="button" onClick={() => setCategory(item)} aria-pressed={category === item} className={`rounded-full px-3 py-2 text-sm font-medium transition ${category === item ? "bg-blue-900 text-white" : "bg-blue-50 text-blue-900 hover:bg-blue-100"}`}>
                {item}
              </button>
            ))}
          </div>
        </div>

        {error && (
          <div role="alert" className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
            <span className="flex items-center gap-2"><AlertCircle className="h-4 w-4" aria-hidden="true" />{error}</span>
            <button type="button" onClick={fetchNotices} className="font-semibold underline underline-offset-2">Try again</button>
          </div>
        )}

        {loading ? (
          <div className="grid gap-4 md:grid-cols-2" role="status" aria-label="Loading notices">
            <span className="sr-only">Loading notices</span>
            {[1, 2, 3, 4].map((item) => <div key={item} aria-hidden="true" className="h-48 animate-pulse rounded-2xl bg-gray-100" />)}
          </div>
        ) : filteredNotices.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-blue-200 bg-white px-6 py-16 text-center">
            <FileText className="mx-auto mb-4 h-10 w-10 text-blue-300" aria-hidden="true" />
            <h2 className="text-xl font-semibold text-blue-950">No notices found</h2>
            <p className="mt-2 text-sm text-gray-600">Try a different search term or category.</p>
          </div>
        ) : (
          <div className="grid gap-5 md:grid-cols-2">
            {filteredNotices.map((notice) => (
              <article key={notice.id} className="flex h-full flex-col rounded-2xl border border-blue-100 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
                <div className="mb-4 flex items-center justify-between gap-3">
                  <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-900">{notice.category}</span>
                  {notice.important && <span className="rounded-full bg-red-50 px-3 py-1 text-xs font-semibold text-red-700">Important</span>}
                </div>
                <h2 className="text-xl font-semibold leading-snug text-blue-950">{notice.title}</h2>
                <p className="mt-3 flex-1 whitespace-pre-line text-sm leading-6 text-gray-600">{notice.details}</p>
                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-gray-100 pt-4 text-xs text-gray-500">
                  <span className="inline-flex items-center gap-1.5"><CalendarDays className="h-4 w-4" aria-hidden="true" />{!notice.createdAt || Number.isNaN(new Date(notice.createdAt).getTime()) ? "Date unavailable" : new Date(notice.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}</span>
                  {notice.attachmentUrl && <a href={notice.attachmentUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 font-semibold text-blue-800 hover:text-blue-600"><FileText className="h-4 w-4" aria-hidden="true" />{notice.attachmentName}<ChevronRight className="h-4 w-4" aria-hidden="true" /></a>}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
