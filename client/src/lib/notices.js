"use client";

import { useCallback, useEffect, useState } from "react";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "/api";

export const CATEGORIES = ["All", "General", "Academics", "Fees", "Examinations", "Events", "Admissions"];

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
    return ["http:", "https:"].includes(new URL(url).protocol) ? url : undefined;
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

const time = (value) => {
  const t = new Date(value).getTime();
  return Number.isNaN(t) ? 0 : t;
};

export const formatDate = (value) =>
  value && time(value) ? new Date(value).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }) : "Date unavailable";

/** Notices and announcements merged, pinned first, then newest. */
export function useNotices() {
  const [notices, setNotices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const reload = useCallback(async () => {
    setLoading(true);
    setError("");
    const load = async (path, key) => {
      try {
        const res = await fetch(`${API_BASE_URL}/${path}`, { cache: "no-store" });
        if (!res.ok) return null;
        const data = await res.json();
        return Array.isArray(data?.[key]) ? data[key] : [];
      } catch {
        return null;
      }
    };
    const results = await Promise.all([load("notices", "notices"), load("announcements", "announcements")]);
    const failed = results.some((r) => r === null);
    const items = results.flatMap((r) => r ?? []);
    setNotices(
      items.map(normalizeNotice).sort((a, b) => Number(b.important) - Number(a.important) || time(b.createdAt) - time(a.createdAt)),
    );
    setError(failed ? (items.length ? "Some notices may be unavailable right now." : "Unable to load notices right now.") : "");
    setLoading(false);
  }, []);

  useEffect(() => {
    reload();
  }, [reload]);

  return { notices, loading, error, reload };
}
