"use client";

import { useState } from "react";
import { FileText, Maximize2, X } from "lucide-react";
import Dialog from "@/components/ui/Dialog";
import { formatDate } from "@/lib/notices";

export default function NoticeCard({ notice }) {
  const [open, setOpen] = useState(false);

  const meta = (
    <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-600">
      {notice.important && <span className="rounded bg-red-50 px-2 py-0.5 font-bold text-[var(--danger)]">Pinned</span>}
      <span className="font-semibold text-[var(--accent)]">{notice.category}</span>
      <time>{formatDate(notice.createdAt)}</time>
    </p>
  );
  const attachment = notice.attachmentUrl && (
    <a href={notice.attachmentUrl} target="_blank" rel="noreferrer" className="inline-flex min-h-[40px] min-w-0 items-center gap-1.5 text-sm font-semibold underline underline-offset-4">
      <FileText className="h-4 w-4 shrink-0" aria-hidden="true" />
      <span className="min-w-0 break-all">{notice.attachmentName}</span>
    </a>
  );

  return (
    <article className={`card card-link fade-in flex flex-col p-5 ${notice.important ? "beam" : ""}`}>
      {meta}
      <h2 className="mt-2 line-clamp-3 text-lg font-bold leading-snug">{notice.title}</h2>
      <p className="mt-2 line-clamp-3 flex-1 whitespace-pre-line text-sm leading-6 text-slate-600">{notice.details}</p>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-x-4 border-t border-slate-100 pt-2">
        <button type="button" onClick={() => setOpen(true)} aria-haspopup="dialog" className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold">
          <Maximize2 className="h-4 w-4" aria-hidden="true" /> Read notice
        </button>
        {attachment}
      </div>
      <Dialog open={open} onClose={() => setOpen(false)} label={notice.title} className="w-[36rem]">
        <div className="max-h-[calc(100dvh-4rem)] overflow-y-auto rounded-lg bg-white p-5 sm:p-7">
          <div className="flex items-start justify-between gap-3">
            {meta}
            <button type="button" onClick={() => setOpen(false)} aria-label="Close notice" className="-mr-2 -mt-2 flex h-11 w-11 shrink-0 items-center justify-center rounded-md">
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
          <h2 className="mt-2 text-xl font-bold leading-snug">{notice.title}</h2>
          <p className="mt-3 whitespace-pre-line break-words text-sm leading-7 text-slate-700">{notice.details}</p>
          {attachment && <div className="mt-5">{attachment}</div>}
        </div>
      </Dialog>
    </article>
  );
}
