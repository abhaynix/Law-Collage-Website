"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import NoticeCard from "@/components/notices/NoticeCard";
import PageHeader from "@/components/ui/PageHeader";
import { CardSkeletons, EmptyState, ErrorState } from "@/components/ui/States";
import { CATEGORIES, useNotices } from "@/lib/notices";

export default function NoticeBoardPage() {
  const { notices, loading, error, reload } = useNotices();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return notices.filter(
      (n) => (category === "All" || n.category === category) && (!q || `${n.title} ${n.details}`.toLowerCase().includes(q)),
    );
  }, [category, notices, query]);

  const filtering = query || category !== "All";

  return (
    <div className="min-h-screen">
      <PageHeader title="Notice Board">Academic, examination, fee, event and admission updates from the college.</PageHeader>
      <div className="shell section">
        <label className="relative block max-w-xl">
          <span className="sr-only">Search notices</span>
          <Search className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-500" aria-hidden="true" />
          <input value={query} onChange={(e) => setQuery(e.target.value)} type="search" placeholder="Search notices" className="field pl-10" />
        </label>
        <div className="mb-8 mt-4 flex flex-wrap gap-2" role="group" aria-label="Notice categories">
          {CATEGORIES.map((item) => (
            <button key={item} type="button" onClick={() => setCategory(item)} aria-pressed={category === item} className="chip">
              {item}
            </button>
          ))}
        </div>

        {error && !loading && (
          <div className="mb-6">
            <ErrorState message={error} onRetry={reload} />
          </div>
        )}

        {loading ? (
          <CardSkeletons count={4} className="grid gap-4 md:grid-cols-2" />
        ) : filtered.length ? (
          <div className="grid gap-4 md:grid-cols-2">
            {filtered.map((n) => (
              <NoticeCard key={n.id} notice={n} />
            ))}
          </div>
        ) : (
          !(error && !notices.length) && (
            <EmptyState
              title={notices.length ? "No notices match" : "No active notices"}
              action={
                filtering && (
                  <button type="button" className="btn btn-secondary" onClick={() => { setQuery(""); setCategory("All"); }}>
                    Clear filters
                  </button>
                )
              }
            >
              {notices.length ? "Try a different search term or category." : "New notices will appear here when the college publishes them."}
            </EmptyState>
          )
        )}
      </div>
    </div>
  );
}
