"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, CalendarDays, CheckCircle2, FileText, GraduationCap, ReceiptText } from "lucide-react";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "/api";

const TABS = [
  { id: "timeline", label: "Admission Steps", icon: CheckCircle2 },
  { id: "eligibility", label: "Eligibility & Intake", icon: GraduationCap },
  { id: "notices", label: "Latest Notices", icon: FileText },
];

const ADMISSION_STEPS = [
  {
    step: "1",
    title: "Appear for MH-CET Law",
    detail: "Register and complete the Maharashtra State CET Cell entrance examination for your chosen law programme.",
  },
  {
    step: "2",
    title: "CAP Round Option Form",
    detail: "Select Shri Shivajirao Nagawade Law College using official choice code 2603010812 during preference filling.",
  },
  {
    step: "3",
    title: "Document Verification",
    detail: "Visit the Shrigonda campus office with original marksheets, CET scorecard, transfer certificate, and category documents.",
  },
  {
    step: "4",
    title: "Confirm Admission",
    detail: "Complete fee formalities at the college office to finalize enrollment for the academic year.",
  },
];

const PROGRAM_SUMMARY = [
  {
    name: "LL.B. (3 Years)",
    intake: "120 Seats",
    eligibility: "Graduation in any discipline with min. 45% (40% reserved).",
    href: "/courses/LLB",
  },
  {
    name: "LL.M. (2 Years)",
    intake: "30 Seats",
    eligibility: "LL.B. degree with min. 50% (45% reserved).",
    href: "/courses/LLM",
  },
  {
    name: "Diploma in Cyber Law",
    intake: "Certificate / Diploma",
    eligibility: "Open to eligible graduates and law students per university norms.",
    href: "/courses/CyberLaw",
  },
];

