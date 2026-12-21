"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { checkAdminSession } from "@/lib/adminAuth";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "/api";
const CATEGORIES = ["General", "Academics", "Fees", "Examinations", "Events", "Admissions"];
const EMPTY_NOTICE = { title: "", details: "", category: "General", important: false, attachmentUrl: "", attachmentName: "" };

export default function ManageNoticesPage() {
  const router = useRouter();
  const [notices, setNotices] = useState([]);
  const [notice, setNotice] = useState(EMPTY_NOTICE);
  const [editingId, setEditingId] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const request = useCallback(async (path, options = {}) => {
    const response = await fetch(`${API_BASE_URL}/notices${path}`, {
      ...options,
      credentials: "include",
      headers: {
        ...(options.body ? { "Content-Type": "application/json" } : {}),
        ...options.headers,
      },
    });
    if (response.status === 401 || response.status === 403) {
      router.push("/admin/login");
      throw new Error("Please sign in again to manage notices.");
    }
    const data = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(data.message || "The request could not be completed.");
    return data;
  }, [router]);

  const loadNotices = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const data = await request("");
      setNotices(Array.isArray(data.notices) ? data.notices : []);
    } catch (loadError) {
      setError(loadError.message || "Unable to load notices.");
    } finally {
      setLoading(false);
    }
  }, [request]);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const session = await checkAdminSession();
      if (cancelled) return;
      if (session === "unauthenticated") {
        router.replace("/admin/login");
        return;
      }
      loadNotices();
    })();
    return () => { cancelled = true; };
  }, [loadNotices, router]);

  const updateField = (event) => {
    const { name, value, checked, type } = event.target;
    setNotice((current) => ({ ...current, [name]: type === "checkbox" ? checked : value }));
  };

  const resetForm = () => {
    setNotice(EMPTY_NOTICE);
    setEditingId("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSaving(true);
    setError("");
    setSuccess("");
    try {
      const data = await request(editingId ? `/${editingId}` : "", {
        method: editingId ? "PUT" : "POST",
        body: JSON.stringify(notice),
      });
      if (editingId) {
        setNotices((items) => items.map((item) => item._id === editingId ? data.notice : item));
        setSuccess("Notice updated and published.");
      } else {
        setNotices((items) => [data.notice, ...items]);
        setSuccess("Notice created and published.");
      }
      resetForm();
    } catch (saveError) {
      setError(saveError.message || "Unable to save notice.");
    } finally {
      setSaving(false);
    }
  };

  const editNotice = (item) => {
    setEditingId(item._id);
    setNotice({
      title: item.title || "",
      details: item.details || "",
      category: item.category || "General",
      important: Boolean(item.important),
      attachmentUrl: item.attachmentUrl || "",
      attachmentName: item.attachmentName || "",
    });
    setSuccess("");
  };

  const deleteNotice = async (id) => {
    if (!window.confirm("Delete this notice? This cannot be undone.")) return;
    setError("");
    setSuccess("");
    try {
      await request(`/${id}`, { method: "DELETE" });
      setNotices((items) => items.filter((item) => item._id !== id));
      if (editingId === id) resetForm();
      setSuccess("Notice deleted.");
    } catch (deleteError) {
      setError(deleteError.message || "Unable to delete notice.");
    }
  };

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-3xl font-bold text-blue-950">Manage Notices</h1>
            <p className="mt-1 text-sm text-gray-600">Published notices appear on the public Notice Board.</p>
          </div>
          <button type="button" onClick={() => router.push("/admin/dashboard")} className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-800 hover:bg-gray-100">Back to dashboard</button>
        </div>

        {error && <p role="alert" className="mb-4 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-800">{error}</p>}
        {success && <p role="status" className="mb-4 rounded-lg border border-green-200 bg-green-50 p-3 text-sm text-green-800">{success}</p>}

        <form onSubmit={handleSubmit} className="mb-8 space-y-4 rounded-2xl border border-blue-100 bg-white p-5 shadow-sm sm:p-6">
          <h2 className="text-xl font-semibold text-blue-950">{editingId ? "Edit notice" : "Create a notice"}</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block text-sm font-medium text-gray-700 sm:col-span-2">Title
              <input name="title" value={notice.title} onChange={updateField} maxLength={200} required className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-gray-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-100" />
            </label>
            <label className="block text-sm font-medium text-gray-700 sm:col-span-2">Details
              <textarea name="details" value={notice.details} onChange={updateField} rows={5} maxLength={10000} required className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-gray-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-100" />
            </label>
            <label className="block text-sm font-medium text-gray-700">Category
              <select name="category" value={notice.category} onChange={updateField} className="mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-gray-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-100">
                {CATEGORIES.map((category) => <option key={category}>{category}</option>)}
              </select>
            </label>
            <label className="flex items-center gap-2 self-end pb-2 text-sm font-medium text-gray-700">
              <input name="important" type="checkbox" checked={notice.important} onChange={updateField} className="h-4 w-4 rounded border-gray-300 text-blue-700 focus:ring-blue-600" /> Mark as important
            </label>
            <label className="block text-sm font-medium text-gray-700">Attachment URL (optional)
              <input name="attachmentUrl" type="url" value={notice.attachmentUrl} onChange={updateField} className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-gray-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-100" />
            </label>
            <label className="block text-sm font-medium text-gray-700">Attachment label
              <input name="attachmentName" value={notice.attachmentName} onChange={updateField} maxLength={100} placeholder="View circular (PDF)" className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-gray-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-100" />
            </label>
          </div>
          <div className="flex flex-wrap gap-3">
            <button disabled={saving} type="submit" className="rounded-lg bg-blue-900 px-4 py-2 font-semibold text-white hover:bg-blue-800 disabled:cursor-wait disabled:opacity-60">{saving ? "Saving…" : editingId ? "Save changes" : "Publish notice"}</button>
            {editingId && <button type="button" onClick={resetForm} className="rounded-lg border border-gray-300 px-4 py-2 font-medium text-gray-700 hover:bg-gray-50">Cancel edit</button>}
          </div>
        </form>

        <section aria-labelledby="notice-list-heading" className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
          <h2 id="notice-list-heading" className="mb-4 text-xl font-semibold text-blue-950">Published notices</h2>
          {loading ? <p role="status" className="py-8 text-center text-gray-600">Loading notices…</p> : notices.length === 0 ? <p className="py-8 text-center text-gray-600">No notices have been published.</p> : (
            <ul className="divide-y divide-gray-100">
              {notices.map((item) => (
                <li key={item._id} className="flex flex-col gap-3 py-4 sm:flex-row sm:items-start sm:justify-between">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-semibold text-gray-900">{item.title}</h3>
                      <span className="rounded-full bg-blue-50 px-2.5 py-1 text-xs font-medium text-blue-900">{item.category}</span>
                      {item.important && <span className="rounded-full bg-red-50 px-2.5 py-1 text-xs font-medium text-red-700">Important</span>}
                    </div>
                    <p className="mt-1 whitespace-pre-line text-sm text-gray-600">{item.details}</p>
                  </div>
                  <div className="flex shrink-0 gap-2">
                    <button type="button" onClick={() => editNotice(item)} className="rounded-md border border-blue-200 px-3 py-1.5 text-sm font-medium text-blue-900 hover:bg-blue-50">Edit</button>
                    <button type="button" onClick={() => deleteNotice(item._id)} className="rounded-md border border-red-200 px-3 py-1.5 text-sm font-medium text-red-700 hover:bg-red-50">Delete</button>
                  </div>
                </li>
              ))}
            </ul>
          )}
          {!loading && error && <button type="button" onClick={loadNotices} className="mt-3 text-sm font-semibold text-blue-800 underline">Retry loading notices</button>}
        </section>
      </div>
    </main>
  );
}