export default function AdmissionPreview() {
  const [activeTab, setActiveTab] = useState("timeline");
  const [notices, setNotices] = useState([]);
  const [loadingNotices, setLoadingNotices] = useState(false);
  const [noticeError, setNoticeError] = useState(false);

  useEffect(() => {
    if (activeTab !== "notices" || notices.length > 0) return;
    let active = true;
    setLoadingNotices(true);
    setNoticeError(false);

    Promise.allSettled([
      fetch(`${API_BASE_URL}/notices`, { cache: "no-store" }),
      fetch(`${API_BASE_URL}/announcements`, { cache: "no-store" }),
    ])
      .then(async (results) => {
        const parsed = await Promise.all(
          results.map(async (r) => (r.status === "fulfilled" && r.value.ok ? r.value.json() : null))
        );
        const items = [
          ...(Array.isArray(parsed[0]?.notices) ? parsed[0].notices : []),
          ...(Array.isArray(parsed[1]?.announcements) ? parsed[1].announcements : []),
        ]
          .map((item, idx) => ({
            id: item.id || item._id || `n-${idx}`,
            title: item.title || item.text || "College Notice",
            category: item.category || "Notice",
            createdAt: item.createdAt || null,
            important: Boolean(item.important || item.isImportant),
          }))
          .sort((a, b) => (new Date(b.createdAt).getTime() || 0) - (new Date(a.createdAt).getTime() || 0))
          .slice(0, 4);

        if (!active) return;
        const failedAll = results.every((r) => r.status !== "fulfilled" || !r.value.ok);
        if (failedAll) {
          setNoticeError(true);
        } else {
          setNotices(items);
        }
      })
      .catch(() => {
        if (active) setNoticeError(true);
      })
      .finally(() => {
        if (active) setLoadingNotices(false);
      });

    return () => {
      active = false;
    };
  }, [activeTab, notices.length]);

  return (
    <section className="py-14 sm:py-20 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold font-serif text-navy-950 tracking-tight">
            Admissions at a Glance
          </h2>
          <p className="mt-2 text-slate-600 text-[15px] sm:text-base leading-relaxed">
            Switch between admission steps, programme eligibility, and recent notices before submitting an enquiry.
          </p>
        </div>

        {/* Interactive Tabbed Preview Frame */}
        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
          <div
            className="flex flex-wrap border-b border-slate-200 bg-slate-50/70 px-2 pt-2 gap-1"
            role="tablist"
            aria-label="Admissions overview"
          >
            {TABS.map((tab) => {
              const Icon = tab.icon;
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveTab(tab.id)}
                  className={`t-press t-focus inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-t-lg border-b-2 transition-colors duration-fast ease-ui-out ${
                    isSelected
                      ? "bg-white text-navy-950 border-brass-600"
                      : "text-slate-600 border-transparent hover:text-navy-900 hover:bg-white/60"
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          <div className="p-5 sm:p-8 min-h-[260px]">
            {activeTab === "timeline" && (
              <div>
                <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                  {ADMISSION_STEPS.map((item) => (
                    <li key={item.step} className="min-w-0">
                      <div className="flex items-center gap-2.5 mb-2">
                        <span className="w-6 h-6 rounded-full bg-navy-900 text-white text-xs font-bold inline-flex items-center justify-center shrink-0">
                          {item.step}
                        </span>
                        <span className="h-px flex-1 bg-slate-200 hidden sm:block" aria-hidden="true" />
                      </div>
                      <h3 className="font-semibold text-navy-950 text-base mb-1.5">{item.title}</h3>
                      <p className="text-sm text-slate-600 leading-relaxed">{item.detail}</p>
                    </li>
                  ))}
                </ol>
                <div className="mt-7 pt-5 border-t border-slate-100 flex flex-wrap items-center gap-3">
                  <Link
                    href="/academics/AdmissionProcedure"
                    className="t-press t-focus inline-flex items-center gap-2 bg-navy-900 hover:bg-navy-800 text-white text-sm font-semibold px-4 py-2.5 rounded-lg"
                  >
                    <span>Full Admission Procedure</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/academics/Enquiry"
                    className="t-press t-focus inline-flex items-center gap-2 bg-white hover:bg-slate-50 border border-slate-300 text-navy-900 text-sm font-semibold px-4 py-2.5 rounded-lg"
                  >
                    <span>Make an Enquiry</span>
                  </Link>
                </div>
              </div>
            )}

            {activeTab === "eligibility" && (
              <div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  {PROGRAM_SUMMARY.map((prog) => (
                    <div
                      key={prog.name}
                      className="border border-slate-200 rounded-lg p-5 flex flex-col justify-between bg-slate-50/50"
                    >
                      <div>
                        <h3 className="font-bold text-navy-950 text-lg">{prog.name}</h3>
                        <p className="text-xs font-semibold text-brass-700 mt-1">{prog.intake}</p>
                        <p className="text-sm text-slate-600 leading-relaxed mt-3">{prog.eligibility}</p>
                      </div>
                      <Link
                        href={prog.href}
                        className="t-focus mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-navy-800 hover:text-navy-950"
                      >
                        <span>Programme details</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </Link>
                    </div>
                  ))}
                </div>
                <div className="mt-6 pt-5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                  <p className="text-sm text-slate-600">
                    Check category-wise fee estimates on the interactive fees page.
                  </p>
                  <Link
                    href="/academics/fees"
                    className="t-press t-focus inline-flex items-center gap-2 border border-slate-300 bg-white hover:bg-slate-50 text-navy-900 text-sm font-semibold px-4 py-2 rounded-lg"
                  >
                    <ReceiptText className="w-4 h-4" aria-hidden="true" />
                    <span>View Fees Structure</span>
                  </Link>
                </div>
              </div>
            )}

            {activeTab === "notices" && (
              <div>
                {loadingNotices ? (
                  <div className="space-y-3" role="status" aria-label="Loading latest notices">
                    {[1, 2, 3].map((n) => (
                      <div key={n} className="t-skeleton h-16 rounded-lg" aria-hidden="true" />
                    ))}
                  </div>
                ) : noticeError ? (
                  <div className="rounded-lg border border-amber-200 bg-amber-50 p-5 text-sm text-amber-900">
                    Unable to fetch live notices right now. Please open the full Notice Board to check updates.
                  </div>
                ) : notices.length === 0 ? (
                  <div className="rounded-lg border border-dashed border-slate-300 p-8 text-center text-sm text-slate-600">
                    No active notices posted yet. Check back soon or visit the Notice Board.
                  </div>
                ) : (
                  <ul className="divide-y divide-slate-200">
                    {notices.map((notice) => (
                      <li key={notice.id} className="py-3.5 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 min-w-0">
                        <div className="min-w-0">
                          <div className="flex items-center gap-2 flex-wrap mb-1">
                            <span className="text-xs font-medium text-navy-800 bg-slate-100 px-2 py-0.5 rounded">
                              {notice.category}
                            </span>
                            {notice.important && (
                              <span className="text-xs font-semibold text-red-700 bg-red-50 px-2 py-0.5 rounded">
                                Important
                              </span>
                            )}
                          </div>
                          <p className="text-sm sm:text-[15px] font-medium text-navy-950 break-words">
                            {notice.title}
                          </p>
                        </div>
                        <span className="inline-flex items-center gap-1.5 text-xs text-slate-500 shrink-0">
                          <CalendarDays className="w-3.5 h-3.5" aria-hidden="true" />
                          {notice.createdAt && !Number.isNaN(new Date(notice.createdAt).getTime())
                            ? new Date(notice.createdAt).toLocaleDateString("en-IN", {
                                day: "numeric",
                                month: "short",
                                year: "numeric",
                              })
                            : "Recent"}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
                <div className="mt-6 pt-5 border-t border-slate-100">
                  <Link
                    href="/notice-board"
                    className="t-press t-focus inline-flex items-center gap-2 bg-navy-900 hover:bg-navy-800 text-white text-sm font-semibold px-4 py-2.5 rounded-lg"
                  >
                    <span>Open Full Notice Board</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
